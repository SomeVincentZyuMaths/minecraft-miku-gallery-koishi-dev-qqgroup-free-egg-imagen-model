# 🌸 Minecraft × 初音未来 · AI 生图画廊

用 AI 图像模型生成的 **Minecraft 风格初音未来（Hatsune Miku）** 主题图集，共 67 张，全部按批次归档，附完整提示词与可复现脚本。

- 生成模型：`gpt-image-2.6-sunburst`（New API 兼容网关 `claudeflare.top`）
- 模型来源：20261224 koishi 开发群（koishi dev QQ group）群友发放的免费鸡蛋生图模型（free egg imagen model）
- 画面风格：方块/体素化的 Minecraft 世界；初音保留标志性的青色双马尾与 `01` 臂章
- 机位覆盖：第一人称（POV + HUD）、第三人称跟随 / 侧拍 / 低角度 / 高空俯视、等距微缩景观
- 群系覆盖：樱花林、平原、末地、下界、深暗之域、雪针叶林、蘑菇岛、珊瑚礁、恶地、竹林、苍白之园、试炼密室、沼泽、花海、冰刺之地、灵魂沙峡谷、繁茂洞穴、红树林沼泽、风袭丘陵、热带草原、白桦林、黑森林、诡异森林、滴水石洞穴等，另有要塞、海底神殿、紫水晶洞、末地城、村庄、林地府邸、树屋、温馨小屋等建筑与场景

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
│   ├── batch6.json         # Structures & Hidden Places（8 张）
│   ├── batch7.json         # Wild Biomes & Encounters（9 张）
│   ├── batch8.json         # Special Moments & Fun（10 张）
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

当前 `output/` 中共 67 张 PNG，`output/manifest.json` 记录每张图的提示词、模型、尺寸与 token 用量。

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

### 🏛️ Batch 6 · Structures & Hidden Places（8 张）

结构与秘境：要塞末地传送门、沙漠神殿、堡垒遗迹、丛林神庙、海底神殿、紫水晶洞、末地城、红树林沼泽。

提示词：[`prompt/batch6.json`](prompt/batch6.json)

| | |
| :---: | :---: |
| <img src="output/tp_stronghold_portal.png" alt="第三人称：要塞末地传送门房间" width="480"><br><sub><b>第三人称：要塞末地传送门房间</b><br><code>tp_stronghold_portal</code></sub> | <img src="output/fpv_desert_temple_trap.png" alt="第一人称：沙漠神殿拆陷阱拿宝箱" width="480"><br><sub><b>第一人称：沙漠神殿拆陷阱拿宝箱</b><br><code>fpv_desert_temple_trap</code></sub> |
| <img src="output/tp_bastion_barter.png" alt="第三人称：堡垒遗迹与猪灵以物易物" width="480"><br><sub><b>第三人称：堡垒遗迹与猪灵以物易物</b><br><code>tp_bastion_barter</code></sub> | <img src="output/tp_jungle_temple.png" alt="第三人称：丛林神庙与藤蔓机关" width="480"><br><sub><b>第三人称：丛林神庙与藤蔓机关</b><br><code>tp_jungle_temple</code></sub> |
| <img src="output/tp_ocean_monument.png" alt="第三人称：海底神殿与守卫者" width="480"><br><sub><b>第三人称：海底神殿与守卫者</b><br><code>tp_ocean_monument</code></sub> | <img src="output/tp_amethyst_geode.png" alt="第三人称：紫水晶洞内部探索" width="480"><br><sub><b>第三人称：紫水晶洞内部探索</b><br><code>tp_amethyst_geode</code></sub> |
| <img src="output/tp_end_city.png" alt="第三人称：末地城与潜影贝" width="480"><br><sub><b>第三人称：末地城与潜影贝</b><br><code>tp_end_city</code></sub> | <img src="output/tp_mangrove_frogs.png" alt="第三人称：红树林沼泽与青蛙" width="480"><br><sub><b>第三人称：红树林沼泽与青蛙</b><br><code>tp_mangrove_frogs</code></sub> |

### 🌄 Batch 7 · Wild Biomes & Encounters（9 张）

野外巡礼与遭遇：苦力怕对峙、星空露营、风袭丘陵、烈焰人战斗、酿造、观星、发光鱿鱼湖、海龟孵化、沉船寻宝。

提示词：[`prompt/batch7.json`](prompt/batch7.json)

| | |
| :---: | :---: |
| <img src="output/tp_creeper_standoff.png" alt="第三人称：与高压苦力怕对峙" width="480"><br><sub><b>第三人称：与高压苦力怕对峙</b><br><code>tp_creeper_standoff</code></sub> | <img src="output/tp_campfire_stars.png" alt="第三人称：星空下森林露营烤面包" width="480"><br><sub><b>第三人称：星空下森林露营烤面包</b><br><code>tp_campfire_stars</code></sub> |
| <img src="output/tp_windswept_horse.png" alt="第三人称：风袭丘陵骑马，山羊作伴" width="480"><br><sub><b>第三人称：风袭丘陵骑马，山羊作伴</b><br><code>tp_windswept_horse</code></sub> | <img src="output/tp_blaze_fortress.png" alt="第三人称：下界要塞迎战烈焰人" width="480"><br><sub><b>第三人称：下界要塞迎战烈焰人</b><br><code>tp_blaze_fortress</code></sub> |
| <img src="output/fpv_brewing_stand.png" alt="第一人称：炼药锅与酿造台旁递药水" width="480"><br><sub><b>第一人称：炼药锅与酿造台旁递药水</b><br><code>fpv_brewing_stand</code></sub> | <img src="output/fpv_spyglass_stars.png" alt="第一人称：山顶用望远镜看流星" width="480"><br><sub><b>第一人称：山顶用望远镜看流星</b><br><code>fpv_spyglass_stars</code></sub> |
| <img src="output/tp_glow_squid_lake.png" alt="第三人称：地下湖划船看发光鱿鱼" width="480"><br><sub><b>第三人称：地下湖划船看发光鱿鱼</b><br><code>tp_glow_squid_lake</code></sub> | <img src="output/tp_turtle_hatching.png" alt="第三人称：月夜海滩小海龟破壳" width="480"><br><sub><b>第三人称：月夜海滩小海龟破壳</b><br><code>tp_turtle_hatching</code></sub> |
| <img src="output/tp_shipwreck_map.png" alt="第三人称：沉船海滩看藏宝图" width="480"><br><sub><b>第三人称：沉船海滩看藏宝图</b><br><code>tp_shipwreck_map</code></sub> |  |

### ✨ Batch 8 · Special Moments & Fun（10 张）

特别时刻：幼年生物、冰钓、细雪乌龙、信标金字塔、废弃矿井、诡异森林、热带草原、滴水石洞穴、白桦野餐、黑森林。

提示词：[`prompt/batch8.json`](prompt/batch8.json)

| | |
| :---: | :---: |
| <img src="output/tp_baby_mobs_playground.png" alt="第三人称：花海被幼年小动物包围" width="480"><br><sub><b>第三人称：花海被幼年小动物包围</b><br><code>tp_baby_mobs_playground</code></sub> | <img src="output/fpv_ice_fishing.png" alt="第一人称：冰封海面凿洞钓鱼" width="480"><br><sub><b>第一人称：冰封海面凿洞钓鱼</b><br><code>fpv_ice_fishing</code></sub> |
| <img src="output/tp_powder_snow_mishap.png" alt="第三人称：陷进细雪，山羊看戏" width="480"><br><sub><b>第三人称：陷进细雪，山羊看戏</b><br><code>tp_powder_snow_mishap</code></sub> | <img src="output/tp_beacon_pyramid.png" alt="第三人称：金字塔顶的信标光柱" width="480"><br><sub><b>第三人称：金字塔顶的信标光柱</b><br><code>tp_beacon_pyramid</code></sub> |
| <img src="output/tp_abandoned_mineshaft.png" alt="第三人称：废弃矿井劈蜘蛛网" width="480"><br><sub><b>第三人称：废弃矿井劈蜘蛛网</b><br><code>tp_abandoned_mineshaft</code></sub> | <img src="output/tp_warped_forest_ender.png" alt="第三人称：诡异森林戴南瓜送方块" width="480"><br><sub><b>第三人称：诡异森林戴南瓜送方块</b><br><code>tp_warped_forest_ender</code></sub> |
| <img src="output/tp_savanna_sunset.png" alt="第三人称：金合欢树上看热带草原日落" width="480"><br><sub><b>第三人称：金合欢树上看热带草原日落</b><br><code>tp_savanna_sunset</code></sub> | <img src="output/tp_dripstone_cavern.png" alt="第三人称：滴水石洞穴天然石桥" width="480"><br><sub><b>第三人称：滴水石洞穴天然石桥</b><br><code>tp_dripstone_cavern</code></sub> |
| <img src="output/tp_birch_forest_picnic.png" alt="第三人称：白桦林草地野餐" width="480"><br><sub><b>第三人称：白桦林草地野餐</b><br><code>tp_birch_forest_picnic</code></sub> | <img src="output/tp_dark_forest_mushrooms.png" alt="第三人称：黑森林巨型蘑菇与光柱" width="480"><br><sub><b>第三人称：黑森林巨型蘑菇与光柱</b><br><code>tp_dark_forest_mushrooms</code></sub> |

## 📜 说明与免责声明

- 图片由 AI 生成，仅用于学习、欣赏与演示；角色与游戏相关权利归各自权利人所有。
- 仓库不包含任何 API key；`private/`、`temp/` 已加入 `.gitignore`，提交前仍建议自查密钥泄露。
- `.gitattributes` 已显式将 `*.md`、`*.json`、`*.py` 标记为可统计语言，`*.png` 标记为二进制，使 GitHub 语言统计能正确纳入 README、提示词与元数据。
