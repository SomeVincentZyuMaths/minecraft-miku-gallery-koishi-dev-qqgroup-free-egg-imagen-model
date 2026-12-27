# 🌸 Minecraft × 初音未来 · AI 生图画廊

用 AI 图像模型生成的 **Minecraft 风格初音未来（Hatsune Miku）** 主题图集，共 400 张，全部按批次归档，附完整提示词与可复现脚本。

- 在线画廊（GitHub Pages）：<https://somevincentzyumaths.github.io/minecraft-miku-gallery-koishi-dev-qqgroup-free-egg-imagen-model/>
- 生成模型：`gpt-image-2.6-sunburst` 等 6 个可用模型（Batch 24–43 轮换使用 `gpt-image-2.6-sunburst` / `gpt-image-2.6-flare` / `gpt-image-2.5-sunburst` / `gpt-image-2.5-flare` / `gpt-image-2` / `web/gpt-image-2`；New API 兼容网关 `claudeflare.top`）
- 模型来源：20261224 koishi 开发群（koishi dev QQ group）群友发放的免费鸡蛋生图模型（free egg imagen model）
- 画面风格：方块/体素化的 Minecraft 世界；初音保留标志性的青色双马尾与 `01` 臂章
- 机位覆盖：第一人称（POV + HUD）、第二人称（以生物 / 同伴 / 顾客等视角看向初音）、第三人称跟随 / 侧拍 / 低角度 / 高空俯视、等距微缩景观
- 群系覆盖：樱花林、平原、末地、下界、深暗之域、雪针叶林、蘑菇岛、珊瑚礁、恶地、竹林、苍白之园、试炼密室、沼泽、花海、冰刺之地、灵魂沙峡谷、繁茂洞穴、红树林沼泽、风袭丘陵、热带草原、白桦林、黑森林、诡异森林、滴水石洞穴、玄武岩三角洲、绯红森林、紫颂森林、向日葵平原、草甸、原始松木针叶林等，另有要塞、海底神殿、紫水晶洞、末地城、村庄、林地府邸、树屋、温馨小屋、霓虹都市、夜市、街机厅、地铁、面包房、图书馆、玻璃花房、雪地温泉、猫咖、花店、许愿树等建筑与场景
- 歌姬角色：初音未来（每张主角），以及重音 Teto、亚北音留、镜音铃、镜音连客串出场（Batch 14–43）
- 运动、天空与幻想场景：跑酷场、Spleef 雪场、赛艇湖、建筑赛、射箭场、牧场、果园、巫师塔与魔药工坊、飞艇与浮空岛、末地与下界、雨天室内、沙漠峡谷与西部牧场、周年庆典等
- 整合包与模组专题（Batch 34–43）：Create 机械动力齿轮工厂与蒸汽列车、暮色森林、农夫乐事乡野厨房、AE2 与通用机械、RLCraft 硬核生存、空岛与石头世界、植物魔法与神秘时代、Alex's Caves & Mobs、天境/深暗花园/太空维度模组、400 张全模组庆典终章

> 所有图片均由 AI 生成，与 Minecraft（Mojang / Microsoft）及初音未来（Crypton Future Media）官方无关。

## 📁 目录结构

```text
.
├── prompt/                 # 每批次一个 JSON（提示词唯一数据源）
│   ├── batch01.json      # Scene & Stage（6 张）
│   ├── batch02.json      # First-person & Third-person（8 张）
│   ├── batch03.json      # Biomes Tour（10 张）
│   ├── batch04.json      # Adventures & Slices of Life（8 张）
│   ├── batch05.json      # Epic Encounters & Hidden Gems（8 张）
│   ├── batch06.json      # Structures & Hidden Places（8 张）
│   ├── batch07.json      # Wild Biomes & Encounters（9 张）
│   ├── batch08.json      # Special Moments & Fun（10 张）
│   ├── batch09.json      # Far Frontiers（7 张）
│   ├── batch10.json      # Hearth & Harvest（7 张）
│   ├── batch11.json      # Field Days & Small Joys（6 张）
│   ├── batch12.json      # Dungeons & Contraptions（7 张）
│   ├── batch13.json      # Golden Hour Finale（6 张）
│   ├── batch14.json      # Neon Nights & After Hours（10 张）
│   ├── batch15.json      # Seasons & Weather（10 张）
│   ├── batch16.json      # Sky, Sea & Hidden Wonders（10 张）
│   ├── batch17.json      # Festival & Concert（10 张）
│   ├── batch18.json      # Slice of Life & Adventures（10 张）
│   ├── batch19.json      # Twilight & Lanterns（10 张）
│   ├── batch20.json      # Wild Weather & Skies（10 张）
│   ├── batch21.json      # Underwater & Underground（10 张）
│   ├── batch22.json      # Cozy Hideaways & Celebrations（10 张）
│   ├── batch23.json      # World Tour & Grand Finale（10 张）
│   ├── batch24.json      # Minecraft Sports Festival（10 张）
│   ├── batch25.json      # Tranquil Waters（10 张）
│   ├── batch26.json      # Mountain Expeditions（10 张）
│   ├── batch27.json      # Harvest & Countryside（10 张）
│   ├── batch28.json      # Magic & Potions（10 张）
│   ├── batch29.json      # Sky Kingdoms & Airships（10 张）
│   ├── batch30.json      # Nether & End Realms（10 张）
│   ├── batch31.json      # Rainy Indoor Days（10 张）
│   ├── batch32.json      # Desert, Canyon & Badlands Adventures（10 张）
│   ├── batch33.json      # Grand Finale: 300 Images Celebration（10 张）
│   ├── batch34.json      # Create: Gears & Steam Factory（10 张）
│   ├── batch35.json      # Twilight Forest Adventure（10 张）
│   ├── batch36.json      # Farmer's Delight Country Kitchen（10 张）
│   ├── batch37.json      # Tech Mods: AE2 & Mekanism（10 张）
│   ├── batch38.json      # RLCraft Hardcore Survival（10 张）
│   ├── batch39.json      # SkyFactory & StoneBlock（10 张）
│   ├── batch40.json      # Magic Mods: Botania & Thaumcraft（10 张）
│   ├── batch41.json      # Alex's Caves & Mobs（10 张）
│   ├── batch42.json      # Dimension Mods: Aether, Undergarden & Space（10 张）
│   ├── batch43.json      # Grand Modpack Finale: 400 Images（10 张）
├── scripts/
│   └── gen_minecraft_miku.py   # 正式出图脚本，读取 prompt/*.json
├── output/                 # 生成结果：batch01..batch43 子目录（PNG）+ manifest.json 元数据
├── site/                   # GitHub Pages 画廊前端（index.html / data.json / thumbs）
├── .github/workflows/      # GitHub Pages 自动部署 workflow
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

当前 `output/` 中共 400 张 PNG，`output/manifest.json` 记录每张图的提示词、模型、尺寸与 token 用量。

## 🖼️ 画廊

### 🎤 Batch 1 · Scene & Stage（6 张）

首批场景与舞台，以第三人称为主，先确立 Minecraft × 初音未来的视觉基调。

提示词：[`prompt/batch01.json`](prompt/batch01.json)

| | |
| :---: | :---: |
| <img src="output/batch01/voxel_miku_meadow.png" alt="樱花林草地上的方块初音，手举大葱" width="480"><br><sub><b>樱花林草地上的方块初音，手举大葱</b><br><code>voxel_miku_meadow</code></sub> | <img src="output/batch01/anime_miku_concert.png" alt="钻石与红石块搭成的演唱会舞台" width="480"><br><sub><b>钻石与红石块搭成的演唱会舞台</b><br><code>anime_miku_concert</code></sub> |
| <img src="output/batch01/isometric_diorama.png" alt="等距视角：初音头像造型的浮岛舞台" width="480"><br><sub><b>等距视角：初音头像造型的浮岛舞台</b><br><code>isometric_diorama</code></sub> | <img src="output/batch01/pixel_portrait.png" alt="樱花林中的像素风初音特写" width="480"><br><sub><b>樱花林中的像素风初音特写</b><br><code>pixel_portrait</code></sub> |
| <img src="output/batch01/ghast_ride.png" alt="骑着快乐恶魂飞跃夕阳下的方块世界" width="480"><br><sub><b>骑着快乐恶魂飞跃夕阳下的方块世界</b><br><code>ghast_ride</code></sub> | <img src="output/batch01/redstone_music_box.png" alt="在橡木工坊里搭建红石点唱机" width="480"><br><sub><b>在橡木工坊里搭建红石点唱机</b><br><code>redstone_music_box</code></sub> |

### 🎬 Batch 2 · First-person & Third-person（8 张）

机位实验：第一人称（POV 手持物 + HUD）与第三人称多机位（跟随、侧拍、低角度、俯拍）。

提示词：[`prompt/batch02.json`](prompt/batch02.json)

| | |
| :---: | :---: |
| <img src="output/batch02/fpv_holding_leek.png" alt="第一人称：手持大葱，初音回眸伸手" width="480"><br><sub><b>第一人称：手持大葱，初音回眸伸手</b><br><code>fpv_holding_leek</code></sub> | <img src="output/batch02/fpv_concert_crowd.png" alt="第一人称：演唱会内场挥舞荧光棒" width="480"><br><sub><b>第一人称：演唱会内场挥舞荧光棒</b><br><code>fpv_concert_crowd</code></sub> |
| <img src="output/batch02/fpv_mining_torch.png" alt="第一人称：矿洞里火把照明挖钻石" width="480"><br><sub><b>第一人称：矿洞里火把照明挖钻石</b><br><code>fpv_mining_torch</code></sub> | <img src="output/batch02/fpv_holding_hands.png" alt="第一人称：夕阳樱花林里牵手散步" width="480"><br><sub><b>第一人称：夕阳樱花林里牵手散步</b><br><code>fpv_holding_hands</code></sub> |
| <img src="output/batch02/tp_elytra_flight.png" alt="第三人称：鞘翅飞越巨型初音像素画" width="480"><br><sub><b>第三人称：鞘翅飞越巨型初音像素画</b><br><code>tp_elytra_flight</code></sub> | <img src="output/batch02/tp_minecart_side.png" alt="第三人称：矿车侧拍，后挂一车大葱" width="480"><br><sub><b>第三人称：矿车侧拍，后挂一车大葱</b><br><code>tp_minecart_side</code></sub> |
| <img src="output/batch02/tp_ender_dragon_low_angle.png" alt="第三人称：末地低角度仰视末影龙" width="480"><br><sub><b>第三人称：末地低角度仰视末影龙</b><br><code>tp_ender_dragon_low_angle</code></sub> | <img src="output/batch02/tp_aerial_build.png" alt="第三人称：高空俯视建造中的巨型初音雕像" width="480"><br><sub><b>第三人称：高空俯视建造中的巨型初音雕像</b><br><code>tp_aerial_build</code></sub> |

### 🌍 Batch 3 · Biomes Tour（10 张）

群系巡游：蘑菇岛、下界、深暗之域、雪针叶林、珊瑚礁、恶地、竹林、苍白之园、试炼密室、沼泽。

提示词：[`prompt/batch03.json`](prompt/batch03.json)

| | |
| :---: | :---: |
| <img src="output/batch03/mushroom_island_fpv.png" alt="第一人称：蘑菇岛牵着哞菇散步" width="480"><br><sub><b>第一人称：蘑菇岛牵着哞菇散步</b><br><code>mushroom_island_fpv</code></sub> | <img src="output/batch03/nether_strider_tp.png" alt="第三人称：下界岩浆湖上骑炽足兽" width="480"><br><sub><b>第三人称：下界岩浆湖上骑炽足兽</b><br><code>nether_strider_tp</code></sub> |
| <img src="output/batch03/deep_dark_ancient_city.png" alt="第三人称：深暗之域潜行，监守者逼近" width="480"><br><sub><b>第三人称：深暗之域潜行，监守者逼近</b><br><code>deep_dark_ancient_city</code></sub> | <img src="output/batch03/snowy_taiga_aurora.png" alt="第三人称：雪针叶林极光下堆雪傀儡" width="480"><br><sub><b>第三人称：雪针叶林极光下堆雪傀儡</b><br><code>snowy_taiga_aurora</code></sub> |
| <img src="output/batch03/coral_reef_fpv.png" alt="第一人称：珊瑚礁海底潜水" width="480"><br><sub><b>第一人称：珊瑚礁海底潜水</b><br><code>coral_reef_fpv</code></sub> | <img src="output/batch03/badlands_mesa_tp.png" alt="第三人称：恶地骑骆驼看日落" width="480"><br><sub><b>第三人称：恶地骑骆驼看日落</b><br><code>badlands_mesa_tp</code></sub> |
| <img src="output/batch03/bamboo_jungle_tp.png" alt="第三人称：竹林里荡藤蔓，鹦鹉环绕" width="480"><br><sub><b>第三人称：竹林里荡藤蔓，鹦鹉环绕</b><br><code>bamboo_jungle_tp</code></sub> | <img src="output/batch03/pale_garden_tp.png" alt="第三人称：苍白之园浓雾中的嘎枝" width="480"><br><sub><b>第三人称：苍白之园浓雾中的嘎枝</b><br><code>pale_garden_tp</code></sub> |
| <img src="output/batch03/trial_chamber_fpv.png" alt="第一人称：试炼密室铜灯与旋风人" width="480"><br><sub><b>第一人称：试炼密室铜灯与旋风人</b><br><code>trial_chamber_fpv</code></sub> | <img src="output/batch03/swamp_boat_dusk.png" alt="第三人称：薄暮沼泽里划船" width="480"><br><sub><b>第三人称：薄暮沼泽里划船</b><br><code>swamp_boat_dusk</code></sub> |

### 🧭 Batch 4 · Adventures & Slices of Life（8 张）

冒险与日常：传送门、钓鱼、村庄集市、蓝冰飙船、花海蜜蜂、林地府邸、红石实验室、雨夜小屋。

提示词：[`prompt/batch04.json`](prompt/batch04.json)

| | |
| :---: | :---: |
| <img src="output/batch04/nether_portal_exit.png" alt="第三人称：从下界传送门走出，紫色粒子环绕" width="480"><br><sub><b>第三人称：从下界传送门走出，紫色粒子环绕</b><br><code>nether_portal_exit</code></sub> | <img src="output/batch04/fpv_fishing_sunrise.png" alt="第一人称：日出湖边钓鱼，初音坐在旁边" width="480"><br><sub><b>第一人称：日出湖边钓鱼，初音坐在旁边</b><br><code>fpv_fishing_sunrise</code></sub> |
| <img src="output/batch04/tp_village_market.png" alt="第三人称：平原村庄集市用绿宝石交易" width="480"><br><sub><b>第三人称：平原村庄集市用绿宝石交易</b><br><code>tp_village_market</code></sub> | <img src="output/batch04/tp_ice_boat_race.png" alt="第三人称：冰刺之地蓝冰赛道飙船" width="480"><br><sub><b>第三人称：冰刺之地蓝冰赛道飙船</b><br><code>tp_ice_boat_race</code></sub> |
| <img src="output/batch04/tp_bee_meadow.png" alt="第三人称：繁花森林与蜜蜂、蜂蜜瓶" width="480"><br><sub><b>第三人称：繁花森林与蜜蜂、蜂蜜瓶</b><br><code>tp_bee_meadow</code></sub> | <img src="output/batch04/tp_woodland_mansion.png" alt="第三人称：林地府邸图书馆遇唤魔者" width="480"><br><sub><b>第三人称：林地府邸图书馆遇唤魔者</b><br><code>tp_woodland_mansion</code></sub> |
| <img src="output/batch04/fpv_redstone_lab.png" alt="第一人称：红石实验室里铺红石线" width="480"><br><sub><b>第一人称：红石实验室里铺红石线</b><br><code>fpv_redstone_lab</code></sub> | <img src="output/batch04/tp_cozy_cabin_rain.png" alt="第三人称：雨夜小木屋壁炉旁撸猫" width="480"><br><sub><b>第三人称：雨夜小木屋壁炉旁撸猫</b><br><code>tp_cozy_cabin_rain</code></sub> |

### ⚔️ Batch 5 · Epic Encounters & Hidden Gems（8 张）

史诗与隐藏玩法：繁茂洞穴、天空过山车、凋灵 Boss 战、村庄保卫战、附魔、考古、南瓜田、树屋村。

提示词：[`prompt/batch05.json`](prompt/batch05.json)

| | |
| :---: | :---: |
| <img src="output/batch05/fpv_lush_cave.png" alt="第一人称：繁茂洞穴提美西螈桶" width="480"><br><sub><b>第一人称：繁茂洞穴提美西螈桶</b><br><code>fpv_lush_cave</code></sub> | <img src="output/batch05/tp_sky_rollercoaster.png" alt="第三人称：落日天空矿车过山车" width="480"><br><sub><b>第三人称：落日天空矿车过山车</b><br><code>tp_sky_rollercoaster</code></sub> |
| <img src="output/batch05/tp_wither_battle.png" alt="第三人称：灵魂沙峡谷仰射凋灵" width="480"><br><sub><b>第三人称：灵魂沙峡谷仰射凋灵</b><br><code>tp_wither_battle</code></sub> | <img src="output/batch05/tp_raid_village.png" alt="第三人称：村庄袭击战，与铁傀儡并肩" width="480"><br><sub><b>第三人称：村庄袭击战，与铁傀儡并肩</b><br><code>tp_raid_village</code></sub> |
| <img src="output/batch05/fpv_enchanting_table.png" alt="第一人称：附魔台前手持附魔钻石剑" width="480"><br><sub><b>第一人称：附魔台前手持附魔钻石剑</b><br><code>fpv_enchanting_table</code></sub> | <img src="output/batch05/tp_archaeology_sniffer.png" alt="第三人称：海滩考古刷可疑的沙子，嗅探兽作伴" width="480"><br><sub><b>第三人称：海滩考古刷可疑的沙子，嗅探兽作伴</b><br><code>tp_archaeology_sniffer</code></sub> |
| <img src="output/batch05/tp_pumpkin_patch.png" alt="第三人称：黄昏南瓜田提南瓜灯" width="480"><br><sub><b>第三人称：黄昏南瓜田提南瓜灯</b><br><code>tp_pumpkin_patch</code></sub> | <img src="output/batch05/tp_giant_treehouse.png" alt="第三人称：参天大树树屋村的吊桥" width="480"><br><sub><b>第三人称：参天大树树屋村的吊桥</b><br><code>tp_giant_treehouse</code></sub> |

### 🏛️ Batch 6 · Structures & Hidden Places（8 张）

结构与秘境：要塞末地传送门、沙漠神殿、堡垒遗迹、丛林神庙、海底神殿、紫水晶洞、末地城、红树林沼泽。

提示词：[`prompt/batch06.json`](prompt/batch06.json)

| | |
| :---: | :---: |
| <img src="output/batch06/tp_stronghold_portal.png" alt="第三人称：要塞末地传送门房间" width="480"><br><sub><b>第三人称：要塞末地传送门房间</b><br><code>tp_stronghold_portal</code></sub> | <img src="output/batch06/fpv_desert_temple_trap.png" alt="第一人称：沙漠神殿拆陷阱拿宝箱" width="480"><br><sub><b>第一人称：沙漠神殿拆陷阱拿宝箱</b><br><code>fpv_desert_temple_trap</code></sub> |
| <img src="output/batch06/tp_bastion_barter.png" alt="第三人称：堡垒遗迹与猪灵以物易物" width="480"><br><sub><b>第三人称：堡垒遗迹与猪灵以物易物</b><br><code>tp_bastion_barter</code></sub> | <img src="output/batch06/tp_jungle_temple.png" alt="第三人称：丛林神庙与藤蔓机关" width="480"><br><sub><b>第三人称：丛林神庙与藤蔓机关</b><br><code>tp_jungle_temple</code></sub> |
| <img src="output/batch06/tp_ocean_monument.png" alt="第三人称：海底神殿与守卫者" width="480"><br><sub><b>第三人称：海底神殿与守卫者</b><br><code>tp_ocean_monument</code></sub> | <img src="output/batch06/tp_amethyst_geode.png" alt="第三人称：紫水晶洞内部探索" width="480"><br><sub><b>第三人称：紫水晶洞内部探索</b><br><code>tp_amethyst_geode</code></sub> |
| <img src="output/batch06/tp_end_city.png" alt="第三人称：末地城与潜影贝" width="480"><br><sub><b>第三人称：末地城与潜影贝</b><br><code>tp_end_city</code></sub> | <img src="output/batch06/tp_mangrove_frogs.png" alt="第三人称：红树林沼泽与青蛙" width="480"><br><sub><b>第三人称：红树林沼泽与青蛙</b><br><code>tp_mangrove_frogs</code></sub> |

### 🌄 Batch 7 · Wild Biomes & Encounters（9 张）

野外巡礼与遭遇：苦力怕对峙、星空露营、风袭丘陵、烈焰人战斗、酿造、观星、发光鱿鱼湖、海龟孵化、沉船寻宝。

提示词：[`prompt/batch07.json`](prompt/batch07.json)

| | |
| :---: | :---: |
| <img src="output/batch07/tp_creeper_standoff.png" alt="第三人称：与高压苦力怕对峙" width="480"><br><sub><b>第三人称：与高压苦力怕对峙</b><br><code>tp_creeper_standoff</code></sub> | <img src="output/batch07/tp_campfire_stars.png" alt="第三人称：星空下森林露营烤面包" width="480"><br><sub><b>第三人称：星空下森林露营烤面包</b><br><code>tp_campfire_stars</code></sub> |
| <img src="output/batch07/tp_windswept_horse.png" alt="第三人称：风袭丘陵骑马，山羊作伴" width="480"><br><sub><b>第三人称：风袭丘陵骑马，山羊作伴</b><br><code>tp_windswept_horse</code></sub> | <img src="output/batch07/tp_blaze_fortress.png" alt="第三人称：下界要塞迎战烈焰人" width="480"><br><sub><b>第三人称：下界要塞迎战烈焰人</b><br><code>tp_blaze_fortress</code></sub> |
| <img src="output/batch07/fpv_brewing_stand.png" alt="第一人称：炼药锅与酿造台旁递药水" width="480"><br><sub><b>第一人称：炼药锅与酿造台旁递药水</b><br><code>fpv_brewing_stand</code></sub> | <img src="output/batch07/fpv_spyglass_stars.png" alt="第一人称：山顶用望远镜看流星" width="480"><br><sub><b>第一人称：山顶用望远镜看流星</b><br><code>fpv_spyglass_stars</code></sub> |
| <img src="output/batch07/tp_glow_squid_lake.png" alt="第三人称：地下湖划船看发光鱿鱼" width="480"><br><sub><b>第三人称：地下湖划船看发光鱿鱼</b><br><code>tp_glow_squid_lake</code></sub> | <img src="output/batch07/tp_turtle_hatching.png" alt="第三人称：月夜海滩小海龟破壳" width="480"><br><sub><b>第三人称：月夜海滩小海龟破壳</b><br><code>tp_turtle_hatching</code></sub> |
| <img src="output/batch07/tp_shipwreck_map.png" alt="第三人称：沉船海滩看藏宝图" width="480"><br><sub><b>第三人称：沉船海滩看藏宝图</b><br><code>tp_shipwreck_map</code></sub> |  |

### ✨ Batch 8 · Special Moments & Fun（10 张）

特别时刻：幼年生物、冰钓、细雪乌龙、信标金字塔、废弃矿井、诡异森林、热带草原、滴水石洞穴、白桦野餐、黑森林。

提示词：[`prompt/batch08.json`](prompt/batch08.json)

| | |
| :---: | :---: |
| <img src="output/batch08/tp_baby_mobs_playground.png" alt="第三人称：花海被幼年小动物包围" width="480"><br><sub><b>第三人称：花海被幼年小动物包围</b><br><code>tp_baby_mobs_playground</code></sub> | <img src="output/batch08/fpv_ice_fishing.png" alt="第一人称：冰封海面凿洞钓鱼" width="480"><br><sub><b>第一人称：冰封海面凿洞钓鱼</b><br><code>fpv_ice_fishing</code></sub> |
| <img src="output/batch08/tp_powder_snow_mishap.png" alt="第三人称：陷进细雪，山羊看戏" width="480"><br><sub><b>第三人称：陷进细雪，山羊看戏</b><br><code>tp_powder_snow_mishap</code></sub> | <img src="output/batch08/tp_beacon_pyramid.png" alt="第三人称：金字塔顶的信标光柱" width="480"><br><sub><b>第三人称：金字塔顶的信标光柱</b><br><code>tp_beacon_pyramid</code></sub> |
| <img src="output/batch08/tp_abandoned_mineshaft.png" alt="第三人称：废弃矿井劈蜘蛛网" width="480"><br><sub><b>第三人称：废弃矿井劈蜘蛛网</b><br><code>tp_abandoned_mineshaft</code></sub> | <img src="output/batch08/tp_warped_forest_ender.png" alt="第三人称：诡异森林戴南瓜送方块" width="480"><br><sub><b>第三人称：诡异森林戴南瓜送方块</b><br><code>tp_warped_forest_ender</code></sub> |
| <img src="output/batch08/tp_savanna_sunset.png" alt="第三人称：金合欢树上看热带草原日落" width="480"><br><sub><b>第三人称：金合欢树上看热带草原日落</b><br><code>tp_savanna_sunset</code></sub> | <img src="output/batch08/tp_dripstone_cavern.png" alt="第三人称：滴水石洞穴天然石桥" width="480"><br><sub><b>第三人称：滴水石洞穴天然石桥</b><br><code>tp_dripstone_cavern</code></sub> |
| <img src="output/batch08/tp_birch_forest_picnic.png" alt="第三人称：白桦林草地野餐" width="480"><br><sub><b>第三人称：白桦林草地野餐</b><br><code>tp_birch_forest_picnic</code></sub> | <img src="output/batch08/tp_dark_forest_mushrooms.png" alt="第三人称：黑森林巨型蘑菇与光柱" width="480"><br><sub><b>第三人称：黑森林巨型蘑菇与光柱</b><br><code>tp_dark_forest_mushrooms</code></sub> |

### 🌌 Batch 9 · Far Frontiers（7 张）

远方边境：玄武岩三角洲、绯红森林（第二人称）、末地外岛紫颂森林、掠袭者前哨站、满月女巫小屋、史莱姆蹦床、海底废墟。

提示词：[`prompt/batch09.json`](prompt/batch09.json)

| | |
| :---: | :---: |
| <img src="output/batch09/tp_basalt_deltas_magma.png" alt="第三人称：玄武岩三角洲跳过岩浆块" width="480"><br><sub><b>第三人称：玄武岩三角洲跳过岩浆块</b><br><code>tp_basalt_deltas_magma</code></sub> | <img src="output/batch09/sp_crimson_hoglin.png" alt="第二人称：以疣猪兽视角看初音递绯红菌" width="480"><br><sub><b>第二人称：以疣猪兽视角看初音递绯红菌</b><br><code>sp_crimson_hoglin</code></sub> |
| <img src="output/batch09/tp_chorus_forest_end.png" alt="第三人称：末地外岛紫颂森林与末影人" width="480"><br><sub><b>第三人称：末地外岛紫颂森林与末影人</b><br><code>tp_chorus_forest_end</code></sub> | <img src="output/batch09/tp_pillager_outpost_stealth.png" alt="第三人称：潜行掠袭者前哨站，铁傀儡被囚" width="480"><br><sub><b>第三人称：潜行掠袭者前哨站，铁傀儡被囚</b><br><code>tp_pillager_outpost_stealth</code></sub> |
| <img src="output/batch09/tp_witch_hut_moon.png" alt="第三人称：满月沼泽女巫小屋熬药" width="480"><br><sub><b>第三人称：满月沼泽女巫小屋熬药</b><br><code>tp_witch_hut_moon</code></sub> | <img src="output/batch09/tp_slime_trampoline.png" alt="第三人称：史莱姆块蹦床，开心起飞" width="480"><br><sub><b>第三人称：史莱姆块蹦床，开心起飞</b><br><code>tp_slime_trampoline</code></sub> |
| <img src="output/batch09/fpv_ocean_ruins_drowned.png" alt="第一人称：海底废墟持三叉戟战溺尸" width="480"><br><sub><b>第一人称：海底废墟持三叉戟战溺尸</b><br><code>fpv_ocean_ruins_drowned</code></sub> |  |

### 🌾 Batch 10 · Hearth & Harvest（7 张）

炉火与丰收：日出麦田、面包房（第二人称）、交易大厅、储物间、战利品室、锻造台、向日葵平原。

提示词：[`prompt/batch10.json`](prompt/batch10.json)

| | |
| :---: | :---: |
| <img src="output/batch10/tp_farm_sunrise_harvest.png" alt="第三人称：日出麦田收割，铁傀儡守望" width="480"><br><sub><b>第三人称：日出麦田收割，铁傀儡守望</b><br><code>tp_farm_sunrise_harvest</code></sub> | <img src="output/batch10/sp_bakery_kitchen.png" alt="第二人称：以顾客视角接过初音烤的南瓜派" width="480"><br><sub><b>第二人称：以顾客视角接过初音烤的南瓜派</b><br><code>sp_bakery_kitchen</code></sub> |
| <img src="output/batch10/tp_trading_hall.png" alt="第三人称：村庄交易大厅用绿宝石换书" width="480"><br><sub><b>第三人称：村庄交易大厅用绿宝石换书</b><br><code>tp_trading_hall</code></sub> | <img src="output/batch10/tp_storage_room.png" alt="第三人称：整理满墙箱子与展示框的仓库" width="480"><br><sub><b>第三人称：整理满墙箱子与展示框的仓库</b><br><code>tp_storage_room</code></sub> |
| <img src="output/batch10/tp_trophy_room.png" alt="第三人称：战利品陈列室，龙蛋与下界之星" width="480"><br><sub><b>第三人称：战利品陈列室，龙蛋与下界之星</b><br><code>tp_trophy_room</code></sub> | <img src="output/batch10/fpv_smithing_table.png" alt="第一人称：锻造台把下界合金锭镶上钻石胸甲" width="480"><br><sub><b>第一人称：锻造台把下界合金锭镶上钻石胸甲</b><br><code>fpv_smithing_table</code></sub> |
| <img src="output/batch10/tp_sunflower_golden_hour.png" alt="第三人称：金色时刻的向日葵平原" width="480"><br><sub><b>第三人称：金色时刻的向日葵平原</b><br><code>tp_sunflower_golden_hour</code></sub> |  |

### 🌼 Batch 11 · Field Days & Small Joys（6 张）

田野与小小幸福：草甸看云、原始松木针叶林、狼铠（第二人称）、采蜜、制图台、烟花庆典。

提示词：[`prompt/batch11.json`](prompt/batch11.json)

| | |
| :---: | :---: |
| <img src="output/batch11/tp_meadow_clouds.png" alt="第三人称：草甸花丛仰躺看云" width="480"><br><sub><b>第三人称：草甸花丛仰躺看云</b><br><code>tp_meadow_clouds</code></sub> | <img src="output/batch11/tp_old_growth_taiga.png" alt="第三人称：原始松木针叶林采甜浆果" width="480"><br><sub><b>第三人称：原始松木针叶林采甜浆果</b><br><code>tp_old_growth_taiga</code></sub> |
| <img src="output/batch11/sp_wolf_armor_pov.png" alt="第二人称：以狼的视角看初音给穿狼铠" width="480"><br><sub><b>第二人称：以狼的视角看初音给穿狼铠</b><br><code>sp_wolf_armor_pov</code></sub> | <img src="output/batch11/fpv_honey_harvest.png" alt="第一人称：蜂巢下剪蜜脾收蜂蜜" width="480"><br><sub><b>第一人称：蜂巢下剪蜜脾收蜂蜜</b><br><code>fpv_honey_harvest</code></sub> |
| <img src="output/batch11/fpv_cartography_table.png" alt="第一人称：制图台前看藏宝图与指南针" width="480"><br><sub><b>第一人称：制图台前看藏宝图与指南针</b><br><code>fpv_cartography_table</code></sub> | <img src="output/batch11/tp_fireworks_festival.png" alt="第三人称：湖畔码头放烟花庆典" width="480"><br><sub><b>第三人称：湖畔码头放烟花庆典</b><br><code>tp_fireworks_festival</code></sub> |

### 🎯 Batch 12 · Dungeons & Contraptions（7 张）

地牢与机关：地牢开箱、森林靶场、气泡柱电梯、月夜幻翼、末地龙蛋祭坛、骑猪比赛（第二人称）、废弃传送门。

提示词：[`prompt/batch12.json`](prompt/batch12.json)

| | |
| :---: | :---: |
| <img src="output/batch12/fpv_dungeon_chest.png" alt="第一人称：地牢刷怪笼旁伸手开箱" width="480"><br><sub><b>第一人称：地牢刷怪笼旁伸手开箱</b><br><code>fpv_dungeon_chest</code></sub> | <img src="output/batch12/fpv_archery_range.png" alt="第一人称：森林靶场拉弓射靶" width="480"><br><sub><b>第一人称：森林靶场拉弓射靶</b><br><code>fpv_archery_range</code></sub> |
| <img src="output/batch12/tp_bubble_column.png" alt="第三人称：玻璃气泡柱电梯升上海底基地" width="480"><br><sub><b>第三人称：玻璃气泡柱电梯升上海底基地</b><br><code>tp_bubble_column</code></sub> | <img src="output/batch12/tp_phantom_night_ocean.png" alt="第三人称：满月海面小船上挥剑挡幻翼" width="480"><br><sub><b>第三人称：满月海面小船上挥剑挡幻翼</b><br><code>tp_phantom_night_ocean</code></sub> |
| <img src="output/batch12/tp_dragon_egg_altar.png" alt="第三人称：末地返回传送门安放龙蛋" width="480"><br><sub><b>第三人称：末地返回传送门安放龙蛋</b><br><code>tp_dragon_egg_altar</code></sub> | <img src="output/batch12/sp_pig_race_pov.png" alt="第二人称：以骑猪村民视角看初音飙猪" width="480"><br><sub><b>第二人称：以骑猪村民视角看初音飙猪</b><br><code>sp_pig_race_pov</code></sub> |
| <img src="output/batch12/tp_ruined_portal.png" alt="第三人称：黄昏废弃传送门与紫色光晕" width="480"><br><sub><b>第三人称：黄昏废弃传送门与紫色光晕</b><br><code>tp_ruined_portal</code></sub> |  |

### 🌅 Batch 13 · Golden Hour Finale（6 张）

金色终章：云海日出、矿洞归途、矿车隧道、丛林瀑布、海岸灯塔、沙堡（第二人称）。

提示词：[`prompt/batch13.json`](prompt/batch13.json)

| | |
| :---: | :---: |
| <img src="output/batch13/tp_cloud_sea_sunrise.png" alt="第三人称：云海之上山巅迎日出" width="480"><br><sub><b>第三人称：云海之上山巅迎日出</b><br><code>tp_cloud_sea_sunrise</code></sub> | <img src="output/batch13/tp_mine_exit_sunrise.png" alt="第三人称：带着钻石走出矿洞迎朝阳" width="480"><br><sub><b>第三人称：带着钻石走出矿洞迎朝阳</b><br><code>tp_mine_exit_sunrise</code></sub> |
| <img src="output/batch13/fpv_minecart_ride.png" alt="第一人称：乘矿车穿过矿洞隧道" width="480"><br><sub><b>第一人称：乘矿车穿过矿洞隧道</b><br><code>fpv_minecart_ride</code></sub> | <img src="output/batch13/tp_jungle_waterfall.png" alt="第三人称：丛林瀑布水潭与彩虹" width="480"><br><sub><b>第三人称：丛林瀑布水潭与彩虹</b><br><code>tp_jungle_waterfall</code></sub> |
| <img src="output/batch13/tp_coastal_lighthouse.png" alt="第三人称：海岸灯塔阳台与信标光柱" width="480"><br><sub><b>第三人称：海岸灯塔阳台与信标光柱</b><br><code>tp_coastal_lighthouse</code></sub> | <img src="output/batch13/sp_sandcastle_pov.png" alt="第二人称：以海龟视角看初音堆沙堡" width="480"><br><sub><b>第二人称：以海龟视角看初音堆沙堡</b><br><code>sp_sandcastle_pov</code></sub> |

### 🌃 Batch 14 · Neon Nights & After Hours（10 张）

霓虹夜生活：雨夜天台、街机厅、照相亭、夜市、地铁、摩天轮、雷暴与深夜拉面，初音与 Teto / 铃 / 连 / 音留。

提示词：[`prompt/batch14.json`](prompt/batch14.json)

| | |
| :---: | :---: |
| <img src="output/batch14/tp_neon_rooftop_teto.png" alt="第三人称：霓虹雨夜天台，初音与重音Teto" width="480"><br><sub><b>第三人称：霓虹雨夜天台，初音与重音Teto</b><br><code>tp_neon_rooftop_teto</code></sub> | <img src="output/batch14/fpv_arcade_night_rin.png" alt="第一人称：霓虹街机厅打音游，初音与镜音铃" width="480"><br><sub><b>第一人称：霓虹街机厅打音游，初音与镜音铃</b><br><code>fpv_arcade_night_rin</code></sub> |
| <img src="output/batch14/sp_photobooth_teto.png" alt="第二人称：照相亭镜头视角，初音与重音Teto" width="480"><br><sub><b>第二人称：照相亭镜头视角，初音与重音Teto</b><br><code>sp_photobooth_teto</code></sub> | <img src="output/batch14/tp_rainy_crosswalk_teto.png" alt="第三人称：雨夜霓虹斑马线牵手奔跑" width="480"><br><sub><b>第三人称：雨夜霓虹斑马线牵手奔跑</b><br><code>tp_rainy_crosswalk_teto</code></sub> |
| <img src="output/batch14/tp_night_market_rin_len.png" alt="第三人称：夜市灯笼下初音与镜音双子" width="480"><br><sub><b>第三人称：夜市灯笼下初音与镜音双子</b><br><code>tp_night_market_rin_len</code></sub> | <img src="output/batch14/fpv_rooftop_pool_neru.png" alt="第一人称：霓虹天台泳池，初音与亚北音留" width="480"><br><sub><b>第一人称：霓虹天台泳池，初音与亚北音留</b><br><code>fpv_rooftop_pool_neru</code></sub> |
| <img src="output/batch14/tp_metro_train_teto.png" alt="第三人称：夜间地铁车厢，Teto靠肩" width="480"><br><sub><b>第三人称：夜间地铁车厢，Teto靠肩</b><br><code>tp_metro_train_teto</code></sub> | <img src="output/batch14/sp_ferris_wheel_neru.png" alt="第二人称：摩天轮俯瞰霓虹城，初音与音留" width="480"><br><sub><b>第二人称：摩天轮俯瞰霓虹城，初音与音留</b><br><code>sp_ferris_wheel_neru</code></sub> |
| <img src="output/batch14/tp_thunder_rooftop_len.png" alt="第三人称：雷暴天台避雷针，初音与镜音连" width="480"><br><sub><b>第三人称：雷暴天台避雷针，初音与镜音连</b><br><code>tp_thunder_rooftop_len</code></sub> | <img src="output/batch14/fpv_late_night_ramen.png" alt="第一人称：深夜拉面摊，初音吃面" width="480"><br><sub><b>第一人称：深夜拉面摊，初音吃面</b><br><code>fpv_late_night_ramen</code></sub> |

### 🍂 Batch 15 · Seasons & Weather（10 张）

四季与天气：春日樱花、盛夏海滩、秋日森林、初雪打雪仗、雨天走廊、极光篝火、晨雾垂钓、沙漠绿洲。

提示词：[`prompt/batch15.json`](prompt/batch15.json)

| | |
| :---: | :---: |
| <img src="output/batch15/tp_spring_cherry_rin.png" alt="第三人称：春日樱花野餐，初音与镜音铃" width="480"><br><sub><b>第三人称：春日樱花野餐，初音与镜音铃</b><br><code>tp_spring_cherry_rin</code></sub> | <img src="output/batch15/fpv_summer_beach_teto.png" alt="第一人称：盛夏海滩踩水，初音与Teto" width="480"><br><sub><b>第一人称：盛夏海滩踩水，初音与Teto</b><br><code>fpv_summer_beach_teto</code></sub> |
| <img src="output/batch15/tp_autumn_forest_rin_len.png" alt="第三人称：秋日森林落叶，初音与镜音双子" width="480"><br><sub><b>第三人称：秋日森林落叶，初音与镜音双子</b><br><code>tp_autumn_forest_rin_len</code></sub> | <img src="output/batch15/sp_snowball_teto.png" alt="第二人称：雪傀儡视角看初音与Teto打雪仗" width="480"><br><sub><b>第二人称：雪傀儡视角看初音与Teto打雪仗</b><br><code>sp_snowball_teto</code></sub> |
| <img src="output/batch15/tp_rainy_porch_neru.png" alt="第三人称：雨天木廊热饮，初音与亚北音留" width="480"><br><sub><b>第三人称：雨天木廊热饮，初音与亚北音留</b><br><code>tp_rainy_porch_neru</code></sub> | <img src="output/batch15/fpv_harvest_patch_len.png" alt="第一人称：黄昏南瓜田提灯，初音与镜音连" width="480"><br><sub><b>第一人称：黄昏南瓜田提灯，初音与镜音连</b><br><code>fpv_harvest_patch_len</code></sub> |
| <img src="output/batch15/tp_aurora_campfire_teto_rin.png" alt="第三人称：极光雪原篝火，初音、Teto与铃" width="480"><br><sub><b>第三人称：极光雪原篝火，初音、Teto与铃</b><br><code>tp_aurora_campfire_teto_rin</code></sub> | <img src="output/batch15/tp_foggy_lake_teto_len.png" alt="第三人称：晨雾湖岸垂钓，初音、Teto与连" width="480"><br><sub><b>第三人称：晨雾湖岸垂钓，初音、Teto与连</b><br><code>tp_foggy_lake_teto_len</code></sub> |
| <img src="output/batch15/tp_desert_oasis_rin.png" alt="第三人称：沙漠绿洲日落，初音与镜音铃" width="480"><br><sub><b>第三人称：沙漠绿洲日落，初音与镜音铃</b><br><code>tp_desert_oasis_rin</code></sub> | <img src="output/batch15/tp_first_snow_village_teto.png" alt="第三人称：初雪村庄接雪花，初音与Teto" width="480"><br><sub><b>第三人称：初雪村庄接雪花，初音与Teto</b><br><code>tp_first_snow_village_teto</code></sub> |

### 🌊 Batch 16 · Sky, Sea & Hidden Wonders（10 张）

天空、海洋与奇境：夜光珊瑚、鞘翅峡谷、海豚视角、浮空岛、冰晶洞窟、天文台、竹林天灯、海底基地、蘑菇伞盖、沙漠流星。

提示词：[`prompt/batch16.json`](prompt/batch16.json)

| | |
| :---: | :---: |
| <img src="output/batch16/tp_coral_night_rin.png" alt="第三人称：夜光珊瑚礁，初音与镜音铃" width="480"><br><sub><b>第三人称：夜光珊瑚礁，初音与镜音铃</b><br><code>tp_coral_night_rin</code></sub> | <img src="output/batch16/fpv_elytra_canyon_teto.png" alt="第一人称：日出峡谷鞘翅飞行，初音与Teto" width="480"><br><sub><b>第一人称：日出峡谷鞘翅飞行，初音与Teto</b><br><code>fpv_elytra_canyon_teto</code></sub> |
| <img src="output/batch16/sp_dolphin_pov_teto.png" alt="第二人称：海豚视角看初音与Teto潜水" width="480"><br><sub><b>第二人称：海豚视角看初音与Teto潜水</b><br><code>sp_dolphin_pov_teto</code></sub> | <img src="output/batch16/tp_sky_island_sunset_neru.png" alt="第三人称：浮空岛云海日落，初音与音留" width="480"><br><sub><b>第三人称：浮空岛云海日落，初音与音留</b><br><code>tp_sky_island_sunset_neru</code></sub> |
| <img src="output/batch16/tp_ice_cave_crystals_rin_len.png" alt="第三人称：冰晶洞窟探秘，初音与镜音双子" width="480"><br><sub><b>第三人称：冰晶洞窟探秘，初音与镜音双子</b><br><code>tp_ice_cave_crystals_rin_len</code></sub> | <img src="output/batch16/fpv_observatory_teto.png" alt="第一人称：山顶天文台看流星雨，初音与Teto" width="480"><br><sub><b>第一人称：山顶天文台看流星雨，初音与Teto</b><br><code>fpv_observatory_teto</code></sub> |
| <img src="output/batch16/tp_bamboo_fireflies_rin_len.png" alt="第三人称：蓝调竹林天灯萤火，初音与双子" width="480"><br><sub><b>第三人称：蓝调竹林天灯萤火，初音与双子</b><br><code>tp_bamboo_fireflies_rin_len</code></sub> | <img src="output/batch16/tp_underwater_base_teto.png" alt="第三人称：海底玻璃基地，初音与Teto" width="480"><br><sub><b>第三人称：海底玻璃基地，初音与Teto</b><br><code>tp_underwater_base_teto</code></sub> |
| <img src="output/batch16/tp_mushroom_canopy_sunset_neru.png" alt="第三人称：蘑菇岛伞盖看日落，初音与音留" width="480"><br><sub><b>第三人称：蘑菇岛伞盖看日落，初音与音留</b><br><code>tp_mushroom_canopy_sunset_neru</code></sub> | <img src="output/batch16/tp_desert_meteor_rin.png" alt="第三人称：沙漠星夜流星，初音与镜音铃" width="480"><br><sub><b>第三人称：沙漠星夜流星，初音与镜音铃</b><br><code>tp_desert_meteor_rin</code></sub> |

### 🎆 Batch 17 · Festival & Concert（10 张）

祭典与演出：全员主舞台、音乐节前排、后台视角、太鼓、祭典摊、广场共舞、屋顶弹唱、烟花终场、花车游行、雨夜返场。

提示词：[`prompt/batch17.json`](prompt/batch17.json)

| | |
| :---: | :---: |
| <img src="output/batch17/tp_main_stage_all.png" alt="第三人称：全员主舞台演唱会" width="480"><br><sub><b>第三人称：全员主舞台演唱会</b><br><code>tp_main_stage_all</code></sub> | <img src="output/batch17/fpv_front_row_rin.png" alt="第一人称：音乐节前排应援，初音与镜音铃" width="480"><br><sub><b>第一人称：音乐节前排应援，初音与镜音铃</b><br><code>fpv_front_row_rin</code></sub> |
| <img src="output/batch17/sp_backstage_teto.png" alt="第二人称：后台化妆镜视角，初音整理发饰" width="480"><br><sub><b>第二人称：后台化妆镜视角，初音整理发饰</b><br><code>sp_backstage_teto</code></sub> | <img src="output/batch17/tp_taiko_dusk_rin_len.png" alt="第三人称：暮色祭典太鼓，初音与镜音双子" width="480"><br><sub><b>第三人称：暮色祭典太鼓，初音与镜音双子</b><br><code>tp_taiko_dusk_rin_len</code></sub> |
| <img src="output/batch17/fpv_festival_stall_neru.png" alt="第一人称：夜市祭典小吃摊，初音与音留" width="480"><br><sub><b>第一人称：夜市祭典小吃摊，初音与音留</b><br><code>fpv_festival_stall_neru</code></sub> | <img src="output/batch17/tp_jukebox_dance_teto_neru.png" alt="第三人称：点唱机广场共舞，初音、Teto与音留" width="480"><br><sub><b>第三人称：点唱机广场共舞，初音、Teto与音留</b><br><code>tp_jukebox_dance_teto_neru</code></sub> |
| <img src="output/batch17/tp_rooftop_acoustic_len.png" alt="第三人称：屋顶夕阳弹唱，初音与镜音连" width="480"><br><sub><b>第三人称：屋顶夕阳弹唱，初音与镜音连</b><br><code>tp_rooftop_acoustic_len</code></sub> | <img src="output/batch17/tp_fireworks_finale_all.png" alt="第三人称：全员湖畔烟花终场" width="480"><br><sub><b>第三人称：全员湖畔烟花终场</b><br><code>tp_fireworks_finale_all</code></sub> |
| <img src="output/batch17/sp_parade_float_teto.png" alt="第二人称：祭典花车游行人潮视角，初音与Teto" width="480"><br><sub><b>第二人称：祭典花车游行人潮视角，初音与Teto</b><br><code>sp_parade_float_teto</code></sub> | <img src="output/batch17/tp_encore_rain_neru.png" alt="第三人称：雨夜露天返场，初音与音留" width="480"><br><sub><b>第三人称：雨夜露天返场，初音与音留</b><br><code>tp_encore_rain_neru</code></sub> |

### 🧺 Batch 18 · Slice of Life & Adventures（10 张）

日常与冒险：清晨面包房、营地热可可、雨天图书馆、麦田列车、玻璃花房、洞穴野餐、狗狗视角、雾湖垂钓、紫水晶矿车、日出海崖全员。

提示词：[`prompt/batch18.json`](prompt/batch18.json)

| | |
| :---: | :---: |
| <img src="output/batch18/tp_bakery_morning_teto.png" alt="第三人称：清晨面包房，初音与Teto" width="480"><br><sub><b>第三人称：清晨面包房，初音与Teto</b><br><code>tp_bakery_morning_teto</code></sub> | <img src="output/batch18/fpv_camping_cocoa_rin.png" alt="第一人称：蓝调营地热可可，初音与镜音铃" width="480"><br><sub><b>第一人称：蓝调营地热可可，初音与镜音铃</b><br><code>fpv_camping_cocoa_rin</code></sub> |
| <img src="output/batch18/tp_library_rain_len_neru.png" alt="第三人称：雨天图书馆共读，初音、连与音留" width="480"><br><sub><b>第三人称：雨天图书馆共读，初音、连与音留</b><br><code>tp_library_rain_len_neru</code></sub> | <img src="output/batch18/tp_train_golden_teto_len.png" alt="第三人称：金色麦田矿车列车，初音、Teto与连" width="480"><br><sub><b>第三人称：金色麦田矿车列车，初音、Teto与连</b><br><code>tp_train_golden_teto_len</code></sub> |
| <img src="output/batch18/fpv_greenhouse_neru.png" alt="第一人称：晨雾玻璃花房浇花，初音与音留" width="480"><br><sub><b>第一人称：晨雾玻璃花房浇花，初音与音留</b><br><code>fpv_greenhouse_neru</code></sub> | <img src="output/batch18/tp_lush_cave_picnic_teto.png" alt="第三人称：繁茂洞穴荧光野餐，初音与Teto" width="480"><br><sub><b>第三人称：繁茂洞穴荧光野餐，初音与Teto</b><br><code>tp_lush_cave_picnic_teto</code></sub> |
| <img src="output/batch18/sp_dog_picnic_rin.png" alt="第二人称：狼视角看初音与镜音铃喂饼干" width="480"><br><sub><b>第二人称：狼视角看初音与镜音铃喂饼干</b><br><code>sp_dog_picnic_rin</code></sub> | <img src="output/batch18/tp_fishing_dawn_len.png" alt="第三人称：黎明雾湖垂钓，初音与镜音连" width="480"><br><sub><b>第三人称：黎明雾湖垂钓，初音与镜音连</b><br><code>tp_fishing_dawn_len</code></sub> |
| <img src="output/batch18/tp_amethyst_minecart_neru.png" alt="第三人称：紫水晶洞乘矿车，初音与音留" width="480"><br><sub><b>第三人称：紫水晶洞乘矿车，初音与音留</b><br><code>tp_amethyst_minecart_neru</code></sub> | <img src="output/batch18/tp_sunrise_cliff_all.png" alt="第三人称：日出海崖全员合照" width="480"><br><sub><b>第三人称：日出海崖全员合照</b><br><code>tp_sunrise_cliff_all</code></sub> |

### 🏮 Batch 19 · Twilight & Lanterns（10 张）

暮色与灯火：河灯、雪村冰灯、冰瀑日出、夜樱桥、丛林吊桥、恶地石拱、海滩篝火、屋顶花园。

提示词：[`prompt/batch19.json`](prompt/batch19.json)

| | |
| :---: | :---: |
| <img src="output/batch19/tp_lantern_river_teto_neru.png" alt="第三人称：暮色河畔放河灯，初音、Teto与音留" width="480"><br><sub><b>第三人称：暮色河畔放河灯，初音、Teto与音留</b><br><code>tp_lantern_river_teto_neru</code></sub> | <img src="output/batch19/fpv_twilight_lantern_len.png" alt="第一人称：暮色山顶点灯，初音与镜音连" width="480"><br><sub><b>第一人称：暮色山顶点灯，初音与镜音连</b><br><code>fpv_twilight_lantern_len</code></sub> |
| <img src="output/batch19/sp_lantern_craft_rin.png" alt="第二人称：灯会手作摊视角，初音与Teto做灯笼" width="480"><br><sub><b>第二人称：灯会手作摊视角，初音与Teto做灯笼</b><br><code>sp_lantern_craft_rin</code></sub> | <img src="output/batch19/tp_ice_lantern_festival_teto_rin.png" alt="第三人称：雪村冰灯节，初音、Teto与镜音铃" width="480"><br><sub><b>第三人称：雪村冰灯节，初音、Teto与镜音铃</b><br><code>tp_ice_lantern_festival_teto_rin</code></sub> |
| <img src="output/batch19/tp_frozen_waterfall_sunrise_rin.png" alt="第三人称：日出冰瀑，初音与镜音铃" width="480"><br><sub><b>第三人称：日出冰瀑，初音与镜音铃</b><br><code>tp_frozen_waterfall_sunrise_rin</code></sub> | <img src="output/batch19/tp_cherry_night_bridge_rin.png" alt="第三人称：夜樱小桥流水，初音与镜音铃" width="480"><br><sub><b>第三人称：夜樱小桥流水，初音与镜音铃</b><br><code>tp_cherry_night_bridge_rin</code></sub> |
| <img src="output/batch19/tp_jungle_bridge_sunset_teto_len.png" alt="第三人称：日落丛林吊桥，初音、Teto与连" width="480"><br><sub><b>第三人称：日落丛林吊桥，初音、Teto与连</b><br><code>tp_jungle_bridge_sunset_teto_len</code></sub> | <img src="output/batch19/tp_mesa_arch_dusk_neru.png" alt="第三人称：恶地石拱暮色，初音与亚北音留" width="480"><br><sub><b>第三人称：恶地石拱暮色，初音与亚北音留</b><br><code>tp_mesa_arch_dusk_neru</code></sub> |
| <img src="output/batch19/tp_beach_bonfire_dusk_len_neru.png" alt="第三人称：黄昏海滩篝火，初音、连与音留" width="480"><br><sub><b>第三人称：黄昏海滩篝火，初音、连与音留</b><br><code>tp_beach_bonfire_dusk_len_neru</code></sub> | <img src="output/batch19/fpv_sunset_garden_teto.png" alt="第一人称：夕阳屋顶花园，初音与Teto摆灯" width="480"><br><sub><b>第一人称：夕阳屋顶花园，初音与Teto摆灯</b><br><code>fpv_sunset_garden_teto</code></sub> |

### 🌪️ Batch 20 · Wild Weather & Skies（10 张）

天气与天象：日食、沙尘暴、暴风雪、雨后彩虹、季风共伞、雾凇日出、风暴灯塔、热浪、水洼、雷暴露台。

提示词：[`prompt/batch20.json`](prompt/batch20.json)

| | |
| :---: | :---: |
| <img src="output/batch20/tp_solar_eclipse_teto.png" alt="第三人称：海上日食奇观，初音与Teto" width="480"><br><sub><b>第三人称：海上日食奇观，初音与Teto</b><br><code>tp_solar_eclipse_teto</code></sub> | <img src="output/batch20/fpv_sandstorm_neru.png" alt="第一人称：金色沙尘暴峡谷，初音与音留" width="480"><br><sub><b>第一人称：金色沙尘暴峡谷，初音与音留</b><br><code>fpv_sandstorm_neru</code></sub> |
| <img src="output/batch20/tp_blizzard_ridge_rin_len.png" alt="第三人称：暴风雪山脊，初音与镜音双子" width="480"><br><sub><b>第三人称：暴风雪山脊，初音与镜音双子</b><br><code>tp_blizzard_ridge_rin_len</code></sub> | <img src="output/batch20/tp_rainbow_meadow_teto_rin.png" alt="第三人称：雨后彩虹花甸，初音、Teto与铃" width="480"><br><sub><b>第三人称：雨后彩虹花甸，初音、Teto与铃</b><br><code>tp_rainbow_meadow_teto_rin</code></sub> |
| <img src="output/batch20/sp_monsoon_umbrella_len.png" alt="第二人称：季风骤雨共伞，初音回眸" width="480"><br><sub><b>第二人称：季风骤雨共伞，初音回眸</b><br><code>sp_monsoon_umbrella_len</code></sub> | <img src="output/batch20/tp_frosty_sunrise_teto_len.png" alt="第三人称：雾凇日出溪桥，初音、Teto与连" width="480"><br><sub><b>第三人称：雾凇日出溪桥，初音、Teto与连</b><br><code>tp_frosty_sunrise_teto_len</code></sub> |
| <img src="output/batch20/tp_storm_lighthouse_len.png" alt="第三人称：风暴灯塔巨浪，初音与镜音连" width="480"><br><sub><b>第三人称：风暴灯塔巨浪，初音与镜音连</b><br><code>tp_storm_lighthouse_len</code></sub> | <img src="output/batch20/tp_heat_mirage_badlands_neru.png" alt="第三人称：正午热浪恶地，初音与音留" width="480"><br><sub><b>第三人称：正午热浪恶地，初音与音留</b><br><code>tp_heat_mirage_badlands_neru</code></sub> |
| <img src="output/batch20/fpv_after_rain_puddle_rin.png" alt="第一人称：雨后水洼踩水，初音与镜音铃" width="480"><br><sub><b>第一人称：雨后水洼踩水，初音与镜音铃</b><br><code>fpv_after_rain_puddle_rin</code></sub> | <img src="output/batch20/fpv_thunder_balcony_neru.png" alt="第一人称：雷暴海崖阳台，初音与音留" width="480"><br><sub><b>第一人称：雷暴海崖阳台，初音与音留</b><br><code>fpv_thunder_balcony_neru</code></sub> |

### 🫧 Batch 21 · Underwater & Underground（10 张）

水下与地底：水下峡谷、夜光海湾、美西螈、紫水晶音乐会、深暗古城、地底瀑布、沉船寻宝、试炼金库、冰湖灯孔。

提示词：[`prompt/batch21.json`](prompt/batch21.json)

| | |
| :---: | :---: |
| <img src="output/batch21/tp_flooded_ravine_teto.png" alt="第三人称：水下峡谷洞潜，初音与Teto" width="480"><br><sub><b>第三人称：水下峡谷洞潜，初音与Teto</b><br><code>tp_flooded_ravine_teto</code></sub> | <img src="output/batch21/fpv_bioluminescent_bay_rin.png" alt="第一人称：夜光蓝海湾划船，初音与镜音铃" width="480"><br><sub><b>第一人称：夜光蓝海湾划船，初音与镜音铃</b><br><code>fpv_bioluminescent_bay_rin</code></sub> |
| <img src="output/batch21/sp_axolotl_pov_neru.png" alt="第二人称：美西螈视角看初音与音留" width="480"><br><sub><b>第二人称：美西螈视角看初音与音留</b><br><code>sp_axolotl_pov_neru</code></sub> | <img src="output/batch21/tp_amethyst_cavern_concert_rin_len.png" alt="第三人称：紫水晶洞窟演唱会，初音与镜音双子" width="480"><br><sub><b>第三人称：紫水晶洞窟演唱会，初音与镜音双子</b><br><code>tp_amethyst_cavern_concert_rin_len</code></sub> |
| <img src="output/batch21/tp_sculk_lantern_teto.png" alt="第三人称：深暗古城提魂灯潜行，初音与Teto" width="480"><br><sub><b>第三人称：深暗古城提魂灯潜行，初音与Teto</b><br><code>tp_sculk_lantern_teto</code></sub> | <img src="output/batch21/tp_underground_waterfall_rin_len.png" alt="第三人称：地底瀑布洞窟，初音与镜音双子" width="480"><br><sub><b>第三人称：地底瀑布洞窟，初音与镜音双子</b><br><code>tp_underground_waterfall_rin_len</code></sub> |
| <img src="output/batch21/tp_shipwreck_dive_teto_neru.png" alt="第三人称：海底沉船寻宝，初音、Teto与音留" width="480"><br><sub><b>第三人称：海底沉船寻宝，初音、Teto与音留</b><br><code>tp_shipwreck_dive_teto_neru</code></sub> | <img src="output/batch21/fpv_sculk_sneak_rin.png" alt="第一人称：深暗之域铺羊毛潜行，初音与镜音铃" width="480"><br><sub><b>第一人称：深暗之域铺羊毛潜行，初音与镜音铃</b><br><code>fpv_sculk_sneak_rin</code></sub> |
| <img src="output/batch21/tp_trial_vault_teto_rin.png" alt="第三人称：试炼密室开启金库，初音、Teto与铃" width="480"><br><sub><b>第三人称：试炼密室开启金库，初音、Teto与铃</b><br><code>tp_trial_vault_teto_rin</code></sub> | <img src="output/batch21/tp_frozen_lake_lanterns_neru.png" alt="第三人称：冰湖凿孔点灯，初音与音留" width="480"><br><sub><b>第三人称：冰湖凿孔点灯，初音与音留</b><br><code>tp_frozen_lake_lanterns_neru</code></sub> |

### 🧸 Batch 22 · Cozy Hideaways & Celebrations（10 张）

温馨日常与庆祝：雪中温泉、姜饼烘焙、枕头堡垒、猫咖、秋夜篝火、花园茶会、雪夜壁炉、清晨集市、许愿树、花店。

提示词：[`prompt/batch22.json`](prompt/batch22.json)

| | |
| :---: | :---: |
| <img src="output/batch22/tp_snowy_hot_spring_teto_neru.png" alt="第三人称：雪中温泉赏雪，初音、Teto与音留" width="480"><br><sub><b>第三人称：雪中温泉赏雪，初音、Teto与音留</b><br><code>tp_snowy_hot_spring_teto_neru</code></sub> | <img src="output/batch22/fpv_home_baking_rin.png" alt="第一人称：冬日家中烤姜饼，初音与镜音铃" width="480"><br><sub><b>第一人称：冬日家中烤姜饼，初音与镜音铃</b><br><code>fpv_home_baking_rin</code></sub> |
| <img src="output/batch22/tp_pillow_fort_teto_len.png" alt="第三人称：阁楼枕头堡垒，初音、Teto与连" width="480"><br><sub><b>第三人称：阁楼枕头堡垒，初音、Teto与连</b><br><code>tp_pillow_fort_teto_len</code></sub> | <img src="output/batch22/sp_cat_cafe_neru.png" alt="第二人称：猫咖顾客视角，初音与音留" width="480"><br><sub><b>第二人称：猫咖顾客视角，初音与音留</b><br><code>sp_cat_cafe_neru</code></sub> |
| <img src="output/batch22/tp_autumn_lakeside_bonfire_teto_rin.png" alt="第三人称：秋夜湖畔篝火，初音、Teto与铃" width="480"><br><sub><b>第三人称：秋夜湖畔篝火，初音、Teto与铃</b><br><code>tp_autumn_lakeside_bonfire_teto_rin</code></sub> | <img src="output/batch22/tp_garden_tea_party_all.png" alt="第三人称：繁花拱门下全员下午茶" width="480"><br><sub><b>第三人称：繁花拱门下全员下午茶</b><br><code>tp_garden_tea_party_all</code></sub> |
| <img src="output/batch22/fpv_cabin_fireplace_teto.png" alt="第一人称：雪夜小木屋壁炉，初音与Teto" width="480"><br><sub><b>第一人称：雪夜小木屋壁炉，初音与Teto</b><br><code>fpv_cabin_fireplace_teto</code></sub> | <img src="output/batch22/tp_morning_market_rin_len.png" alt="第三人称：清晨集市买菜，初音与镜音双子" width="480"><br><sub><b>第三人称：清晨集市买菜，初音与镜音双子</b><br><code>tp_morning_market_rin_len</code></sub> |
| <img src="output/batch22/tp_wish_tree_neru.png" alt="第三人称：暮色许愿树挂灯牌，初音与音留" width="480"><br><sub><b>第三人称：暮色许愿树挂灯牌，初音与音留</b><br><code>tp_wish_tree_neru</code></sub> | <img src="output/batch22/tp_flower_shop_rin.png" alt="第三人称：阳光花店插花，初音与镜音铃" width="480"><br><sub><b>第三人称：阳光花店插花，初音与镜音铃</b><br><code>tp_flower_shop_rin</code></sub> |

### 🌠 Batch 23 · World Tour & Grand Finale（10 张）

环游与终章：樱花湖演出、花瓣湖划船、熊猫野餐、海底日出、下界熔岩桥、骆驼竞速、暮色划船、蘑菇岛雨、泻湖跳水、流星湖全员。

提示词：[`prompt/batch23.json`](prompt/batch23.json)

| | |
| :---: | :---: |
| <img src="output/batch23/tp_cherry_lake_concert_teto.png" alt="第三人称：春日樱花湖畔演出，初音与Teto" width="480"><br><sub><b>第三人称：春日樱花湖畔演出，初音与Teto</b><br><code>tp_cherry_lake_concert_teto</code></sub> | <img src="output/batch23/fpv_petal_lake_rin.png" alt="第一人称：花瓣湖划船接花瓣，初音与镜音铃" width="480"><br><sub><b>第一人称：花瓣湖划船接花瓣，初音与镜音铃</b><br><code>fpv_petal_lake_rin</code></sub> |
| <img src="output/batch23/sp_panda_pov_teto.png" alt="第二人称：熊猫视角看初音与Teto竹林野餐" width="480"><br><sub><b>第二人称：熊猫视角看初音与Teto竹林野餐</b><br><code>sp_panda_pov_teto</code></sub> | <img src="output/batch23/tp_underwater_sunrise_teto_rin.png" alt="第三人称：海底日出潜水，初音、Teto与铃" width="480"><br><sub><b>第三人称：海底日出潜水，初音、Teto与铃</b><br><code>tp_underwater_sunrise_teto_rin</code></sub> |
| <img src="output/batch23/tp_nether_bridge_trio.png" alt="第三人称：下界熔岩桥三人行，初音、音留与铃" width="480"><br><sub><b>第三人称：下界熔岩桥三人行，初音、音留与铃</b><br><code>tp_nether_bridge_trio</code></sub> | <img src="output/batch23/tp_camel_race_neru_len.png" alt="第三人称：恶地骆驼竞速，初音、音留与连" width="480"><br><sub><b>第三人称：恶地骆驼竞速，初音、音留与连</b><br><code>tp_camel_race_neru_len</code></sub> |
| <img src="output/batch23/fpv_rowboat_twilight_teto_neru.png" alt="第一人称：暮色湖面划船，初音、Teto与音留" width="480"><br><sub><b>第一人称：暮色湖面划船，初音、Teto与音留</b><br><code>fpv_rowboat_twilight_teto_neru</code></sub> | <img src="output/batch23/tp_mushroom_rain_neru.png" alt="第三人称：蘑菇岛雨中避雨，初音与音留" width="480"><br><sub><b>第三人称：蘑菇岛雨中避雨，初音与音留</b><br><code>tp_mushroom_rain_neru</code></sub> |
| <img src="output/batch23/tp_lagoon_jump_teto_len.png" alt="第三人称：雨林泻湖跳水，初音、Teto与连" width="480"><br><sub><b>第三人称：雨林泻湖跳水，初音、Teto与连</b><br><code>tp_lagoon_jump_teto_len</code></sub> | <img src="output/batch23/tp_meteor_lake_all.png" alt="第三人称：流星湖畔全员收官" width="480"><br><sub><b>第三人称：流星湖畔全员收官</b><br><code>tp_meteor_lake_all</code></sub> |

### 🏅 Batch 24 · Minecraft Sports Festival（10 张）

运动节主题：跑酷、雪地 Spleef、划船、建筑赛、射箭、钓鱼、夺旗、矿车、泥地障碍与颁奖，全员活力开场。

提示词：[`prompt/batch24.json`](prompt/batch24.json)

| | |
| :---: | :---: |
| <img src="output/batch24/tp_parkour_course_teto_rin.png" alt="第三人称：跑酷赛道飞跃，初音、Teto与铃" width="480"><br><sub><b>第三人称：跑酷赛道飞跃，初音、Teto与铃</b><br><code>tp_parkour_course_teto_rin</code></sub> | <img src="output/batch24/fpv_spleef_arena_len.png" alt="第一人称：雪地 Spleef 竞技场，初音与连" width="480"><br><sub><b>第一人称：雪地 Spleef 竞技场，初音与连</b><br><code>fpv_spleef_arena_len</code></sub> |
| <img src="output/batch24/sp_boat_race_referee_rin.png" alt="第二人称：赛艇终点裁判视角，初音与铃" width="480"><br><sub><b>第二人称：赛艇终点裁判视角，初音与铃</b><br><code>sp_boat_race_referee_rin</code></sub> | <img src="output/batch24/tp_build_battle_teto_len.png" alt="第三人称：建筑大赛方块对决，初音、Teto与连" width="480"><br><sub><b>第三人称：建筑大赛方块对决，初音、Teto与连</b><br><code>tp_build_battle_teto_len</code></sub> |
| <img src="output/batch24/tp_archery_contest_neru.png" alt="第三人称：村庄射箭比赛，初音与音留" width="480"><br><sub><b>第三人称：村庄射箭比赛，初音与音留</b><br><code>tp_archery_contest_neru</code></sub> | <img src="output/batch24/fpv_fishing_derby_teto.png" alt="第一人称：湖畔钓鱼大赛，初音与Teto" width="480"><br><sub><b>第一人称：湖畔钓鱼大赛，初音与Teto</b><br><code>fpv_fishing_derby_teto</code></sub> |
| <img src="output/batch24/tp_capture_flag_teto_neru_len.png" alt="第三人称：草地夺旗赛冲刺，初音、Teto、音留与连" width="480"><br><sub><b>第三人称：草地夺旗赛冲刺，初音、Teto、音留与连</b><br><code>tp_capture_flag_teto_neru_len</code></sub> | <img src="output/batch24/tp_minecart_race_len_neru.png" alt="第三人称：矿车竞速，初音、连与音留" width="480"><br><sub><b>第三人称：矿车竞速，初音、连与音留</b><br><code>tp_minecart_race_len_neru</code></sub> |
| <img src="output/batch24/tp_mud_run_teto_rin.png" alt="第三人称：雨中泥地障碍赛，初音、Teto与铃" width="480"><br><sub><b>第三人称：雨中泥地障碍赛，初音、Teto与铃</b><br><code>tp_mud_run_teto_rin</code></sub> | <img src="output/batch24/tp_medal_ceremony_all.png" alt="第三人称：运动节颁奖台全员庆祝" width="480"><br><sub><b>第三人称：运动节颁奖台全员庆祝</b><br><code>tp_medal_ceremony_all</code></sub> |

### 🛶 Batch 25 · Tranquil Waters（10 张）

静水慢游：晨雾划船、金色独木舟、青蛙视角、河岸野餐、雨桥、激流、瀑布彩虹、海龟视角、冰河滑冰、码头鱼市。

提示词：[`prompt/batch25.json`](prompt/batch25.json)

| | |
| :---: | :---: |
| <img src="output/batch25/tp_rowing_dawn_teto.png" alt="第三人称：晨雾湖面划船，初音与Teto" width="480"><br><sub><b>第三人称：晨雾湖面划船，初音与Teto</b><br><code>tp_rowing_dawn_teto</code></sub> | <img src="output/batch25/fpv_canoe_golden_len.png" alt="第一人称：金色河面独木舟，初音与连" width="480"><br><sub><b>第一人称：金色河面独木舟，初音与连</b><br><code>fpv_canoe_golden_len</code></sub> |
| <img src="output/batch25/sp_frog_pov_rin.png" alt="第二人称：青蛙视角看码头上的初音与铃" width="480"><br><sub><b>第二人称：青蛙视角看码头上的初音与铃</b><br><code>sp_frog_pov_rin</code></sub> | <img src="output/batch25/tp_riverbank_picnic_neru.png" alt="第三人称：河边树荫野餐，初音与音留" width="480"><br><sub><b>第三人称：河边树荫野餐，初音与音留</b><br><code>tp_riverbank_picnic_neru</code></sub> |
| <img src="output/batch25/tp_rainy_bridge_rin.png" alt="第三人称：雨夜廊桥提灯，初音与铃" width="480"><br><sub><b>第三人称：雨夜廊桥提灯，初音与铃</b><br><code>tp_rainy_bridge_rin</code></sub> | <img src="output/batch25/fpv_paddle_rapids_teto.png" alt="第一人称：激流皮划艇，初音与Teto" width="480"><br><sub><b>第一人称：激流皮划艇，初音与Teto</b><br><code>fpv_paddle_rapids_teto</code></sub> |
| <img src="output/batch25/tp_waterfall_boat_rainbow_len.png" alt="第三人称：瀑布彩虹下木船，初音与连" width="480"><br><sub><b>第三人称：瀑布彩虹下木船，初音与连</b><br><code>tp_waterfall_boat_rainbow_len</code></sub> | <img src="output/batch25/sp_turtle_pov_neru.png" alt="第二人称：海龟视角看夕阳浅滩的初音与音留" width="480"><br><sub><b>第二人称：海龟视角看夕阳浅滩的初音与音留</b><br><code>sp_turtle_pov_neru</code></sub> |
| <img src="output/batch25/tp_frozen_river_skate_teto_len.png" alt="第三人称：暮色冰河滑冰，初音、Teto与连" width="480"><br><sub><b>第三人称：暮色冰河滑冰，初音、Teto与连</b><br><code>tp_frozen_river_skate_teto_len</code></sub> | <img src="output/batch25/tp_pier_fish_market_rin_len.png" alt="第三人称：晨光码头鱼市，初音与镜音双子" width="480"><br><sub><b>第三人称：晨光码头鱼市，初音与镜音双子</b><br><code>tp_pier_fish_market_rin_len</code></sub> |

### 🏔️ Batch 26 · Mountain Expeditions（10 张）

高山远征：云上花甸、悬崖攀岩、羊驼与狼的视角、晚霞篝火、山脊日出、雪峰插旗、冰瀑攀冰、星夜营地、高山湖、暮色下山。

提示词：[`prompt/batch26.json`](prompt/batch26.json)

| | |
| :---: | :---: |
| <img src="output/batch26/tp_alpine_meadow_dawn_rin.png" alt="第三人称：云海之上高山花甸，初音与铃" width="480"><br><sub><b>第三人称：云海之上高山花甸，初音与铃</b><br><code>tp_alpine_meadow_dawn_rin</code></sub> | <img src="output/batch26/fpv_rope_bridge_climb_teto.png" alt="第一人称：悬崖攀岩，初音与Teto" width="480"><br><sub><b>第一人称：悬崖攀岩，初音与Teto</b><br><code>fpv_rope_bridge_climb_teto</code></sub> |
| <img src="output/batch26/sp_llama_pov_neru.png" alt="第二人称：羊驼视角看蓝调营地，初音与音留" width="480"><br><sub><b>第二人称：羊驼视角看蓝调营地，初音与音留</b><br><code>sp_llama_pov_neru</code></sub> | <img src="output/batch26/tp_alpenglow_campfire_neru.png" alt="第三人称：雪峰晚霞篝火，初音与音留" width="480"><br><sub><b>第三人称：雪峰晚霞篝火，初音与音留</b><br><code>tp_alpenglow_campfire_neru</code></sub> |
| <img src="output/batch26/tp_cloud_ridge_teto_len.png" alt="第三人称：云海山脊迎日出，初音、Teto与连" width="480"><br><sub><b>第三人称：云海山脊迎日出，初音、Teto与连</b><br><code>tp_cloud_ridge_teto_len</code></sub> | <img src="output/batch26/fpv_summit_flag_teto.png" alt="第一人称：雪峰登顶插旗，初音与Teto" width="480"><br><sub><b>第一人称：雪峰登顶插旗，初音与Teto</b><br><code>fpv_summit_flag_teto</code></sub> |
| <img src="output/batch26/tp_ice_climb_twilight_rin.png" alt="第三人称：暮色冰瀑攀冰，初音与铃" width="480"><br><sub><b>第三人称：暮色冰瀑攀冰，初音与铃</b><br><code>tp_ice_climb_twilight_rin</code></sub> | <img src="output/batch26/sp_wolf_pov_neru.png" alt="第二人称：狼视角看星空营地，初音与音留" width="480"><br><sub><b>第二人称：狼视角看星空营地，初音与音留</b><br><code>sp_wolf_pov_neru</code></sub> |
| <img src="output/batch26/tp_mountain_lake_noon_rin_len.png" alt="第三人称：正午高山湖泊打水漂，初音与镜音双子" width="480"><br><sub><b>第三人称：正午高山湖泊打水漂，初音与镜音双子</b><br><code>tp_mountain_lake_noon_rin_len</code></sub> | <img src="output/batch26/tp_descent_twilight_teto_neru.png" alt="第三人称：暮色下山石阶提灯，初音、Teto与音留" width="480"><br><sub><b>第三人称：暮色下山石阶提灯，初音、Teto与音留</b><br><code>tp_descent_twilight_teto_neru</code></sub> |

### 🚜 Batch 27 · Harvest & Countryside（10 张）

丰收乡野：牧场、捡蛋、奶牛视角、果园、花冠、菜园浇水、干草车、兔子视角、山丘野餐、丰收月篝火。

提示词：[`prompt/batch27.json`](prompt/batch27.json)

| | |
| :---: | :---: |
| <img src="output/batch27/tp_animal_ranch_morning_teto.png" alt="第三人称：清晨牧场喂鸡羊，初音与Teto" width="480"><br><sub><b>第三人称：清晨牧场喂鸡羊，初音与Teto</b><br><code>tp_animal_ranch_morning_teto</code></sub> | <img src="output/batch27/fpv_farm_egg_collect_rin.png" alt="第一人称：农场捡鸡蛋，初音与铃" width="480"><br><sub><b>第一人称：农场捡鸡蛋，初音与铃</b><br><code>fpv_farm_egg_collect_rin</code></sub> |
| <img src="output/batch27/sp_cow_pov_teto.png" alt="第二人称：奶牛视角看初音与Teto喂麦" width="480"><br><sub><b>第二人称：奶牛视角看初音与Teto喂麦</b><br><code>sp_cow_pov_teto</code></sub> | <img src="output/batch27/tp_orchard_harvest_afternoon_neru.png" alt="第三人称：秋日果园摘苹果，初音与音留" width="480"><br><sub><b>第三人称：秋日果园摘苹果，初音与音留</b><br><code>tp_orchard_harvest_afternoon_neru</code></sub> |
| <img src="output/batch27/tp_flower_crowns_porch_rin_len.png" alt="第三人称：乡间门廊编花冠，初音与镜音双子" width="480"><br><sub><b>第三人称：乡间门廊编花冠，初音与镜音双子</b><br><code>tp_flower_crowns_porch_rin_len</code></sub> | <img src="output/batch27/fpv_veg_garden_watering_neru.png" alt="第一人称：晨雾菜园浇水，初音与音留" width="480"><br><sub><b>第一人称：晨雾菜园浇水，初音与音留</b><br><code>fpv_veg_garden_watering_neru</code></sub> |
| <img src="output/batch27/tp_hayride_dusk_all.png" alt="第三人称：暮色干草车全员出游" width="480"><br><sub><b>第三人称：暮色干草车全员出游</b><br><code>tp_hayride_dusk_all</code></sub> | <img src="output/batch27/sp_rabbit_pov_rin.png" alt="第二人称：兔子视角看菜园里的初音与铃" width="480"><br><sub><b>第二人称：兔子视角看菜园里的初音与铃</b><br><code>sp_rabbit_pov_rin</code></sub> |
| <img src="output/batch27/tp_picnic_hill_golden_teto_len.png" alt="第三人称：金色山丘野餐，初音、Teto与连" width="480"><br><sub><b>第三人称：金色山丘野餐，初音、Teto与连</b><br><code>tp_picnic_hill_golden_teto_len</code></sub> | <img src="output/batch27/tp_harvest_moon_bonfire_neru.png" alt="第三人称：丰收月夜篝火，初音与音留" width="480"><br><sub><b>第三人称：丰收月夜篝火，初音与音留</b><br><code>tp_harvest_moon_bonfire_neru</code></sub> |

### 🔮 Batch 28 · Magic & Potions（10 张）

魔法与药水：附魔塔、魔药坩埚、黑猫视角、彩色传送门、紫水晶施法、烛光图书馆、蘑菇巫师屋、狐狸视角、夜光药草园、漂浮茶会。

提示词：[`prompt/batch28.json`](prompt/batch28.json)

| | |
| :---: | :---: |
| <img src="output/batch28/tp_enchanting_tower_night_teto.png" alt="第三人称：星夜附魔塔，初音与Teto" width="480"><br><sub><b>第三人称：星夜附魔塔，初音与Teto</b><br><code>tp_enchanting_tower_night_teto</code></sub> | <img src="output/batch28/fpv_cauldron_brew_rin.png" alt="第一人称：熬制紫色药水，初音与铃" width="480"><br><sub><b>第一人称：熬制紫色药水，初音与铃</b><br><code>fpv_cauldron_brew_rin</code></sub> |
| <img src="output/batch28/sp_cat_familiar_pov_neru.png" alt="第二人称：黑猫视角看药水工坊的初音与音留" width="480"><br><sub><b>第二人称：黑猫视角看药水工坊的初音与音留</b><br><code>sp_cat_familiar_pov_neru</code></sub> | <img src="output/batch28/tp_portal_hall_teto_rin.png" alt="第三人称：彩色传送门大厅，初音、Teto与铃" width="480"><br><sub><b>第三人称：彩色传送门大厅，初音、Teto与铃</b><br><code>tp_portal_hall_teto_rin</code></sub> |
| <img src="output/batch28/tp_amethyst_spell_neru_len.png" alt="第三人称：紫水晶洞施法，初音、音留与连" width="480"><br><sub><b>第三人称：紫水晶洞施法，初音、音留与连</b><br><code>tp_amethyst_spell_neru_len</code></sub> | <img src="output/batch28/fpv_candlelit_library_len.png" alt="第一人称：烛光秘藏图书馆，初音与连" width="480"><br><sub><b>第一人称：烛光秘藏图书馆，初音与连</b><br><code>fpv_candlelit_library_len</code></sub> |
| <img src="output/batch28/tp_mushroom_wizard_hut_teto.png" alt="第三人称：暮色蘑菇巫师小屋，初音与Teto" width="480"><br><sub><b>第三人称：暮色蘑菇巫师小屋，初音与Teto</b><br><code>tp_mushroom_wizard_hut_teto</code></sub> | <img src="output/batch28/sp_fox_pov_rin.png" alt="第二人称：狐狸视角看月夜泉边的初音与铃" width="480"><br><sub><b>第二人称：狐狸视角看月夜泉边的初音与铃</b><br><code>sp_fox_pov_rin</code></sub> |
| <img src="output/batch28/tp_potion_garden_night_rin.png" alt="第三人称：夜光药草园，初音与铃" width="480"><br><sub><b>第三人称：夜光药草园，初音与铃</b><br><code>tp_potion_garden_night_rin</code></sub> | <img src="output/batch28/tp_floating_tea_party_teto_len.png" alt="第三人称：云海漂浮茶会，初音、Teto与连" width="480"><br><sub><b>第三人称：云海漂浮茶会，初音、Teto与连</b><br><code>tp_floating_tea_party_teto_len</code></sub> |

### 🎈 Batch 29 · Sky Kingdoms & Airships（10 张）

天空王国：云海飞艇全员、飞艇舵轮、幻翼视角、浮空城堡、雷暴航行、鞘翅穿云、云端垂钓、恶魂视角、天桥、热气球竞速。

提示词：[`prompt/batch29.json`](prompt/batch29.json)

| | |
| :---: | :---: |
| <img src="output/batch29/tp_airship_crew_all.png" alt="第三人称：云海飞艇全员合影" width="480"><br><sub><b>第三人称：云海飞艇全员合影</b><br><code>tp_airship_crew_all</code></sub> | <img src="output/batch29/fpv_airship_wheel_teto.png" alt="第一人称：飞艇舵轮远眺浮空岛，初音与Teto" width="480"><br><sub><b>第一人称：飞艇舵轮远眺浮空岛，初音与Teto</b><br><code>fpv_airship_wheel_teto</code></sub> |
| <img src="output/batch29/sp_phantom_pov_rin.png" alt="第二人称：幻翼视角看暮色飞艇，初音与铃" width="480"><br><sub><b>第二人称：幻翼视角看暮色飞艇，初音与铃</b><br><code>sp_phantom_pov_rin</code></sub> | <img src="output/batch29/tp_sky_castle_sunset_neru.png" alt="第三人称：夕阳浮空城堡阳台，初音与音留" width="480"><br><sub><b>第三人称：夕阳浮空城堡阳台，初音与音留</b><br><code>tp_sky_castle_sunset_neru</code></sub> |
| <img src="output/batch29/tp_skyship_storm_len.png" alt="第三人称：雷暴夜飞艇航行，初音与连" width="480"><br><sub><b>第三人称：雷暴夜飞艇航行，初音与连</b><br><code>tp_skyship_storm_len</code></sub> | <img src="output/batch29/fpv_cloud_swim_rin.png" alt="第一人称：鞘翅穿云飞行，初音与铃" width="480"><br><sub><b>第一人称：鞘翅穿云飞行，初音与铃</b><br><code>fpv_cloud_swim_rin</code></sub> |
| <img src="output/batch29/tp_sky_fishing_dawn_teto.png" alt="第三人称：晨空浮岛云端垂钓，初音与Teto" width="480"><br><sub><b>第三人称：晨空浮岛云端垂钓，初音与Teto</b><br><code>tp_sky_fishing_dawn_teto</code></sub> | <img src="output/batch29/sp_ghast_pov_neru.png" alt="第二人称：恶魂视角看星夜浮空平台，初音与音留" width="480"><br><sub><b>第二人称：恶魂视角看星夜浮空平台，初音与音留</b><br><code>sp_ghast_pov_neru</code></sub> |
| <img src="output/batch29/tp_sky_bridge_sunset_teto_len.png" alt="第三人称：暮色浮岛天桥，初音、Teto与连" width="480"><br><sub><b>第三人称：暮色浮岛天桥，初音、Teto与连</b><br><code>tp_sky_bridge_sunset_teto_len</code></sub> | <img src="output/batch29/tp_balloon_race_dawn_len.png" alt="第三人称：晨光热气球竞速，初音与连" width="480"><br><sub><b>第三人称：晨光热气球竞速，初音与连</b><br><code>tp_balloon_race_dawn_len</code></sub> |

### 🌋 Batch 30 · Nether & End Realms（10 张）

下界与末地：绯红森林茶会、灵魂沙峡谷、炽足兽视角、堡垒寻宝、末地紫颂野餐、末地船、熔岩瀑布、末影人视角、末地折跃门、下界大厅全员。

提示词：[`prompt/batch30.json`](prompt/batch30.json)

| | |
| :---: | :---: |
| <img src="output/batch30/tp_crimson_tea_teto.png" alt="第三人称：绯红森林茶会，初音与Teto" width="480"><br><sub><b>第三人称：绯红森林茶会，初音与Teto</b><br><code>tp_crimson_tea_teto</code></sub> | <img src="output/batch30/fpv_soul_valley_neru.png" alt="第一人称：蓝调灵魂沙峡谷提灯，初音与音留" width="480"><br><sub><b>第一人称：蓝调灵魂沙峡谷提灯，初音与音留</b><br><code>fpv_soul_valley_neru</code></sub> |
| <img src="output/batch30/sp_strider_pov_len.png" alt="第二人称：炽足兽视角看初音与连喂菌" width="480"><br><sub><b>第二人称：炽足兽视角看初音与连喂菌</b><br><code>sp_strider_pov_len</code></sub> | <img src="output/batch30/tp_bastion_treasure_neru_len.png" alt="第三人称：堡垒遗迹寻宝，初音、音留与连" width="480"><br><sub><b>第三人称：堡垒遗迹寻宝，初音、音留与连</b><br><code>tp_bastion_treasure_neru_len</code></sub> |
| <img src="output/batch30/tp_end_chorus_picnic_teto_rin.png" alt="第三人称：末地紫颂林野餐，初音、Teto与铃" width="480"><br><sub><b>第三人称：末地紫颂林野餐，初音、Teto与铃</b><br><code>tp_end_chorus_picnic_teto_rin</code></sub> | <img src="output/batch30/fpv_end_ship_len.png" alt="第一人称：末地船甲板手持鞘翅，初音与连" width="480"><br><sub><b>第一人称：末地船甲板手持鞘翅，初音与连</b><br><code>fpv_end_ship_len</code></sub> |
| <img src="output/batch30/tp_lava_falls_teto.png" alt="第三人称：下界熔岩瀑布，初音与Teto" width="480"><br><sub><b>第三人称：下界熔岩瀑布，初音与Teto</b><br><code>tp_lava_falls_teto</code></sub> | <img src="output/batch30/sp_enderman_pov_neru.png" alt="第二人称：末影人视角看初音与音留递草方块" width="480"><br><sub><b>第二人称：末影人视角看初音与音留递草方块</b><br><code>sp_enderman_pov_neru</code></sub> |
| <img src="output/batch30/tp_end_gateway_trio.png" alt="第三人称：末地折跃门三人组，初音、Teto与铃" width="480"><br><sub><b>第三人称：末地折跃门三人组，初音、Teto与铃</b><br><code>tp_end_gateway_trio</code></sub> | <img src="output/batch30/tp_nether_hub_all.png" alt="第三人称：下界大厅传送门全员" width="480"><br><sub><b>第三人称：下界大厅传送门全员</b><br><code>tp_nether_hub_all</code></sub> |

### ☔ Batch 31 · Rainy Indoor Days（10 张）

雨天室内：窗边编织、拼地图、猫咪视角、琴房、茶室、阅读角、阁楼画室全员、狗狗视角、玻璃花房瑜伽、桌游夜。

提示词：[`prompt/batch31.json`](prompt/batch31.json)

| | |
| :---: | :---: |
| <img src="output/batch31/tp_wool_crafts_sofa_rin_neru.png" alt="第三人称：雨天窗边织毛线，初音、铃与音留" width="480"><br><sub><b>第三人称：雨天窗边织毛线，初音、铃与音留</b><br><code>tp_wool_crafts_sofa_rin_neru</code></sub> | <img src="output/batch31/fpv_map_puzzle_teto.png" alt="第一人称：雨夜拼地图，初音与Teto" width="480"><br><sub><b>第一人称：雨夜拼地图，初音与Teto</b><br><code>fpv_map_puzzle_teto</code></sub> |
| <img src="output/batch31/sp_window_seat_cat_pov_neru.png" alt="第二人称：猫视角看窗边共读的初音与音留" width="480"><br><sub><b>第二人称：猫视角看窗边共读的初音与音留</b><br><code>sp_window_seat_cat_pov_neru</code></sub> | <img src="output/batch31/tp_piano_room_len.png" alt="第三人称：雨天琴房弹唱，初音与连" width="480"><br><sub><b>第三人称：雨天琴房弹唱，初音与连</b><br><code>tp_piano_room_len</code></sub> |
| <img src="output/batch31/tp_tea_room_teto_rin.png" alt="第三人称：雨天茶室品茶，初音、Teto与铃" width="480"><br><sub><b>第三人称：雨天茶室品茶，初音、Teto与铃</b><br><code>tp_tea_room_teto_rin</code></sub> | <img src="output/batch31/fpv_reading_nook_neru.png" alt="第一人称：雨夜阅读角，初音与音留" width="480"><br><sub><b>第一人称：雨夜阅读角，初音与音留</b><br><code>fpv_reading_nook_neru</code></sub> |
| <img src="output/batch31/tp_attic_art_club_all.png" alt="第三人称：雨天阁楼画室全员创作" width="480"><br><sub><b>第三人称：雨天阁楼画室全员创作</b><br><code>tp_attic_art_club_all</code></sub> | <img src="output/batch31/sp_dog_pov_teto.png" alt="第二人称：狗狗视角看桌边喝茶的初音与Teto" width="480"><br><sub><b>第二人称：狗狗视角看桌边喝茶的初音与Teto</b><br><code>sp_dog_pov_teto</code></sub> |
| <img src="output/batch31/tp_greenhouse_yoga_rin.png" alt="第三人称：雨中玻璃花房瑜伽，初音与铃" width="480"><br><sub><b>第三人称：雨中玻璃花房瑜伽，初音与铃</b><br><code>tp_greenhouse_yoga_rin</code></sub> | <img src="output/batch31/tp_board_game_night_len_neru.png" alt="第三人称：雨夜桌游，初音、连与音留" width="480"><br><sub><b>第三人称：雨夜桌游，初音、连与音留</b><br><code>tp_board_game_night_len_neru</code></sub> |

### 🏜️ Batch 32 · Desert, Canyon & Badlands Adventures（10 张）

沙漠峡谷与恶地：骆驼商队、水井、犰狳视角、峡谷吊桥、绿洲夜市、观景台、西部牧场、化石挖掘、绿洲星夜、台地日出全员。

提示词：[`prompt/batch32.json`](prompt/batch32.json)

| | |
| :---: | :---: |
| <img src="output/batch32/tp_desert_caravan_dawn_teto.png" alt="第三人称：晨光沙漠骆驼商队，初音与Teto" width="480"><br><sub><b>第三人称：晨光沙漠骆驼商队，初音与Teto</b><br><code>tp_desert_caravan_dawn_teto</code></sub> | <img src="output/batch32/fpv_desert_well_rin.png" alt="第一人称：正午沙漠水井探看，初音与铃" width="480"><br><sub><b>第一人称：正午沙漠水井探看，初音与铃</b><br><code>fpv_desert_well_rin</code></sub> |
| <img src="output/batch32/sp_armadillo_pov_neru.png" alt="第二人称：犰狳视角看暮色沙地的初音与音留" width="480"><br><sub><b>第二人称：犰狳视角看暮色沙地的初音与音留</b><br><code>sp_armadillo_pov_neru</code></sub> | <img src="output/batch32/tp_canyon_bridge_sunset_teto_len.png" alt="第三人称：日落红岩峡谷吊桥，初音、Teto与连" width="480"><br><sub><b>第三人称：日落红岩峡谷吊桥，初音、Teto与连</b><br><code>tp_canyon_bridge_sunset_teto_len</code></sub> |
| <img src="output/batch32/tp_oasis_market_dusk_rin_len.png" alt="第三人称：暮色绿洲夜市，初音与镜音双子" width="480"><br><sub><b>第三人称：暮色绿洲夜市，初音与镜音双子</b><br><code>tp_oasis_market_dusk_rin_len</code></sub> | <img src="output/batch32/fpv_canyon_lookout_neru.png" alt="第一人称：日出峡谷观景台望远，初音与音留" width="480"><br><sub><b>第一人称：日出峡谷观景台望远，初音与音留</b><br><code>fpv_canyon_lookout_neru</code></sub> |
| <img src="output/batch32/tp_badlands_ranch_teto_rin.png" alt="第三人称：恶地西部牧场，初音、Teto与铃" width="480"><br><sub><b>第三人称：恶地西部牧场，初音、Teto与铃</b><br><code>tp_badlands_ranch_teto_rin</code></sub> | <img src="output/batch32/tp_fossil_excavation_rin.png" alt="第三人称：沙漠化石挖掘，初音与铃" width="480"><br><sub><b>第三人称：沙漠化石挖掘，初音与铃</b><br><code>tp_fossil_excavation_rin</code></sub> |
| <img src="output/batch32/tp_oasis_stars_teto_neru.png" alt="第三人称：绿洲星夜篝火，初音、Teto与音留" width="480"><br><sub><b>第三人称：绿洲星夜篝火，初音、Teto与音留</b><br><code>tp_oasis_stars_teto_neru</code></sub> | <img src="output/batch32/tp_mesa_sunrise_all.png" alt="第三人称：恶地台地日出全员" width="480"><br><sub><b>第三人称：恶地台地日出全员</b><br><code>tp_mesa_sunrise_all</code></sub> |

### 🎉 Batch 33 · Grand Finale: 300 Images Celebration（10 张）

300 张纪念终章：全员 300 合照、蛋糕、相机视角、提灯游行、天台举杯、海滩篝火、果园灯舞、日落列车、绵羊视角、晨光漫天孔明灯。

提示词：[`prompt/batch33.json`](prompt/batch33.json)

| | |
| :---: | :---: |
| <img src="output/batch33/tp_300_group_photo_all.png" alt="第三人称：300 张纪念全员大合照" width="480"><br><sub><b>第三人称：300 张纪念全员大合照</b><br><code>tp_300_group_photo_all</code></sub> | <img src="output/batch33/fpv_celebration_cake_all.png" alt="第一人称：庆典蛋糕桌前全员端蛋糕" width="480"><br><sub><b>第一人称：庆典蛋糕桌前全员端蛋糕</b><br><code>fpv_celebration_cake_all</code></sub> |
| <img src="output/batch33/sp_camera_timer_pov_all.png" alt="第二人称：定时相机视角全员合影" width="480"><br><sub><b>第二人称：定时相机视角全员合影</b><br><code>sp_camera_timer_pov_all</code></sub> | <img src="output/batch33/tp_lantern_parade_all.png" alt="第三人称：星夜提灯游行全员" width="480"><br><sub><b>第三人称：星夜提灯游行全员</b><br><code>tp_lantern_parade_all</code></sub> |
| <img src="output/batch33/tp_rooftop_toast_teto_neru.png" alt="第三人称：日落天台举杯，初音、Teto与音留" width="480"><br><sub><b>第三人称：日落天台举杯，初音、Teto与音留</b><br><code>tp_rooftop_toast_teto_neru</code></sub> | <img src="output/batch33/fpv_beach_bonfire_toast_rin_len.png" alt="第一人称：星夜海滩篝火举杯，初音、铃与连" width="480"><br><sub><b>第一人称：星夜海滩篝火举杯，初音、铃与连</b><br><code>fpv_beach_bonfire_toast_rin_len</code></sub> |
| <img src="output/batch33/tp_orchard_fairy_lights_rin_len.png" alt="第三人称：灯串果园夜舞，初音与镜音双子" width="480"><br><sub><b>第三人称：灯串果园夜舞，初音与镜音双子</b><br><code>tp_orchard_fairy_lights_rin_len</code></sub> | <img src="output/batch33/tp_train_window_sunset_len_neru.png" alt="第三人称：日落列车车窗边，初音、连与音留" width="480"><br><sub><b>第三人称：日落列车车窗边，初音、连与音留</b><br><code>tp_train_window_sunset_len_neru</code></sub> |
| <img src="output/batch33/sp_sheep_pov_teto.png" alt="第二人称：绵羊视角看初音与Teto" width="480"><br><sub><b>第二人称：绵羊视角看初音与Teto</b><br><code>sp_sheep_pov_teto</code></sub> | <img src="output/batch33/tp_anniversary_lanterns_all.png" alt="第三人称：晨曦漫天孔明灯全员收官" width="480"><br><sub><b>第三人称：晨曦漫天孔明灯全员收官</b><br><code>tp_anniversary_lanterns_all</code></sub> |

### ⚙️ Batch 34 · Create: Gears & Steam Factory（10 张）

Create 机械动力专题：黄铜齿轮、蒸汽列车、机械臂、水车、自动流水线与飞艇码头，工坊与蒸汽朋克氛围拉满。

提示词：[`prompt/batch34.json`](prompt/batch34.json)

| | |
| :---: | :---: |
| <img src="output/batch34/fpv_gear_factory_teto.png" alt="第一人称：齿轮工厂手持扳手，初音与Teto" width="480"><br><sub><b>第一人称：齿轮工厂手持扳手，初音与Teto</b><br><code>fpv_gear_factory_teto</code></sub> | <img src="output/batch34/tp_train_station_dawn_teto_rin.png" alt="第三人称：晨光蒸汽火车站，初音、Teto与铃" width="480"><br><sub><b>第三人称：晨光蒸汽火车站，初音、Teto与铃</b><br><code>tp_train_station_dawn_teto_rin</code></sub> |
| <img src="output/batch34/sp_mechanical_arm_pov_neru.png" alt="第二人称：机械臂视角看工厂走廊的初音与音留" width="480"><br><sub><b>第二人称：机械臂视角看工厂走廊的初音与音留</b><br><code>sp_mechanical_arm_pov_neru</code></sub> | <img src="output/batch34/tp_water_wheel_river_len.png" alt="第三人称：河畔巨型水车工坊，初音与连" width="480"><br><sub><b>第三人称：河畔巨型水车工坊，初音与连</b><br><code>tp_water_wheel_river_len</code></sub> |
| <img src="output/batch34/fpv_contraption_building_rin.png" alt="第一人称：工作台组装机械装置，初音与铃" width="480"><br><sub><b>第一人称：工作台组装机械装置，初音与铃</b><br><code>fpv_contraption_building_rin</code></sub> | <img src="output/batch34/tp_factory_automation_teto.png" alt="第三人称：自动化流水线工厂，初音与Teto" width="480"><br><sub><b>第三人称：自动化流水线工厂，初音与Teto</b><br><code>tp_factory_automation_teto</code></sub> |
| <img src="output/batch34/sp_goggle_cat_pov_rin.png" alt="第二人称：护目镜猫咪视角，初音与铃修齿轮" width="480"><br><sub><b>第二人称：护目镜猫咪视角，初音与铃修齿轮</b><br><code>sp_goggle_cat_pov_rin</code></sub> | <img src="output/batch34/tp_airship_dock_dusk_all.png" alt="第三人称：暮色飞艇码头全员" width="480"><br><sub><b>第三人称：暮色飞艇码头全员</b><br><code>tp_airship_dock_dusk_all</code></sub> |
| <img src="output/batch34/tp_factory_night_shift_len_neru.png" alt="第三人称：工厂夜班搬运，初音、连与音留" width="480"><br><sub><b>第三人称：工厂夜班搬运，初音、连与音留</b><br><code>tp_factory_night_shift_len_neru</code></sub> | <img src="output/batch34/tp_clockwork_stage_teto_rin.png" alt="第三人称：发条齿轮舞台演出，初音、Teto与铃" width="480"><br><sub><b>第三人称：发条齿轮舞台演出，初音、Teto与铃</b><br><code>tp_clockwork_stage_teto_rin</code></sub> |

### 🍄 Batch 35 · Twilight Forest Adventure（10 张）

暮色森林专题：花环传送门、娜迦树篱迷宫、渡鸦视角、巫妖塔、九头蛇火沼、巨树攀爬、任务羊与冰宫城堡。

提示词：[`prompt/batch35.json`](prompt/batch35.json)

| | |
| :---: | :---: |
| <img src="output/batch35/tp_twilight_portal_entry_teto.png" alt="第三人称：花环传送门踏入暮色森林，初音与Teto" width="480"><br><sub><b>第三人称：花环传送门踏入暮色森林，初音与Teto</b><br><code>tp_twilight_portal_entry_teto</code></sub> | <img src="output/batch35/fpv_naga_courtyard_rin.png" alt="第一人称：树篱迷宫迎战娜迦，初音与铃" width="480"><br><sub><b>第一人称：树篱迷宫迎战娜迦，初音与铃</b><br><code>fpv_naga_courtyard_rin</code></sub> |
| <img src="output/batch35/sp_raven_pov_neru.png" alt="第二人称：渡鸦视角看暮色林间小径，初音与音留" width="480"><br><sub><b>第二人称：渡鸦视角看暮色林间小径，初音与音留</b><br><code>sp_raven_pov_neru</code></sub> | <img src="output/batch35/tp_lich_tower_neru_len.png" alt="第三人称：巫妖塔拾级而上，初音、音留与连" width="480"><br><sub><b>第三人称：巫妖塔拾级而上，初音、音留与连</b><br><code>tp_lich_tower_neru_len</code></sub> |
| <img src="output/batch35/tp_hydra_swamp_teto.png" alt="第三人称：火沼迎战九头蛇，初音与Teto" width="480"><br><sub><b>第三人称：火沼迎战九头蛇，初音与Teto</b><br><code>tp_hydra_swamp_teto</code></sub> | <img src="output/batch35/fpv_giant_tree_climb_len.png" alt="第一人称：攀登暮色巨树，初音与连" width="480"><br><sub><b>第一人称：攀登暮色巨树，初音与连</b><br><code>fpv_giant_tree_climb_len</code></sub> |
| <img src="output/batch35/sp_squirrel_pov_rin.png" alt="第二人称：松鼠视角看林间小屋，初音与铃" width="480"><br><sub><b>第二人称：松鼠视角看林间小屋，初音与铃</b><br><code>sp_squirrel_pov_rin</code></sub> | <img src="output/batch35/tp_quest_ram_all.png" alt="第三人称：彩虹任务羊与全员" width="480"><br><sub><b>第三人称：彩虹任务羊与全员</b><br><code>tp_quest_ram_all</code></sub> |
| <img src="output/batch35/tp_ice_queen_palace_rin_len.png" alt="第三人称：极光冰宫，初音与镜音双子" width="480"><br><sub><b>第三人称：极光冰宫，初音与镜音双子</b><br><code>tp_ice_queen_palace_rin_len</code></sub> | <img src="output/batch35/tp_twilight_castle_finale_teto_neru.png" alt="第三人称：暮色城堡眺望森林，初音、Teto与音留" width="480"><br><sub><b>第三人称：暮色城堡眺望森林，初音、Teto与音留</b><br><code>tp_twilight_castle_finale_teto_neru</code></sub> |

### 🍳 Batch 36 · Farmer's Delight Country Kitchen（10 张）

农夫乐事专题：农舍厨房、铁锅煎饼、稻草人视角、花廊下午茶、农夫市集、篝火炖锅、蜜蜂视角、丰收晚宴与湖畔烤鱼。

提示词：[`prompt/batch36.json`](prompt/batch36.json)

| | |
| :---: | :---: |
| <img src="output/batch36/tp_kitchen_prep_teto.png" alt="第三人称：清晨农舍厨房备菜，初音与Teto" width="480"><br><sub><b>第三人称：清晨农舍厨房备菜，初音与Teto</b><br><code>tp_kitchen_prep_teto</code></sub> | <img src="output/batch36/fpv_skillet_cooking_rin.png" alt="第一人称：铁锅煎饼，初音与铃" width="480"><br><sub><b>第一人称：铁锅煎饼，初音与铃</b><br><code>fpv_skillet_cooking_rin</code></sub> |
| <img src="output/batch36/sp_scarecrow_pov_neru.png" alt="第二人称：稻草人视角看麦田归途，初音与音留" width="480"><br><sub><b>第二人称：稻草人视角看麦田归途，初音与音留</b><br><code>sp_scarecrow_pov_neru</code></sub> | <img src="output/batch36/tp_afternoon_tea_rin_len.png" alt="第三人称：花廊下午茶，初音与镜音双子" width="480"><br><sub><b>第三人称：花廊下午茶，初音与镜音双子</b><br><code>tp_afternoon_tea_rin_len</code></sub> |
| <img src="output/batch36/tp_market_stall_dawn_neru.png" alt="第三人称：晨曦农夫市集摊位，初音与音留" width="480"><br><sub><b>第三人称：晨曦农夫市集摊位，初音与音留</b><br><code>tp_market_stall_dawn_neru</code></sub> | <img src="output/batch36/fpv_stew_pot_len.png" alt="第一人称：篝火炖锅，初音与连" width="480"><br><sub><b>第一人称：篝火炖锅，初音与连</b><br><code>fpv_stew_pot_len</code></sub> |
| <img src="output/batch36/sp_bee_pov_teto.png" alt="第二人称：蜜蜂视角看草莓园，初音与Teto" width="480"><br><sub><b>第二人称：蜜蜂视角看草莓园，初音与Teto</b><br><code>sp_bee_pov_teto</code></sub> | <img src="output/batch36/tp_feast_garden_all.png" alt="第三人称：灯串花园丰收晚宴全员" width="480"><br><sub><b>第三人称：灯串花园丰收晚宴全员</b><br><code>tp_feast_garden_all</code></sub> |
| <img src="output/batch36/tp_fishing_cookout_teto_len.png" alt="第三人称：湖畔烧烤煮鱼，初音、Teto与连" width="480"><br><sub><b>第三人称：湖畔烧烤煮鱼，初音、Teto与连</b><br><code>tp_fishing_cookout_teto_len</code></sub> | <img src="output/batch36/tp_bakery_counter_rin_neru.png" alt="第三人称：面包柜台递出甜点，初音与镜音双子" width="480"><br><sub><b>第三人称：面包柜台递出甜点，初音与镜音双子</b><br><code>tp_bakery_counter_rin_neru</code></sub> |

### 🤖 Batch 37 · Tech Mods: AE2 & Mekanism（10 张）

科技模组专题：AE2 存储终端、通用机械反应堆、数字采矿机、自动矿石处理线、数据中心、量子光桥与科技博览会。

提示词：[`prompt/batch37.json`](prompt/batch37.json)

| | |
| :---: | :---: |
| <img src="output/batch37/fpv_ae2_terminal_teto.png" alt="第一人称：触控 AE2 存储终端，初音与Teto" width="480"><br><sub><b>第一人称：触控 AE2 存储终端，初音与Teto</b><br><code>fpv_ae2_terminal_teto</code></sub> | <img src="output/batch37/tp_mekanism_fission_teto_rin.png" alt="第三人称：通用机械反应堆控制室，初音、Teto与铃" width="480"><br><sub><b>第三人称：通用机械反应堆控制室，初音、Teto与铃</b><br><code>tp_mekanism_fission_teto_rin</code></sub> |
| <img src="output/batch37/sp_helper_drone_pov_neru.png" alt="第二人称：助手无人机视角看工坊，初音与音留" width="480"><br><sub><b>第二人称：助手无人机视角看工坊，初音与音留</b><br><code>sp_helper_drone_pov_neru</code></sub> | <img src="output/batch37/tp_ae2_crafting_cube_len.png" alt="第三人称：AE2 合成立方全息投影，初音与连" width="480"><br><sub><b>第三人称：AE2 合成立方全息投影，初音与连</b><br><code>tp_ae2_crafting_cube_len</code></sub> |
| <img src="output/batch37/fpv_digital_miner_rin.png" alt="第一人称：数字采矿机扫描矿脉，初音与铃" width="480"><br><sub><b>第一人称：数字采矿机扫描矿脉，初音与铃</b><br><code>fpv_digital_miner_rin</code></sub> | <img src="output/batch37/tp_ore_processing_line_teto_neru.png" alt="第三人称：自动化矿石处理线，初音、Teto与音留" width="480"><br><sub><b>第三人称：自动化矿石处理线，初音、Teto与音留</b><br><code>tp_ore_processing_line_teto_neru</code></sub> |
| <img src="output/batch37/sp_holo_screen_pov_rin.png" alt="第二人称：全息屏幕视角看控制室，初音与铃" width="480"><br><sub><b>第二人称：全息屏幕视角看控制室，初音与铃</b><br><code>sp_holo_screen_pov_rin</code></sub> | <img src="output/batch37/tp_data_center_teto_len.png" alt="第三人称：夜光数据中心走廊，初音、Teto与连" width="480"><br><sub><b>第三人称：夜光数据中心走廊，初音、Teto与连</b><br><code>tp_data_center_teto_len</code></sub> |
| <img src="output/batch37/tp_quantum_bridge_neru_len.png" alt="第三人称：量子光桥跨越夜空，初音、音留与连" width="480"><br><sub><b>第三人称：量子光桥跨越夜空，初音、音留与连</b><br><code>tp_quantum_bridge_neru_len</code></sub> | <img src="output/batch37/tp_tech_expo_all.png" alt="第三人称：科技模组博览会全员" width="480"><br><sub><b>第三人称：科技模组博览会全员</b><br><code>tp_tech_expo_all</code></sub> |

### 🐉 Batch 38 · RLCraft Hardcore Survival（10 张）

RLCraft 硬核生存专题：火龙冰龙、骏鹰视角、战斗高塔、海蛇袭船、暗夜营地、小狼视角、巨鸟巢穴与遗落之城。

提示词：[`prompt/batch38.json`](prompt/batch38.json)

| | |
| :---: | :---: |
| <img src="output/batch38/fpv_dragon_fire_fight_teto.png" alt="第一人称：持剑盾迎战火龙，初音与Teto" width="480"><br><sub><b>第一人称：持剑盾迎战火龙，初音与Teto</b><br><code>fpv_dragon_fire_fight_teto</code></sub> | <img src="output/batch38/tp_ice_dragon_peak_len.png" alt="第三人称：雪峰对峙冰龙，初音与连" width="480"><br><sub><b>第三人称：雪峰对峙冰龙，初音与连</b><br><code>tp_ice_dragon_peak_len</code></sub> |
| <img src="output/batch38/sp_hippogryph_pov_neru.png" alt="第二人称：骏鹰视角看山崖营地，初音与音留" width="480"><br><sub><b>第二人称：骏鹰视角看山崖营地，初音与音留</b><br><code>sp_hippogryph_pov_neru</code></sub> | <img src="output/batch38/tp_battle_tower_trio.png" alt="第三人称：战斗高塔激战，初音、音留与连" width="480"><br><sub><b>第三人称：战斗高塔激战，初音、音留与连</b><br><code>tp_battle_tower_trio</code></sub> |
| <img src="output/batch38/tp_sea_serpent_dusk_teto_rin.png" alt="第三人称：暮色甲板迎战海蛇，初音、Teto与铃" width="480"><br><sub><b>第三人称：暮色甲板迎战海蛇，初音、Teto与铃</b><br><code>tp_sea_serpent_dusk_teto_rin</code></sub> | <img src="output/batch38/fpv_rlcraft_camp_night_neru.png" alt="第一人称：暗夜森林营地火把，初音与音留" width="480"><br><sub><b>第一人称：暗夜森林营地火把，初音与音留</b><br><code>fpv_rlcraft_camp_night_neru</code></sub> |
| <img src="output/batch38/sp_wolf_pup_pov_teto.png" alt="第二人称：小狼视角看篝火烤肉，初音与Teto" width="480"><br><sub><b>第二人称：小狼视角看篝火烤肉，初音与Teto</b><br><code>sp_wolf_pup_pov_teto</code></sub> | <img src="output/batch38/tp_roc_aerie_sunset_len.png" alt="第三人称：日落巨鸟巢穴，初音与连" width="480"><br><sub><b>第三人称：日落巨鸟巢穴，初音与连</b><br><code>tp_roc_aerie_sunset_len</code></sub> |
| <img src="output/batch38/tp_lost_cities_trio.png" alt="第三人称：暮色遗落之城探索，初音、Teto与连" width="480"><br><sub><b>第三人称：暮色遗落之城探索，初音、Teto与连</b><br><code>tp_lost_cities_trio</code></sub> | <img src="output/batch38/tp_dragon_roost_all.png" alt="第三人称：日出龙巢全员集结" width="480"><br><sub><b>第三人称：日出龙巢全员集结</b><br><code>tp_dragon_roost_all</code></sub> |

### ☁️ Batch 39 · SkyFactory & StoneBlock（10 张）

空岛与石头世界专题：浮空小岛、筛矿、小鸡视角、梯田农场、圆石生成器、地下基地、史莱姆视角与石中巨龙。

提示词：[`prompt/batch39.json`](prompt/batch39.json)

| | |
| :---: | :---: |
| <img src="output/batch39/tp_skyblock_island_teto.png" alt="第三人称：晨空小空岛，初音与Teto" width="480"><br><sub><b>第三人称：晨空小空岛，初音与Teto</b><br><code>tp_skyblock_island_teto</code></sub> | <img src="output/batch39/fpv_sky_sieve_len.png" alt="第一人称：空岛筛矿，初音与连" width="480"><br><sub><b>第一人称：空岛筛矿，初音与连</b><br><code>fpv_sky_sieve_len</code></sub> |
| <img src="output/batch39/sp_chicken_pov_neru.png" alt="第二人称：小鸡视角看空岛收集，初音与音留" width="480"><br><sub><b>第二人称：小鸡视角看空岛收集，初音与音留</b><br><code>sp_chicken_pov_neru</code></sub> | <img src="output/batch39/tp_sky_farm_dawn_rin.png" alt="第三人称：空岛梯田农场迎日出，初音与铃" width="480"><br><sub><b>第三人称：空岛梯田农场迎日出，初音与铃</b><br><code>tp_sky_farm_dawn_rin</code></sub> |
| <img src="output/batch39/fpv_stoneblock_mine_teto.png" alt="第一人称：石头世界矿洞挖矿，初音与Teto" width="480"><br><sub><b>第一人称：石头世界矿洞挖矿，初音与Teto</b><br><code>fpv_stoneblock_mine_teto</code></sub> | <img src="output/batch39/tp_stoneblock_base_neru_len.png" alt="第三人称：石头世界地下温馨基地，初音、音留与连" width="480"><br><sub><b>第三人称：石头世界地下温馨基地，初音、音留与连</b><br><code>tp_stoneblock_base_neru_len</code></sub> |
| <img src="output/batch39/sp_slime_pov_rin.png" alt="第二人称：史莱姆视角看矿洞初音与铃" width="480"><br><sub><b>第二人称：史莱姆视角看矿洞初音与铃</b><br><code>sp_slime_pov_rin</code></sub> | <img src="output/batch39/tp_cobble_generator_teto_len.png" alt="第三人称：圆石生成器与机器，初音、Teto与连" width="480"><br><sub><b>第三人称：圆石生成器与机器，初音、Teto与连</b><br><code>tp_cobble_generator_teto_len</code></sub> |
| <img src="output/batch39/tp_sky_island_village_all.png" alt="第三人称：暮色空岛村庄全员" width="480"><br><sub><b>第三人称：暮色空岛村庄全员</b><br><code>tp_sky_island_village_all</code></sub> | <img src="output/batch39/tp_stoneblock_dragon_trio.png" alt="第三人称：石头世界地下迎战巨龙，初音、Teto与铃" width="480"><br><sub><b>第三人称：石头世界地下迎战巨龙，初音、Teto与铃</b><br><code>tp_stoneblock_dragon_trio</code></sub> |

### 🪄 Batch 40 · Magic Mods: Botania & Thaumcraft（10 张）

魔法模组专题：植物魔法花园、神秘时代研究台、魔镜视角、猩红仪式、奥术工作台、诡异方尖碑、猫头鹰视角与盖亚竞技场。

提示词：[`prompt/batch40.json`](prompt/batch40.json)

| | |
| :---: | :---: |
| <img src="output/batch40/tp_botania_mana_garden_teto.png" alt="第三人称：植物魔法花园，初音与Teto" width="480"><br><sub><b>第三人称：植物魔法花园，初音与Teto</b><br><code>tp_botania_mana_garden_teto</code></sub> | <img src="output/batch40/fpv_thaumcraft_research_rin.png" alt="第一人称：神秘时代研究台，初音与铃" width="480"><br><sub><b>第一人称：神秘时代研究台，初音与铃</b><br><code>fpv_thaumcraft_research_rin</code></sub> |
| <img src="output/batch40/sp_magic_mirror_pov_neru.png" alt="第二人称：魔镜视角看奥术书房，初音与音留" width="480"><br><sub><b>第二人称：魔镜视角看奥术书房，初音与音留</b><br><code>sp_magic_mirror_pov_neru</code></sub> | <img src="output/batch40/tp_blood_ritual_neru_len.png" alt="第三人称：猩红仪式法阵，初音、音留与连" width="480"><br><sub><b>第三人称：猩红仪式法阵，初音、音留与连</b><br><code>tp_blood_ritual_neru_len</code></sub> |
| <img src="output/batch40/fpv_arcane_workbench_teto.png" alt="第一人称：奥术工作台刻符，初音与Teto" width="480"><br><sub><b>第一人称：奥术工作台刻符，初音与Teto</b><br><code>fpv_arcane_workbench_teto</code></sub> | <img src="output/batch40/tp_eldritch_obelisk_rin_len.png" alt="第三人称：诡异方尖碑前，初音与镜音双子" width="480"><br><sub><b>第三人称：诡异方尖碑前，初音与镜音双子</b><br><code>tp_eldritch_obelisk_rin_len</code></sub> |
| <img src="output/batch40/sp_owl_pov_teto.png" alt="第二人称：猫头鹰视角看巫师书房，初音与Teto" width="480"><br><sub><b>第二人称：猫头鹰视角看巫师书房，初音与Teto</b><br><code>sp_owl_pov_teto</code></sub> | <img src="output/batch40/tp_gaia_arena_all.png" alt="第三人称：盖亚魔法竞技场全员" width="480"><br><sub><b>第三人称：盖亚魔法竞技场全员</b><br><code>tp_gaia_arena_all</code></sub> |
| <img src="output/batch40/tp_mana_pool_dusk_rin_len.png" alt="第三人称：暮色魔力池畔，初音与镜音双子" width="480"><br><sub><b>第三人称：暮色魔力池畔，初音与镜音双子</b><br><code>tp_mana_pool_dusk_rin_len</code></sub> | <img src="output/batch40/tp_arcane_academy_all.png" alt="第三人称：魔法学院大厅全员" width="480"><br><sub><b>第三人称：魔法学院大厅全员</b><br><code>tp_arcane_academy_all</code></sub> |

### 🦕 Batch 41 · Alex's Caves & Mobs（10 张）

Alex's Caves & Mobs 专题：史前洞穴、磁场洞穴、糖果洞穴、剧毒洞穴、深海裂谷、水豚视角、宝箱怪与奇境动物野餐。

提示词：[`prompt/batch41.json`](prompt/batch41.json)

| | |
| :---: | :---: |
| <img src="output/batch41/tp_primordial_cave_teto.png" alt="第三人称：史前洞穴与恐龙，初音与Teto" width="480"><br><sub><b>第三人称：史前洞穴与恐龙，初音与Teto</b><br><code>tp_primordial_cave_teto</code></sub> | <img src="output/batch41/fpv_magnetic_cave_rin.png" alt="第一人称：磁场洞穴探秘，初音与铃" width="480"><br><sub><b>第一人称：磁场洞穴探秘，初音与铃</b><br><code>fpv_magnetic_cave_rin</code></sub> |
| <img src="output/batch41/sp_sugar_glider_pov_neru.png" alt="第二人称：蜜袋鼯视角看糖果洞穴，初音与音留" width="480"><br><sub><b>第二人称：蜜袋鼯视角看糖果洞穴，初音与音留</b><br><code>sp_sugar_glider_pov_neru</code></sub> | <img src="output/batch41/tp_toxic_cave_neru_len.png" alt="第三人称：剧毒洞穴，初音、音留与连" width="480"><br><sub><b>第三人称：剧毒洞穴，初音、音留与连</b><br><code>tp_toxic_cave_neru_len</code></sub> |
| <img src="output/batch41/fpv_abyssal_chasm_teto.png" alt="第一人称：深海裂谷潜游，初音与Teto" width="480"><br><sub><b>第一人称：深海裂谷潜游，初音与Teto</b><br><code>fpv_abyssal_chasm_teto</code></sub> | <img src="output/batch41/sp_capybara_pov_rin.png" alt="第二人称：水豚视角看温泉，初音与铃" width="480"><br><sub><b>第二人称：水豚视角看温泉，初音与铃</b><br><code>sp_capybara_pov_rin</code></sub> |
| <img src="output/batch41/tp_forlorn_hollows_trio.png" alt="第三人称：幽暗菌洞探索，初音、Teto与铃" width="480"><br><sub><b>第三人称：幽暗菌洞探索，初音、Teto与铃</b><br><code>tp_forlorn_hollows_trio</code></sub> | <img src="output/batch41/tp_mimicube_treasure_len.png" alt="第三人称：宝箱怪与金币堆，初音与连" width="480"><br><sub><b>第三人称：宝箱怪与金币堆，初音与连</b><br><code>tp_mimicube_treasure_len</code></sub> |
| <img src="output/batch41/tp_mob_menagerie_picnic_all.png" alt="第三人称：奇境动物牧场野餐全员" width="480"><br><sub><b>第三人称：奇境动物牧场野餐全员</b><br><code>tp_mob_menagerie_picnic_all</code></sub> | <img src="output/batch41/tp_cave_expedition_all.png" alt="第三人称：巨型洞穴远征全员" width="480"><br><sub><b>第三人称：巨型洞穴远征全员</b><br><code>tp_cave_expedition_all</code></sub> |

### 🚀 Batch 42 · Dimension Mods: Aether, Undergarden & Space（10 张）

维度模组专题：天境浮空岛、飞天猪视角、深暗花园蘑菇林与地下河、月球基地、火星车、太空站与多维度门户大厅。

提示词：[`prompt/batch42.json`](prompt/batch42.json)

| | |
| :---: | :---: |
| <img src="output/batch42/tp_aether_sky_island_teto.png" alt="第三人称：天境金叶浮空岛，初音与Teto" width="480"><br><sub><b>第三人称：天境金叶浮空岛，初音与Teto</b><br><code>tp_aether_sky_island_teto</code></sub> | <img src="output/batch42/fpv_aether_sentry_rin.png" alt="第一人称：天境迎战哨卫方块，初音与铃" width="480"><br><sub><b>第一人称：天境迎战哨卫方块，初音与铃</b><br><code>fpv_aether_sentry_rin</code></sub> |
| <img src="output/batch42/sp_flying_pig_pov_neru.png" alt="第二人称：飞天猪视角看天境小屋，初音与音留" width="480"><br><sub><b>第二人称：飞天猪视角看天境小屋，初音与音留</b><br><code>sp_flying_pig_pov_neru</code></sub> | <img src="output/batch42/tp_undergarden_gloom_trio.png" alt="第三人称：深暗花园蘑菇林，初音、Teto与铃" width="480"><br><sub><b>第三人称：深暗花园蘑菇林，初音、Teto与铃</b><br><code>tp_undergarden_gloom_trio</code></sub> |
| <img src="output/batch42/fpv_undergarden_river_rin.png" alt="第一人称：深暗花园地下河划船，初音与铃" width="480"><br><sub><b>第一人称：深暗花园地下河划船，初音与铃</b><br><code>fpv_undergarden_river_rin</code></sub> | <img src="output/batch42/tp_astra_moon_base_len_neru.png" alt="第三人称：月球基地与地球，初音、连与音留" width="480"><br><sub><b>第三人称：月球基地与地球，初音、连与音留</b><br><code>tp_astra_moon_base_len_neru</code></sub> |
| <img src="output/batch42/fpv_astra_mars_rover_teto.png" alt="第一人称：火星车视角与红色荒原，初音与Teto" width="480"><br><sub><b>第一人称：火星车视角与红色荒原，初音与Teto</b><br><code>fpv_astra_mars_rover_teto</code></sub> | <img src="output/batch42/sp_rover_pov_rin.png" alt="第二人称：月球车视角看插旗，初音与铃" width="480"><br><sub><b>第二人称：月球车视角看插旗，初音与铃</b><br><code>sp_rover_pov_rin</code></sub> |
| <img src="output/batch42/tp_astra_space_station_teto_len.png" alt="第三人称：太空站玻璃舱，初音、Teto与连" width="480"><br><sub><b>第三人称：太空站玻璃舱，初音、Teto与连</b><br><code>tp_astra_space_station_teto_len</code></sub> | <img src="output/batch42/tp_dimension_hub_all.png" alt="第三人称：多维度传送门大厅全员" width="480"><br><sub><b>第三人称：多维度传送门大厅全员</b><br><code>tp_dimension_hub_all</code></sub> |

### 🎊 Batch 43 · Grand Modpack Finale: 400 Images（10 张）

400 张纪念终章：全模组合影、庆典宴会、相机视角、全模组基地、机械动力列车、格雷科技工厂、宝库猎人、奇幻村庄与夜间花车游行。

提示词：[`prompt/batch43.json`](prompt/batch43.json)

| | |
| :---: | :---: |
| <img src="output/batch43/tp_400_group_photo_all.png" alt="第三人称：400 张纪念全员合照" width="480"><br><sub><b>第三人称：400 张纪念全员合照</b><br><code>tp_400_group_photo_all</code></sub> | <img src="output/batch43/fpv_400_banquet_cake_all.png" alt="第一人称：400 庆典宴会蛋糕，全员" width="480"><br><sub><b>第一人称：400 庆典宴会蛋糕，全员</b><br><code>fpv_400_banquet_cake_all</code></sub> |
| <img src="output/batch43/sp_400_camera_timer_all.png" alt="第二人称：定时相机视角全员合影" width="480"><br><sub><b>第二人称：定时相机视角全员合影</b><br><code>sp_400_camera_timer_all</code></sub> | <img src="output/batch43/tp_atm_base_teto_neru.png" alt="第三人称：全模组科技实验室，初音、Teto与音留" width="480"><br><sub><b>第三人称：全模组科技实验室，初音、Teto与音留</b><br><code>tp_atm_base_teto_neru</code></sub> |
| <img src="output/batch43/tp_create_train_rin_len.png" alt="第三人称：机械动力蒸汽列车高架桥，初音与镜音双子" width="480"><br><sub><b>第三人称：机械动力蒸汽列车高架桥，初音与镜音双子</b><br><code>tp_create_train_rin_len</code></sub> | <img src="output/batch43/tp_greggtech_steam_trio.png" alt="第三人称：格雷科技蒸汽工厂，初音、Teto与连" width="480"><br><sub><b>第三人称：格雷科技蒸汽工厂，初音、Teto与连</b><br><code>tp_greggtech_steam_trio</code></sub> |
| <img src="output/batch43/tp_vault_hunters_all.png" alt="第三人称：宝库猎人地牢开箱全员" width="480"><br><sub><b>第三人称：宝库猎人地牢开箱全员</b><br><code>tp_vault_hunters_all</code></sub> | <img src="output/batch43/tp_dawncraft_village_neru_len.png" alt="第三人称：奇幻中世纪村庄，初音、音留与连" width="480"><br><sub><b>第三人称：奇幻中世纪村庄，初音、音留与连</b><br><code>tp_dawncraft_village_neru_len</code></sub> |
| <img src="output/batch43/fpv_enigmatica_garden_neru.png" alt="第一人称：魔法科技花园，初音与音留" width="480"><br><sub><b>第一人称：魔法科技花园，初音与音留</b><br><code>fpv_enigmatica_garden_neru</code></sub> | <img src="output/batch43/tp_400_night_parade_all.png" alt="第三人称：400 花车夜间游行全员" width="480"><br><sub><b>第三人称：400 花车夜间游行全员</b><br><code>tp_400_night_parade_all</code></sub> |

## 📜 说明与免责声明

- 图片由 AI 生成，仅用于学习、欣赏与演示；角色与游戏相关权利归各自权利人所有。
- 仓库不包含任何 API key；`private/`、`temp/` 已加入 `.gitignore`，提交前仍建议自查密钥泄露。
- `.gitattributes` 已显式将 `*.md`、`*.json`、`*.py` 标记为可统计语言，`*.png` 标记为二进制，使 GitHub 语言统计能正确纳入 README、提示词与元数据。
