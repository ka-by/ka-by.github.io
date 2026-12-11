/* =========================================================================
 * CANNIKIN STUDIOS — 多游戏数据清单（以后加新游戏只加 1 段数据，零改页面代码！）
 * ========================================================================= */
window.STUDIO_GAMES = [
  {
    id: "yebankailuo",
    featured: true,
    category: "action",
    status: "live",
    version: "v5.0",
    devices: ["pc", "mobile"],
    playUrl: "./yebankailuo/",
    themeColor: "#f5c451",
    coverTheme: "lantern",
    coverImg: "./assets/covers/yebankailuo.jpg?v=20261211d",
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
      { ver: "v5.0", zh: "旗舰单图重构【悬崖灯笼夜市】（层叠阁楼/湿石板/50 盏孔明灯/体积月光束/双齿轮升降台）+ WebGL 轻量 3 点光优化 + 全浏览器通用降级自检", en: "Flagship rebuild [Cliffside Lantern Market] (layered pavilions, wet flagstones, 50 sky lanterns, god rays) + WebGL optimization & universal browser fallback" },
      { ver: "v4.5", zh: "手机双指捏合缩放镜头、暂停菜单镜距三档、双击右屏回正、左屏指尖光圈、右屏防误挥铁尺", en: "Mobile two-finger pinch zoom, pause zoom presets, double-tap right reset, touch glow & anti-misclick" },
      { ver: "v4.3–v4.4", zh: "双端严格隔离布局、高清 SVG 操作图解、自然 360° 走路转身、C 键回正视角与五重防穿模", en: "Dual-platform layout isolation, SVG visual controls guide, natural walk facing, C reset cam & 5-layer anti-clipping" },
      { ver: "v4.0–v4.2", zh: "精雕角色、国潮程序化贴图、BOSS 二阶段狂暴弹幕、手机扇形圆键与真机录屏深度排错", en: "Sculpted characters, procedural Guochao textures, Boss Phase-2 rage, mobile thumb-arc controls & real-device polish" },
      { ver: "v2.1–v3.0", zh: "核心动作原型 → 开放夜市、三大绝技、天工铺永久成长、SSS 评分、立体二段跳与凌空重劈", en: "Core action prototype → open market, 3 ultimates, TianGong Forge, SSS rank, vertical parkour & plunge slam" }
    ]
  },
  {
    id: "dabanshu",
    featured: true,
    category: "puzzle",
    status: "live",
    version: "v1.0",
    devices: ["pc"],
    playUrl: "https://ka-by.github.io/dabanshu/",
    themeColor: "#38bdf8",
    coverTheme: "book",
    coverImg: "./assets/covers/dabanshu.jpg?v=20261211b",
    title: {
      zh: "大番薯 · Dabanshu",
      en: "Dabanshu"
    },
    subtitle: {
      zh: "创意轻策略网页游戏 · 电脑版",
      en: "Creative Web Game · Desktop Edition"
    },
    genreLabel: {
      zh: "益智休闲 · 网页直玩",
      en: "Casual · Web Direct Play"
    },
    hook: {
      zh: "工作室早期原创网页作品，打开浏览器即刻上手！当前已支持电脑端完整体验，手机触屏适配版已列入后续升级计划。",
      en: "Original studio web release — instant browser play! Full desktop experience live now, with mobile touch adaptation planned next."
    },
    highlights: {
      zh: [
        "纯网页免安装，打开即玩",
        "工作室早期原创作品，持续维护中",
        "后续计划升级电脑 + 手机双端自适应触控版"
      ],
      en: [
        "Zero-install instant browser play",
        "Original studio release under active curation",
        "Mobile touch adaptation scheduled in upcoming updates"
      ]
    },
    controls: {
      zh: "当前推荐在电脑浏览器中使用键盘与鼠标游玩（手机触屏版筹备中）。",
      en: "Best played on desktop browser with keyboard & mouse (mobile version coming soon)."
    },
    changelog: [
      { ver: "v1.0", zh: "电脑网页版正式上线 GitHub Pages，接入工作室官网统一入口", en: "Desktop web version live on GitHub Pages & integrated into Studio Portal" }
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
