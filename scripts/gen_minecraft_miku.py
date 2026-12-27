"""Generate Minecraft x Hatsune Miku themed images via claudeflare.top (New API gateway).

Prompts live in prompt/batch*.json (one file per batch).
The API key is read from --key, the CLAUDEFLARE_API_KEY env var, or private/apikey.txt
and is never hardcoded in this repository.

Usage:
    uv run --no-project scripts/gen_minecraft_miku.py --list
    uv run --no-project scripts/gen_minecraft_miku.py --batch 3
    uv run --no-project scripts/gen_minecraft_miku.py --batch 1 --only voxel_miku_meadow
    uv run --no-project scripts/gen_minecraft_miku.py --batch all --dry-run
"""

import argparse
import base64
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

BASE = "https://claudeflare.top"
PROXY = "http://127.0.0.1:7890"
DEFAULT_MODEL = "gpt-image-2.6-sunburst"

ROOT = Path(__file__).resolve().parent.parent
PROMPT_DIR = ROOT / "prompt"
OUT_DIR = ROOT / "output"
KEY_FILE = ROOT / "private" / "apikey.txt"


def load_batches() -> list[dict]:
    files = sorted(PROMPT_DIR.glob("batch*.json"), key=lambda p: int(p.stem.replace("batch", "")))
    batches = []
    for path in files:
        data = json.loads(path.read_text(encoding="utf-8"))
        data["_file"] = path.name
        batches.append(data)
    return batches


def select_batches(selector: str) -> list[dict]:
    batches = load_batches()
    if not batches:
        raise SystemExit(f"no prompt/batch*.json found under {PROMPT_DIR}")
    if selector == "all":
        return batches
    by_num = {str(b.get("batch")): b for b in batches}
    chosen = []
    for token in selector.replace(",", " ").split():
        if token not in by_num:
            raise SystemExit(f"unknown batch '{token}'; available: {', '.join(sorted(by_num))}")
        chosen.append(by_num[token])
    return chosen


def resolve_key(cli_key: str | None) -> str:
    key = cli_key or os.environ.get("CLAUDEFLARE_API_KEY") or ""
    if not key and KEY_FILE.exists():
        key = KEY_FILE.read_text(encoding="utf-8").strip()
    if not key:
        raise SystemExit(
            "missing API key: pass --key, set CLAUDEFLARE_API_KEY, or put it in private/apikey.txt"
        )
    return key


def generate(key: str, base: str, proxy: str | None, model: str, prompt: str, size: str, timeout: int):
    payload = {"model": model, "prompt": prompt, "n": 1, "size": size}
    req = urllib.request.Request(
        base + "/v1/images/generations",
        data=json.dumps(payload).encode(),
        headers={
            "Authorization": "Bearer " + key,
            "Content-Type": "application/json",
            "User-Agent": "curl/8.5.0",
        },
        method="POST",
    )
    handlers = [urllib.request.ProxyHandler({"https": proxy, "http": proxy})] if proxy else []
    opener = urllib.request.build_opener(*handlers)
    t0 = time.time()
    try:
        with opener.open(req, timeout=timeout) as r:
            return r.status, r.read(), time.time() - t0
    except urllib.error.HTTPError as e:
        return e.code, e.read(), time.time() - t0


def main() -> int:
    ap = argparse.ArgumentParser(description="Generate Minecraft x Hatsune Miku images from prompt/batch*.json")
    ap.add_argument("--key", default=None, help="API key (default: env CLAUDEFLARE_API_KEY or private/apikey.txt)")
    ap.add_argument("--base", default=BASE)
    ap.add_argument("--proxy", default=PROXY, help="HTTP proxy; pass an empty string to disable")
    ap.add_argument("--model", default=DEFAULT_MODEL)
    ap.add_argument("--fallback-model", default="gpt-image-2")
    ap.add_argument("--size", default="1024x1024")
    ap.add_argument("--timeout", type=int, default=300)
    ap.add_argument("--delay", type=float, default=0.0, help="seconds to wait between API requests (helps avoid rate limits)")
    ap.add_argument("--only", nargs="*", help="only generate these prompt names")
    ap.add_argument("--batch", default="all", help="batch number(s), e.g. 3 or 1,2, or all")
    ap.add_argument("--dry-run", action="store_true", help="print selected prompts without calling the API")
    ap.add_argument("--list", action="store_true", help="list batches and prompt names, then exit")
    args = ap.parse_args()

    batches = select_batches(args.batch)
    if args.list:
        for b in batches:
            print(f"batch{b.get('batch')} ({b.get('title', '')}) [{b['_file']}]:")
            for item in b["prompts"]:
                print(f"  - {item['name']}")
        return 0

    if args.dry_run:
        for b in batches:
            print(f"### batch{b.get('batch')} ({b.get('title', '')})")
            for item in b["prompts"]:
                if args.only and item["name"] not in args.only:
                    continue
                print(f"- {item['name']}: {item['prompt']}")
        return 0

    key = resolve_key(args.key)
    proxy = args.proxy or None
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    manifest_path = OUT_DIR / "manifest.json"
    manifest: dict[str, dict] = {}
    if manifest_path.exists():
        for entry in json.loads(manifest_path.read_text(encoding="utf-8")):
            manifest[entry["name"]] = entry

    api_calls = 0

    def wait_before_request() -> None:
        nonlocal api_calls
        if api_calls and args.delay > 0:
            print(f"    waiting {args.delay:g}s before next request...")
            time.sleep(args.delay)
        api_calls += 1

    for batch in batches:
        for item in batch["prompts"]:
            name, prompt = item["name"], item["prompt"]
            if args.only and name not in args.only:
                continue
            model = args.model
            wait_before_request()
            status, raw, dt = generate(key, args.base, proxy, model, prompt, args.size, args.timeout)
            if status != 200 and args.fallback_model and args.fallback_model != model:
                print(f"[warn] {name} failed with {model} (HTTP {status}), retrying with {args.fallback_model}")
                model = args.fallback_model
                wait_before_request()
                status, raw, dt = generate(key, args.base, proxy, model, prompt, args.size, args.timeout)

            print(f"=== {name} [{model}] HTTP {status} in {dt:.1f}s, {len(raw)} bytes")
            if status != 200:
                print("    " + raw[:300].decode("utf-8", "replace"))
                continue
            try:
                data = json.loads(raw)
            except Exception:
                print("    bad json: " + raw[:300].decode("utf-8", "replace"))
                continue
            if data.get("error"):
                print("    ERROR: " + json.dumps(data["error"], ensure_ascii=False)[:300])
                continue

            for i, result in enumerate(data.get("data", [])):
                entry = {
                    "name": name,
                    "batch": batch.get("batch"),
                    "model": model,
                    "prompt": prompt,
                    "created": time.strftime("%Y-%m-%d %H:%M:%S"),
                    "size": data.get("size"),
                    "quality": data.get("quality"),
                    "usage": data.get("usage"),
                }
                if result.get("b64_json"):
                    img = base64.b64decode(result["b64_json"])
                    suffix = "" if len(data.get("data", [])) == 1 else f"_{i}"
                    batch_dir = OUT_DIR / f"batch{int(batch.get('batch')):02d}"
                    batch_dir.mkdir(parents=True, exist_ok=True)
                    out = batch_dir / f"{name}{suffix}.png"
                    out.write_bytes(img)
                    entry["file"] = out.relative_to(OUT_DIR).as_posix()
                    entry["bytes"] = len(img)
                    print(f"    saved {out} ({len(img)} bytes)")
                elif result.get("url"):
                    entry["url"] = result["url"]
                    print(f"    url {result['url']}")
                manifest[name] = entry

    manifest_path.write_text(json.dumps(list(manifest.values()), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"manifest -> {manifest_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
