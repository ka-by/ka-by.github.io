/* =========================================================================
 * CANNIKIN STUDIOS — 多游戏数据清单（以后加新游戏只加 1 段数据，零改页面代码！）
 * ========================================================================= */
window.STUDIO_GAMES = [
  {
    id: "yebankailuo",
    featured: true,
    category: "action",
    status: "live",
    version: "v5.1",
    devices: ["pc", "mobile"],
    playUrl: "./yebankailuo/",
    guideUrl: "./yebankailuo/guide/",
    themeColor: "#f5c451",
    coverTheme: "lantern",
    coverImg: "./assets/covers/yebankailuo.jpg?v=20261213a",
    title: {
      zh: "夜班开锣 3D",
      en: "Night Shift Gong 3D"
    },
    subtitle: {
      zh: "旗舰单图 · 悬崖灯笼夜市",
      en: "Flagship Arena · Cliffside Lantern Market"
    },
    genreLabel: {
      zh: "3D 国潮动作 · 立体跑酷",
      en: "3D Action · Vertical Parkour"
    },
    hook: {
      zh: "🔥 越往后玩越上头！第 1 波只是热身——叠满雷鸣铁尺与火莲神技、金尺弹反狂暴二阶段金甲兽、乘齿轮登楼滑翔孔明灯海，杀进「无尽夜班」才是真正爽感巅峰！",
      en: "🔥 It gets WAY more addictive as you go! Wave 1 is just the warm-up — stack Lightning & Fire-Lotus perks, parry the raging Phase-2 Golden Beast, glide over 50 sky lanterns, and unleash chaos in Endless Shift!"
    },
    highlights: {
      zh: [
        "悬崖层叠吊脚阁楼 + 湿润反光青石桥 + 50 盏升空孔明灯海（100% 原创传统文化题材）",
        "双黄铜齿轮升降台 + 4 处凌空弹跳阵 + 屋顶高空御风滑翔 + 5 锚点全城传送",
        "电脑键鼠 + 手机横屏双端独立精修（双指捏合缩放镜头、双击右屏回正、指尖光圈、内置 SVG 图解）",
        "7 大清波强化流派 + 天工铺元宝永久成长 + D→SSS 连击评分 + 机关金甲兽二阶段狂暴弹反"
      ],
      en: [
        "Layered cliffside wooden pavilions, wet reflective flagstones & 50 rising sky lanterns (100% original)",
        "Dual brass gear elevators, 4 launch pads, rooftop wind gliding & 5-waypoint fast travel",
        "Dedicated PC & Mobile landscape controls (pinch zoom, double-tap reset, touch glow & visual SVG guide)",
        "7 Roguelite perks, TianGong Forge permanent upgrades, D→SSS style rank & Boss Phase-2 projectile parry"
      ]
    },
    controls: {
      zh: "电脑：WASD 移动 · 左键/J 铁尺 · 右键/E 铜锣弹反 · 空格二段跳/滑翔 · Shift 闪避 · R/Q/F 绝技 · 右键拖转视角 · C 回正 ｜ 手机：左滑走路 · 右滑转视角 · 双指缩放 · 双击右屏回正 · 右下圆键战斗",
      en: "PC: WASD Move · LMB/J Ruler · RMB/E Gong Parry · Space Jump/Glide · Shift Dash · R/Q/F Ults · RMB Drag Orbit · C Reset | Mobile: Left slide walk · Right swipe orbit · Pinch zoom · Double-tap right reset"
    },
    changelog: [
      { ver: "v5.1", zh: "手机全屏 PWA + 独立全屏按钮 + 横竖屏自适应 Hor+ 视角", en: "Mobile fullscreen PWA, dedicated fullscreen button & portrait/landscape Hor+ FOV" },
      { ver: "v5.0", zh: "旗舰单图重构【悬崖灯笼夜市】（层叠阁楼/湿石板/50 盏孔明灯/体积月光束/双齿轮升降台）+ 独立图文玩法与角色图鉴页上线", en: "Flagship rebuild [Cliffside Lantern Market] (layered pavilions, wet flagstones, 50 sky lanterns, god rays) + dedicated Illustrated Guide page" },
      { ver: "v4.5", zh: "手机双指捏合缩放镜头、暂停菜单镜距三档、双击右屏回正、左屏指尖光圈、右屏防误挥铁尺", en: "Mobile two-finger pinch zoom, pause zoom presets, double-tap right reset, touch glow & anti-misclick" },
      { ver: "v4.3–v4.4", zh: "双端严格隔离布局、高清 SVG 操作图解、自然 360° 走路转身、C 键回正视角与五重防穿模", en: "Dual-platform layout isolation, SVG visual controls guide, natural walk facing, C reset cam & 5-layer anti-clipping" },
      { ver: "v4.0–v4.2", zh: "精雕角色、国潮程序化贴图、BOSS 二阶段狂暴弹幕、手机扇形圆键与真机录屏深度排错", en: "Sculpted characters, procedural Guochao textures, Boss Phase-2 rage, mobile thumb-arc controls & real-device polish" },
      { ver: "v2.1–v3.0", zh: "核心动作原型 → 开放夜市、三大绝技、天工铺永久成长、SSS 评分、立体二段跳与凌空重劈", en: "Core action prototype → open market, 3 ultimates, TianGong Forge, SSS rank, vertical parkour & plunge slam" }
    ]
  },
  {
    id: "dabanshu",
    featured: true,
    category: "action",
    status: "live",
    version: "v5.1",
    devices: ["pc", "mobile"],
    playUrl: "https://ka-by.github.io/dabanshu/play.html",
    guideUrl: "https://ka-by.github.io/dabanshu/guide/",
    themeColor: "#38bdf8",
    coverTheme: "book",
    coverImg: "./assets/covers/dabanshu.jpg?v=20261213a",
    title: {
      zh: "大番薯 · 方块突击 RBMK-1000",
      en: "Dabanshu · Block Strike RBMK-1000"
    },
    subtitle: {
      zh: "10v10 战术对战 · 1打100 宠物抱枪助战",
      en: "10v10 Voxel FPS · 1v100 Armed-Pet Challenge"
    },
    genreLabel: {
      zh: "3D 方块射击 · 双端三语",
      en: "3D Voxel FPS · PC & Mobile"
    },
    hook: {
      zh: "🎯 V5.0 双端三语正式版重磅上线！电脑键鼠与手机触屏都能畅玩——体验 10v10 爆破歼灭、15 级军备竞赛，以及超解压「快乐模式 1 打 100」（身后宠物抱迷你枪自动扫射 + 举霓虹标语牌）！",
      en: "🎯 V5.0 Cross-Platform Edition is LIVE! Play seamlessly on PC or Mobile touch — jump into 10v10 Defuse/Elimination, 15-tier Gun Game, or chaotic 1-vs-100 Mode where your pet wields a mini-gun & neon signboards!"
    },
    highlights: {
      zh: [
        "5 大玩法模式：10v10 歼灭、40 秒拆弹、15 级军备竞赛、快乐模式 1 打 100、逛街地图导览",
        "4 款战斗萌宠（鹦鹉/小猫/小狗/小鸡）：快乐模式自动抱迷你枪助战 + 举搞笑霓虹标语牌，按 V / 双指捏合切背后视角随时欣赏",
        "电脑键鼠 + 手机横屏双端精修：左屏无遮挡隐形跟手光圈摇杆 + 右下 7 颗黄金扇形圆键（按住开火同时拖动压枪）+ 内置双端高清 SVG 图解",
        "菜单与游戏内 100% 打通「简 / 繁 / EN」三语即时切换，含 21 款程序化武器、广播与对讲机互动"
      ],
      en: [
        "5 Game Modes: 10v10 Elimination, 40s Bomb Defuse, 15-Tier Gun Game, 1-vs-100 Challenge & Map Tour",
        "4 Armed Pets (Parrot, Cat, Dog, Chicken) wielding mini-guns & neon signboards in 1v100 — press V or pinch to watch in 3rd-person",
        "Dedicated PC & Mobile Touch UI: invisible follow-thumb cyan glow stick + 7-button thumb-arc (hold & drag Fire to control recoil) + dual-tab SVG guide",
        "Full live Simplified / Traditional / English switching across menus, HUD, buy menu, PA broadcasts & 3D pet signs"
      ]
    },
    controls: {
      zh: "电脑：WASD 移动 · 左键开火 · 右键短按开镜/拖动转视角 · R 换弹 · 1-4/滚轮切枪 · B 买枪 · V 切视角看宠物 · F1 图解 ｜ 手机：左半屏隐形摇杆走路 · 右半屏滑转准星/双击回正/双指捏合看宠物 · 右下扇形圆键开火压枪",
      en: "PC: WASD Move · LMB Fire · RMB Tap Scope / Drag Turn · R Reload · 1-4/Wheel Switch · B Buy · V Pet Cam · F1 Guide | Mobile: Left slide walk · Right swipe aim / double-tap center / pinch pet view · Bottom-right thumb-arc"
    },
    changelog: [
      { ver: "v5.1", zh: "手机全屏 PWA + 独立全屏按钮 + 横竖屏自适应 + 手机自动直达全屏", en: "Mobile fullscreen PWA, fullscreen toggle, portrait/landscape adaptive & mobile auto-redirect" },
      { ver: "v5.0", zh: "电脑 + 手机双端独立操控与高清 SVG 图解上线；打通游戏内「简/繁/英」三语即时切换；新增快乐模式 1 打 100（宠物抱迷你枪助战 + 举标语牌）与逛街导览模式", en: "Cross-platform PC + Mobile touch controls & SVG visual guide; full in-game 3-language live switching; 1v100 Armed-Pet Challenge & Tour Mode" },
      { ver: "v3.0", zh: "升级 10v10 网页版、天台对战、15 级军备竞赛、开场街舞、厂区广播、对讲机互动与结算排行榜", en: "10v10 web release, Rooftop arena, 15-tier Gun Game, intro dance, PA broadcasts, radio banter & rankings" },
      { ver: "v2.0", zh: "「白昼」离线桌面版，5v5 歼灭与拆弹模式、11 分区 RBMK-1000 电站与爆炸破坏层、21 款武器", en: "'Daylight' desktop build, 5v5 Elimination & Defuse, 11-zone RBMK-1000 plant & 21 procedural weapons" },
      { ver: "v1.0", zh: "初代方块风第一人称射击核心手感与反应堆大厅原型", en: "Initial voxel FPS movement, gunplay & reactor hall prototype" }
    ]
  },
  {
    id: "video-channels",
    featured: false,
    category: "media",
    status: "media",
    version: "官方频道",
    devices: ["pc", "mobile"],
    playUrl: "#channels",
    themeColor: "#f7cf68",
    coverTheme: "lantern",
    coverImg: "./assets/covers/video_hub.jpg?v=20261211d",
    title: {
      zh: "Cannikin Gaming · 官方自媒体频道",
      en: "Cannikin Gaming · Official Channels"
    },
    subtitle: {
      zh: "纯属个人热爱 · 希望大家喜欢",
      en: "Made purely out of passion — hope you enjoy!"
    },
    genreLabel: {
      zh: "🎬 官方自媒体 · 三平台同步",
      en: "🎬 Official Media · 3 Platforms"
    },
    hook: {
      zh: "💛 这里做的每一款游戏和视频，都纯属个人喜欢、业余热爱打磨，衷心希望大家玩得开心、看得过瘾！我们还有其他频道同步更新，欢迎一起点个关注支持一下～",
      en: "💛 Every game and video here is crafted purely out of personal passion. Hope you have a great time! We also share updates across YouTube, Douyin & Bilibili — feel free to follow along!"
    },
    highlights: {
      zh: [
        "YouTube（Cannikin Gaming / @aBcDIQ180）：高清实机演示、更新纪录与海外版预告",
        "抖音（Cannikin Gaming）：高燃连击短片、自制开发日常与新游抢先看",
        "哔哩哔哩（aBcDIQ180大番薯）：完整版实机评测、幕后分享与玩家交流互动"
      ],
      en: [
        "YouTube (Cannikin Gaming / @aBcDIQ180): HD gameplay trailers & dev showcases",
        "Douyin (Cannikin Gaming): High-energy combo shorts & daily indie dev clips",
        "Bilibili (aBcDIQ180大番薯): Full gameplay episodes, devlogs & community chat"
      ]
    },
    controls: {
      zh: "点击下方任意平台按钮即可直达对应主页，欢迎顺手关注、留言聊聊想玩的新点子！",
      en: "Tap any platform button below to jump straight to our official channels — thanks for the support!"
    },
    changelog: [
      { ver: "Live", zh: "已上线 YouTube / 抖音 / 哔哩哔哩三大官方频道直达入口", en: "Live direct links to YouTube, Douyin & Bilibili official channels" }
    ]
  }
];
