# 🌸 Minecraft × 初音未来 · AI 生图画廊

用 AI 图像模型生成的 **Minecraft 风格初音未来（Hatsune Miku）** 主题图集，共 200 张，全部按批次归档，附完整提示词与可复现脚本。

- 在线画廊（GitHub Pages）：<https://somevincentzyumaths.github.io/minecraft-miku-gallery-koishi-dev-qqgroup-free-egg-imagen-model/>
- 生成模型：`gpt-image-2.6-sunburst`（New API 兼容网关 `claudeflare.top`）
- 模型来源：20261224 koishi 开发群（koishi dev QQ group）群友发放的免费鸡蛋生图模型（free egg imagen model）
- 画面风格：方块/体素化的 Minecraft 世界；初音保留标志性的青色双马尾与 `01` 臂章
- 机位覆盖：第一人称（POV + HUD）、第二人称（以生物 / 同伴 / 顾客等视角看向初音）、第三人称跟随 / 侧拍 / 低角度 / 高空俯视、等距微缩景观
- 群系覆盖：樱花林、平原、末地、下界、深暗之域、雪针叶林、蘑菇岛、珊瑚礁、恶地、竹林、苍白之园、试炼密室、沼泽、花海、冰刺之地、灵魂沙峡谷、繁茂洞穴、红树林沼泽、风袭丘陵、热带草原、白桦林、黑森林、诡异森林、滴水石洞穴、玄武岩三角洲、绯红森林、紫颂森林、向日葵平原、草甸、原始松木针叶林等，另有要塞、海底神殿、紫水晶洞、末地城、村庄、林地府邸、树屋、温馨小屋、霓虹都市、夜市、街机厅、地铁、面包房、图书馆、玻璃花房、雪地温泉、猫咖、花店、许愿树等建筑与场景
- 歌姬角色：初音未来（每张主角），以及重音 Teto、亚北音留、镜音铃、镜音连客串出场（Batch 14–23）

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
├── scripts/
│   └── gen_minecraft_miku.py   # 正式出图脚本，读取 prompt/*.json
├── output/                 # 生成结果：batch01..batch23 子目录（PNG）+ manifest.json 元数据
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

当前 `output/` 中共 200 张 PNG，`output/manifest.json` 记录每张图的提示词、模型、尺寸与 token 用量。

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

## 📜 说明与免责声明

- 图片由 AI 生成，仅用于学习、欣赏与演示；角色与游戏相关权利归各自权利人所有。
- 仓库不包含任何 API key；`private/`、`temp/` 已加入 `.gitignore`，提交前仍建议自查密钥泄露。
- `.gitattributes` 已显式将 `*.md`、`*.json`、`*.py` 标记为可统计语言，`*.png` 标记为二进制，使 GitHub 语言统计能正确纳入 README、提示词与元数据。
