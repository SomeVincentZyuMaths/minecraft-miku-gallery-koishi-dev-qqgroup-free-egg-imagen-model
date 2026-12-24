# 🌸 Minecraft × 初音未来 · AI 生图画廊

用 AI 图像模型生成的 **Minecraft 风格初音未来（Hatsune Miku）** 主题图集，共 40 张，全部按批次归档，附完整提示词与可复现脚本。

- 生成模型：`gpt-image-2.6-sunburst`（New API 兼容网关 `claudeflare.top`）
- 模型来源：20261224 koishi 开发群（koishi dev QQ group）群友发放的免费鸡蛋生图模型（free egg imagen model）
- 画面风格：方块/体素化的 Minecraft 世界；初音保留标志性的青色双马尾与 `01` 臂章
- 机位覆盖：第一人称（POV + HUD）、第三人称跟随 / 侧拍 / 低角度 / 高空俯视、等距微缩景观
- 群系覆盖：樱花林、平原、末地、下界、深暗之域、雪针叶林、蘑菇岛、珊瑚礁、恶地、竹林、苍白之园、试炼密室、沼泽、花海、冰刺之地、灵魂沙峡谷、繁茂洞穴等，另有村庄、林地府邸、树屋、温馨小屋等自建场景

> 所有图片均由 AI 生成，与 Minecraft（Mojang / Microsoft）及初音未来（Crypton Future Media）官方无关。

## 📁 目录结构

```text
.
├── prompt/                 # 每批次一个 JSON（提示词唯一数据源）
│   ├── batch1.json         # Scene & Stage（6 张）
│   ├── batch2.json         # First-person & Third-person（8 张）
│   ├── batch3.json         # Biomes Tour（10 张）
│   ├── batch4.json         # Adventures & Slices of Life（8 张）
│   ├── batch5.json         # Epic Encounters & Hidden Gems（8 张）
├── scripts/
│   └── gen_minecraft_miku.py   # 正式出图脚本，读取 prompt/*.json
├── output/                 # 生成结果（PNG + manifest.json 元数据）
├── temp/                   # 临时探索脚本与日志（已 gitignore）
├── private/                # API key 等本地私密文件（已 gitignore）
├── .gitattributes          # 换行、二进制与 GitHub 语言统计规则
├── .gitignore
└── README.md
```

## 🛠️ 复现

脚本不会在仓库里保存任何密钥。先通过环境变量或 `private/apikey.txt` 提供 API key：

```powershell
# 方式一：环境变量
$env:CLAUDEFLARE_API_KEY = "sk-..."

# 方式二：写入 private/apikey.txt（该目录已在 .gitignore 中）

# 列出所有批次与提示词名
uv run --no-project scripts/gen_minecraft_miku.py --list

# 只生成第 3 批；或只生成其中某几张
uv run --no-project scripts/gen_minecraft_miku.py --batch 3
uv run --no-project scripts/gen_minecraft_miku.py --batch 3 --only coral_reef_fpv pale_garden_tp

# 只打印提示词，不调用 API
uv run --no-project scripts/gen_minecraft_miku.py --batch all --dry-run
```

当前 `output/` 中共 40 张 PNG，`output/manifest.json` 记录每张图的提示词、模型、尺寸与 token 用量。

## 🖼️ 画廊

### 🎤 Batch 1 · Scene & Stage（6 张）

首批场景与舞台，以第三人称为主，先确立 Minecraft × 初音未来的视觉基调。

提示词：[`prompt/batch1.json`](prompt/batch1.json)

| | |
| :---: | :---: |
| <img src="output/voxel_miku_meadow.png" alt="樱花林草地上的方块初音，手举大葱" width="480"><br><sub><b>樱花林草地上的方块初音，手举大葱</b><br><code>voxel_miku_meadow</code></sub> | <img src="output/anime_miku_concert.png" alt="钻石与红石块搭成的演唱会舞台" width="480"><br><sub><b>钻石与红石块搭成的演唱会舞台</b><br><code>anime_miku_concert</code></sub> |
| <img src="output/isometric_diorama.png" alt="等距视角：初音头像造型的浮岛舞台" width="480"><br><sub><b>等距视角：初音头像造型的浮岛舞台</b><br><code>isometric_diorama</code></sub> | <img src="output/pixel_portrait.png" alt="樱花林中的像素风初音特写" width="480"><br><sub><b>樱花林中的像素风初音特写</b><br><code>pixel_portrait</code></sub> |
| <img src="output/ghast_ride.png" alt="骑着快乐恶魂飞跃夕阳下的方块世界" width="480"><br><sub><b>骑着快乐恶魂飞跃夕阳下的方块世界</b><br><code>ghast_ride</code></sub> | <img src="output/redstone_music_box.png" alt="在橡木工坊里搭建红石点唱机" width="480"><br><sub><b>在橡木工坊里搭建红石点唱机</b><br><code>redstone_music_box</code></sub> |

### 🎬 Batch 2 · First-person & Third-person（8 张）

机位实验：第一人称（POV 手持物 + HUD）与第三人称多机位（跟随、侧拍、低角度、俯拍）。

提示词：[`prompt/batch2.json`](prompt/batch2.json)

| | |
| :---: | :---: |
| <img src="output/fpv_holding_leek.png" alt="第一人称：手持大葱，初音回眸伸手" width="480"><br><sub><b>第一人称：手持大葱，初音回眸伸手</b><br><code>fpv_holding_leek</code></sub> | <img src="output/fpv_concert_crowd.png" alt="第一人称：演唱会内场挥舞荧光棒" width="480"><br><sub><b>第一人称：演唱会内场挥舞荧光棒</b><br><code>fpv_concert_crowd</code></sub> |
| <img src="output/fpv_mining_torch.png" alt="第一人称：矿洞里火把照明挖钻石" width="480"><br><sub><b>第一人称：矿洞里火把照明挖钻石</b><br><code>fpv_mining_torch</code></sub> | <img src="output/fpv_holding_hands.png" alt="第一人称：夕阳樱花林里牵手散步" width="480"><br><sub><b>第一人称：夕阳樱花林里牵手散步</b><br><code>fpv_holding_hands</code></sub> |
| <img src="output/tp_elytra_flight.png" alt="第三人称：鞘翅飞越巨型初音像素画" width="480"><br><sub><b>第三人称：鞘翅飞越巨型初音像素画</b><br><code>tp_elytra_flight</code></sub> | <img src="output/tp_minecart_side.png" alt="第三人称：矿车侧拍，后挂一车大葱" width="480"><br><sub><b>第三人称：矿车侧拍，后挂一车大葱</b><br><code>tp_minecart_side</code></sub> |
| <img src="output/tp_ender_dragon_low_angle.png" alt="第三人称：末地低角度仰视末影龙" width="480"><br><sub><b>第三人称：末地低角度仰视末影龙</b><br><code>tp_ender_dragon_low_angle</code></sub> | <img src="output/tp_aerial_build.png" alt="第三人称：高空俯视建造中的巨型初音雕像" width="480"><br><sub><b>第三人称：高空俯视建造中的巨型初音雕像</b><br><code>tp_aerial_build</code></sub> |

### 🌍 Batch 3 · Biomes Tour（10 张）

群系巡游：蘑菇岛、下界、深暗之域、雪针叶林、珊瑚礁、恶地、竹林、苍白之园、试炼密室、沼泽。

提示词：[`prompt/batch3.json`](prompt/batch3.json)

| | |
| :---: | :---: |
| <img src="output/mushroom_island_fpv.png" alt="第一人称：蘑菇岛牵着哞菇散步" width="480"><br><sub><b>第一人称：蘑菇岛牵着哞菇散步</b><br><code>mushroom_island_fpv</code></sub> | <img src="output/nether_strider_tp.png" alt="第三人称：下界岩浆湖上骑炽足兽" width="480"><br><sub><b>第三人称：下界岩浆湖上骑炽足兽</b><br><code>nether_strider_tp</code></sub> |
| <img src="output/deep_dark_ancient_city.png" alt="第三人称：深暗之域潜行，监守者逼近" width="480"><br><sub><b>第三人称：深暗之域潜行，监守者逼近</b><br><code>deep_dark_ancient_city</code></sub> | <img src="output/snowy_taiga_aurora.png" alt="第三人称：雪针叶林极光下堆雪傀儡" width="480"><br><sub><b>第三人称：雪针叶林极光下堆雪傀儡</b><br><code>snowy_taiga_aurora</code></sub> |
| <img src="output/coral_reef_fpv.png" alt="第一人称：珊瑚礁海底潜水" width="480"><br><sub><b>第一人称：珊瑚礁海底潜水</b><br><code>coral_reef_fpv</code></sub> | <img src="output/badlands_mesa_tp.png" alt="第三人称：恶地骑骆驼看日落" width="480"><br><sub><b>第三人称：恶地骑骆驼看日落</b><br><code>badlands_mesa_tp</code></sub> |
| <img src="output/bamboo_jungle_tp.png" alt="第三人称：竹林里荡藤蔓，鹦鹉环绕" width="480"><br><sub><b>第三人称：竹林里荡藤蔓，鹦鹉环绕</b><br><code>bamboo_jungle_tp</code></sub> | <img src="output/pale_garden_tp.png" alt="第三人称：苍白之园浓雾中的嘎枝" width="480"><br><sub><b>第三人称：苍白之园浓雾中的嘎枝</b><br><code>pale_garden_tp</code></sub> |
| <img src="output/trial_chamber_fpv.png" alt="第一人称：试炼密室铜灯与旋风人" width="480"><br><sub><b>第一人称：试炼密室铜灯与旋风人</b><br><code>trial_chamber_fpv</code></sub> | <img src="output/swamp_boat_dusk.png" alt="第三人称：薄暮沼泽里划船" width="480"><br><sub><b>第三人称：薄暮沼泽里划船</b><br><code>swamp_boat_dusk</code></sub> |

### 🧭 Batch 4 · Adventures & Slices of Life（8 张）

冒险与日常：传送门、钓鱼、村庄集市、蓝冰飙船、花海蜜蜂、林地府邸、红石实验室、雨夜小屋。

提示词：[`prompt/batch4.json`](prompt/batch4.json)

| | |
| :---: | :---: |
| <img src="output/nether_portal_exit.png" alt="第三人称：从下界传送门走出，紫色粒子环绕" width="480"><br><sub><b>第三人称：从下界传送门走出，紫色粒子环绕</b><br><code>nether_portal_exit</code></sub> | <img src="output/fpv_fishing_sunrise.png" alt="第一人称：日出湖边钓鱼，初音坐在旁边" width="480"><br><sub><b>第一人称：日出湖边钓鱼，初音坐在旁边</b><br><code>fpv_fishing_sunrise</code></sub> |
| <img src="output/tp_village_market.png" alt="第三人称：平原村庄集市用绿宝石交易" width="480"><br><sub><b>第三人称：平原村庄集市用绿宝石交易</b><br><code>tp_village_market</code></sub> | <img src="output/tp_ice_boat_race.png" alt="第三人称：冰刺之地蓝冰赛道飙船" width="480"><br><sub><b>第三人称：冰刺之地蓝冰赛道飙船</b><br><code>tp_ice_boat_race</code></sub> |
| <img src="output/tp_bee_meadow.png" alt="第三人称：繁花森林与蜜蜂、蜂蜜瓶" width="480"><br><sub><b>第三人称：繁花森林与蜜蜂、蜂蜜瓶</b><br><code>tp_bee_meadow</code></sub> | <img src="output/tp_woodland_mansion.png" alt="第三人称：林地府邸图书馆遇唤魔者" width="480"><br><sub><b>第三人称：林地府邸图书馆遇唤魔者</b><br><code>tp_woodland_mansion</code></sub> |
| <img src="output/fpv_redstone_lab.png" alt="第一人称：红石实验室里铺红石线" width="480"><br><sub><b>第一人称：红石实验室里铺红石线</b><br><code>fpv_redstone_lab</code></sub> | <img src="output/tp_cozy_cabin_rain.png" alt="第三人称：雨夜小木屋壁炉旁撸猫" width="480"><br><sub><b>第三人称：雨夜小木屋壁炉旁撸猫</b><br><code>tp_cozy_cabin_rain</code></sub> |

### ⚔️ Batch 5 · Epic Encounters & Hidden Gems（8 张）

史诗与隐藏玩法：繁茂洞穴、天空过山车、凋灵 Boss 战、村庄保卫战、附魔、考古、南瓜田、树屋村。

提示词：[`prompt/batch5.json`](prompt/batch5.json)

| | |
| :---: | :---: |
| <img src="output/fpv_lush_cave.png" alt="第一人称：繁茂洞穴提美西螈桶" width="480"><br><sub><b>第一人称：繁茂洞穴提美西螈桶</b><br><code>fpv_lush_cave</code></sub> | <img src="output/tp_sky_rollercoaster.png" alt="第三人称：落日天空矿车过山车" width="480"><br><sub><b>第三人称：落日天空矿车过山车</b><br><code>tp_sky_rollercoaster</code></sub> |
| <img src="output/tp_wither_battle.png" alt="第三人称：灵魂沙峡谷仰射凋灵" width="480"><br><sub><b>第三人称：灵魂沙峡谷仰射凋灵</b><br><code>tp_wither_battle</code></sub> | <img src="output/tp_raid_village.png" alt="第三人称：村庄袭击战，与铁傀儡并肩" width="480"><br><sub><b>第三人称：村庄袭击战，与铁傀儡并肩</b><br><code>tp_raid_village</code></sub> |
| <img src="output/fpv_enchanting_table.png" alt="第一人称：附魔台前手持附魔钻石剑" width="480"><br><sub><b>第一人称：附魔台前手持附魔钻石剑</b><br><code>fpv_enchanting_table</code></sub> | <img src="output/tp_archaeology_sniffer.png" alt="第三人称：海滩考古刷可疑的沙子，嗅探兽作伴" width="480"><br><sub><b>第三人称：海滩考古刷可疑的沙子，嗅探兽作伴</b><br><code>tp_archaeology_sniffer</code></sub> |
| <img src="output/tp_pumpkin_patch.png" alt="第三人称：黄昏南瓜田提南瓜灯" width="480"><br><sub><b>第三人称：黄昏南瓜田提南瓜灯</b><br><code>tp_pumpkin_patch</code></sub> | <img src="output/tp_giant_treehouse.png" alt="第三人称：参天大树树屋村的吊桥" width="480"><br><sub><b>第三人称：参天大树树屋村的吊桥</b><br><code>tp_giant_treehouse</code></sub> |

## 📜 说明与免责声明

- 图片由 AI 生成，仅用于学习、欣赏与演示；角色与游戏相关权利归各自权利人所有。
- 仓库不包含任何 API key；`private/`、`temp/` 已加入 `.gitignore`，提交前仍建议自查密钥泄露。
- `.gitattributes` 已显式将 `*.md`、`*.json`、`*.py` 标记为可统计语言，`*.png` 标记为二进制，使 GitHub 语言统计能正确纳入 README、提示词与元数据。
