/* ==========================================================================
   SHANG — Bilingual Hollow Knight: Silksong Homepage Engine
   - Full ZH / EN i18n + Silent Secret Pharloom Bug-Tongue Easter Egg
   - 5 Official Silksong Menu Themes + Theme-Matched Lightweight Particles
   - Official Hornet Needolin/Taunt GIF + Sitting GIF + Animated/Breathing NPCs
   - Authentic Hunter's March Claw-Trap Bench (Disguised Wall -> Lever -> Safe Bench)
   - Zero System Toast / Zero Easter-Egg Text Spoilers (Iconic Cries Only)
   - Custom Project Categories (projects-meta.json) + Gallery Time/Device Filters
   ========================================================================== */

(() => {
  "use strict";

  const GITHUB_USER = "Game-5040";
  const GH_CACHE_KEY = "shang_gh_silksong_v4";
  const GH_CACHE_TTL = 5 * 60 * 1000;
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==================== I18N DICTIONARIES (ZH / EN / SECRET BUG-TONGUE) ==================== */
  const I18N = {
    zh: {
      pageTitle: "Shang's Corner",
      "nav.home": "长椅",
      "nav.projects": "图鉴",
      "nav.gallery": "忆廊",
      "nav.contact": "回声",
      "home.bio": "中国科学技术大学在读 · 业余开发者。平时主要折腾黑苹果与系统底层小工具，喜欢拍胶片，目前正在学习具身智能。",
      "home.menuProjects": "项目图鉴",
      "home.menuGallery": "摄影艺廊",
      "home.menuContact": "联系方式",
      "home.reposUnit": "仓库",
      "home.galleryLabel": "忆廊",
      "home.framesUnit": "帧",
      "home.ringLabel": "圆环",
      "home.wallHintBtn": "提示",
      "home.benchSwitchBtn": "换椅",
      "projects.title": "开源项目图鉴",
      "projects.lead": "实时同步 GitHub @Game-5040 公开仓库，按项目方向归档整理。",
      "projects.searchPlaceholder": "检索项目...",
      "projects.sortUpdated": "按最近更新",
      "projects.sortStars": "按 Star 数量",
      "projects.sortName": "按名称排序",
      "projects.syncBtn": "同步",
      "projects.filterAll": "全部",
      "projects.countUnit": "项",
      "projects.empty": "该分类下暂无匹配项目。",
      "projects.badgeFork": "Fork",
      "projects.badgeOrig": "原创",
      "projects.metricLang": "语言",
      "projects.metricUpdated": "更新",
      "projects.copyClone": "复制 Clone",
      "projects.openGh": "前往 GitHub ↗",
      "projects.releases": "Releases",
      "gallery.timeLabel": "时间",
      "gallery.deviceLabel": "设备",
      "gallery.all": "全部",
      "contact.title": "钟道驿站 · 关于与联系",
      "contact.role": "中国科学技术大学在读 · 业余开发者",
      "contact.bio": "主要折腾黑苹果与系统底层工具，把能复用的驱动和脚本开源在 GitHub；业余喜欢用胶片机拍照，目前正在学习具身智能。",
      "contact.tagPhoto": "胶片摄影",
      "contact.tagLearning": "正在学习具身智能",
      "contact.mail163": "163 邮箱",
      "contact.gmail": "Gmail 邮箱",
      "common.copy": "复制",
      "common.send": "发信",
      "footer.credit": "视觉素材致敬 Hollow Knight: Silksong © Team Cherry",
    },
    en: {
      pageTitle: "Shang's Corner",
      "nav.home": "Bench",
      "nav.projects": "Journal",
      "nav.gallery": "Gallery",
      "nav.contact": "Echoes",
      "home.bio": "USTC student & amateur developer. Mostly tinkering with Hackintosh drivers and low-level tools, shooting 35mm film, and currently learning Embodied AI.",
      "home.menuProjects": "Project Journal",
      "home.menuGallery": "Photo Gallery",
      "home.menuContact": "Contact",
      "home.reposUnit": "repos",
      "home.galleryLabel": "Gallery",
      "home.framesUnit": "frames",
      "home.ringLabel": "Ring",
      "home.wallHintBtn": "Hint",
      "home.benchSwitchBtn": "Bench",
      "projects.title": "Hunter's Project Journal",
      "projects.lead": "Live-synced public repositories from @Game-5040, organized by project domain.",
      "projects.searchPlaceholder": "Search repos...",
      "projects.sortUpdated": "Recently Pushed",
      "projects.sortStars": "Most Stars",
      "projects.sortName": "Name A–Z",
      "projects.syncBtn": "Sync",
      "projects.filterAll": "All",
      "projects.countUnit": "entries",
      "projects.empty": "No repositories in this category yet.",
      "projects.badgeFork": "Fork",
      "projects.badgeOrig": "Source",
      "projects.metricLang": "Lang",
      "projects.metricUpdated": "Pushed",
      "projects.copyClone": "Copy Clone",
      "projects.openGh": "Open on GitHub ↗",
      "projects.releases": "Releases",
      "gallery.timeLabel": "Date",
      "gallery.deviceLabel": "Device",
      "gallery.all": "All",
      "contact.title": "Bell-Way Station · Contact",
      "contact.role": "USTC Student · Amateur Developer",
      "contact.bio": "I spend my spare time building Hackintosh kexts and macOS system utilities, shooting 35mm film photography, and learning Embodied AI.",
      "contact.tagPhoto": "35mm Film",
      "contact.tagLearning": "Learning Embodied AI",
      "contact.mail163": "163 Mail",
      "contact.gmail": "Gmail",
      "common.copy": "Copy",
      "common.send": "Email",
      "footer.credit": "Visual homage to Hollow Knight: Silksong © Team Cherry",
    },
    bug: {
      pageTitle: "SHAW! · GARAMA!",
      "nav.home": "SHAW!",
      "nav.projects": "POSHANKA",
      "nav.gallery": "FA RI DO LA",
      "nav.contact": "GARAMA",
      "home.bio": "SHAW! GARAMA! FA RI DO LA SI MA NET! POSHANKA! HEGALE! ADINO!",
      "home.menuProjects": "POSHANKA · @Game-5040",
      "home.menuGallery": "FA RI DO LA · 35mm",
      "home.menuContact": "GARAMA · WAYPOST",
      "home.reposUnit": "SHAW",
      "home.galleryLabel": "SILK",
      "home.framesUnit": "THREADS",
      "home.ringLabel": "POSHANKA",
      "home.wallHintBtn": "SHAW?",
      "home.benchSwitchBtn": "BENCH!",
      "projects.title": "POSHANKA JOURNAL",
      "projects.lead": "SHAW! @Game-5040 · GARAMA · HEGALE!",
      "projects.searchPlaceholder": "SHAW...",
      "projects.sortUpdated": "SHAW",
      "projects.sortStars": "STARS",
      "projects.sortName": "A–Z",
      "projects.syncBtn": "SHAW",
      "projects.filterAll": "ALL",
      "projects.countUnit": "SHAW",
      "projects.empty": "BAPANADA...",
      "projects.badgeFork": "FORK",
      "projects.badgeOrig": "SHAW",
      "projects.metricLang": "TONGUE",
      "projects.metricUpdated": "SILK",
      "projects.copyClone": "GIT SHAW",
      "projects.openGh": "GITHUB ↗",
      "projects.releases": "BELLS",
      "gallery.timeLabel": "SHAW",
      "gallery.deviceLabel": "LENS",
      "gallery.all": "ALL",
      "contact.title": "FA RI DO LA SI MA NET",
      "contact.role": "USTC · SHAW",
      "contact.bio": "FA RI DO LA SI MA NET! DO NI PA NA VO RI NET! PI NA SO MI MA NI SET! DA NA FUN SU LA U BEN!",
      "contact.tagPhoto": "35mm SHAW",
      "contact.tagLearning": "EMBODIED SHAW",
      "contact.mail163": "163 BELL",
      "contact.gmail": "GMAIL BELL",
      "common.copy": "SHAW",
      "common.send": "RING",
      "footer.credit": "SHAW! Hollow Knight: Silksong © Team Cherry",
    },
  };

  /* ==================== DEFAULT PROJECT META (OVERRIDDEN BY assets/data/projects-meta.json) ==================== */
  let projectMeta = {
    defaultCategory: "hackintosh",
    categories: [
      { id: "hackintosh", zh: "黑苹果", en: "Hackintosh" },
      { id: "robotic-arm", zh: "机械臂", en: "Robotic Arm" },
      { id: "other", zh: "其他", en: "Other" },
    ],
    repos: {
      "hackintosh-hp-8f06-macos26": { category: "hackintosh", themeId: "hornet", zh: "HP OMEN 16 (Ryzen 9 9955HX + RTX 5070) 黑苹果 macOS 26 完整配置与记录。", en: "Full macOS 26 Tahoe Hackintosh archive for HP OMEN 16 (Ryzen 9 9955HX + RTX 5070)." },
      "nvmtl-perfpack-macos": { category: "hackintosh", themeId: "forge", zh: "macOS 26 下 NullMoth NVMTL 驱动性能优化包，帧率提升且无残影。", en: "Zero-ghosting NullMoth v3.4.1 NVMTLDriver performance pack boosting macOS 26 frame pacing." },
      "s0ix-sleep-macos": { category: "hackintosh", themeId: "bellbeast", zh: "AMD Ryzen + NVIDIA Blackwell 黑苹果 S0ix 深度休眠驱动与工具栈。", en: "S0ix / Deep Idle sleep stack for Modern-Standby-only AMD Ryzen + NVIDIA Blackwell Hackintosh." },
      "acp6x-pdm-macos": { category: "hackintosh", themeId: "sherma", zh: "AMD ACP6x/6.3 笔记本内置 PDM 麦克风 macOS 驱动（kext + HAL 插件）。", en: "AMD ACP6x/6.3 internal PDM digital microphone kext and CoreAudio HAL plugin for macOS." },
      "voodooi2chid-amd-gpiopoll": { category: "hackintosh", themeId: "shakra", zh: "VoodooI2CHID 的 AMD GPIO 轮询补丁，实现 146Hz 流畅触控板。", en: "AMD FCH GPIO pin-level gated polling patch for VoodooI2CHID achieving 146 Hz with zero drops." },
      "sidecar-fit-macos": { category: "hackintosh", themeId: "pavo", zh: "修复黑苹果随航（Sidecar）黑边与缩放模糊的轻量后台守护工具。", en: "Faceless AppKit daemon fixing Sidecar letterboxing and 1x1-bounds blur on macOS 26 Hackintosh." },
      "continuity-camera-caps": { category: "hackintosh", themeId: "fleamaster", zh: "在黑苹果上启用连续互通相机（Continuity Camera）的用户态能力补丁。", en: "Userspace capability shim enabling Continuity Camera on macOS 26 Hackintosh without T2/Apple silicon." },
      "gputemp-macos": { category: "hackintosh", themeId: "lace", zh: "读取 NVIDIA RTX 50 系列笔记本 GPU 温度并接入 SMC 的 macOS 驱动。", en: "Reads NVIDIA Blackwell RTX 50 laptop GPU temperature via MMIO and exposes VirtualSMC keys." },
      "s5usbkill-macos": { category: "hackintosh", themeId: "caretaker", zh: "修复黑苹果插着 USB 设备关机后自动重启问题的 kext 补丁。", en: "Kext preventing Hackintosh laptops from rebooting after shutdown when USB devices are attached." },
      "nvidia-macos-driver": { category: "hackintosh", themeId: "grindle", zh: "NVIDIA GeForce 显卡在 macOS 上的 Metal 驱动仓库（Fork）。", en: "Fork of the Metal driver project for NVIDIA GeForce GPUs on macOS." },
      "Game-5040.github.io": { category: "other", themeId: "garmond", zh: "我的个人主页仓库：空洞骑士（丝之歌）主题 + GitHub 实时图鉴与胶片画廊。", en: "My personal homepage: Hollow Knight: Silksong themed site with live GitHub journal and film gallery." },
    },
  };

  // Unique Official Silksong NPCs (animated GIFs where official GIF exists; breathing motion for static PNGs)
  const PROJECT_THEMES_POOL = [
    {
      id: "hornet",
      npc: "assets/silksong/hornet-idle.png",
      isGif: false,
      bg: "assets/silksong/bg-silksong.jpg",
      crest: "assets/silksong/crest-hunter.png",
      region: { zh: "纺络 · 大黄蜂", en: "Pharloom · Hornet" },
      cry: { zh: "SHAW!", en: "SHAW!" },
    },
    {
      id: "sherma",
      npc: "assets/silksong/sherma.png",
      isGif: false,
      bg: "assets/silksong/area-bellhart.jpg",
      crest: "assets/silksong/weaver-rune.png",
      region: { zh: "钟心镇 · 谢尔玛", en: "Bellhart · Sherma" },
      cry: { zh: "法里杜拉西玛内特～ ♪", en: "Fa ri do la si ma net~ ♪" },
    },
    {
      id: "bellbeast",
      npc: "assets/silksong/bell-beast.png",
      isGif: false,
      bg: "assets/silksong/bg-cradle.jpg",
      crest: "assets/silksong/crest-reaper.png",
      region: { zh: "摇篮圣所 · 钟道兽", en: "The Cradle · Bell Beast" },
      cry: null,
    },
    {
      id: "forge",
      npc: "assets/silksong/forge-daughter.png",
      isGif: false,
      bg: "assets/silksong/area-deep-docks.jpg",
      crest: "assets/silksong/crest-architect.png",
      region: { zh: "深坞 · 锻造之女", en: "Deep Docks · Forge Daughter" },
      cry: null,
    },
    {
      id: "shakra",
      npc: "assets/silksong/shakra.png",
      isGif: false,
      bg: "assets/silksong/area-hunters-march.jpg",
      crest: "assets/silksong/crest-hunter.png",
      region: { zh: "猎手小径 · 沙克拉", en: "Hunter's March · Shakra" },
      cry: { zh: "POSHANKA!!", en: "POSHANKA!!" },
    },
    {
      id: "lace",
      npc: "assets/silksong/lace-idle.gif",
      isGif: true,
      bg: "assets/silksong/bg-citadel-menu.jpg",
      crest: "assets/silksong/crest-reaper.png",
      region: { zh: "圣歌城堡 · 蕾丝", en: "Citadel of Song · Lace" },
      cry: { zh: "Ho-ho~", en: "Ho-ho~" },
    },
    {
      id: "pavo",
      npc: "assets/silksong/pavo.png",
      isGif: false,
      bg: "assets/silksong/area-greymoor.jpg",
      crest: "assets/silksong/weaver-rune.png",
      region: { zh: "灰沼 · 帕沃", en: "Greymoor · Pavo" },
      cry: null,
    },
    {
      id: "fleamaster",
      npc: "assets/silksong/fleamaster.png",
      isGif: false,
      bg: "assets/silksong/bg-surface.jpg",
      crest: "assets/silksong/crest-architect.png",
      region: { zh: "地表 · 跳蚤领队莫什卡", en: "The Surface · Fleamaster" },
      cry: null,
    },
    {
      id: "caretaker",
      npc: "assets/silksong/caretaker.png",
      isGif: false,
      bg: "assets/silksong/bg-abyss.jpg",
      crest: "assets/silksong/crest-reaper.png",
      region: { zh: "深渊 · 看守者", en: "The Abyss · Caretaker" },
      cry: null,
    },
    {
      id: "garmond",
      npc: "assets/silksong/garmond-zaza.gif",
      isGif: true,
      bg: "assets/silksong/area-bellhart.jpg",
      crest: "assets/silksong/crest-hunter.png",
      region: { zh: "钟心镇 · 加蒙德与扎扎", en: "Bellhart · Garmond & Zaza" },
      cry: { zh: "Zaza!", en: "Zaza!" },
    },
    {
      id: "grindle",
      npc: "assets/silksong/grindle.png",
      isGif: false,
      bg: "assets/silksong/area-deep-docks.jpg",
      crest: "assets/silksong/crest-architect.png",
      region: { zh: "深坞 · 格林德尔", en: "Deep Docks · Grindle" },
      cry: { zh: "Heh-heh!", en: "Heh-heh!" },
    },
  ];

  function getProjectTheme(repoName, fallbackIdx) {
    const custom = projectMeta.repos?.[repoName];
    if (custom?.themeId) {
      const found = PROJECT_THEMES_POOL.find((x) => x.id === custom.themeId);
      if (found) return found;
    }
    let hash = fallbackIdx || 0;
    for (let i = 0; i < repoName.length; i++) hash = (hash * 31 + repoName.charCodeAt(i)) >>> 0;
    return PROJECT_THEMES_POOL[hash % PROJECT_THEMES_POOL.length];
  }

  function getRepoCategory(repoName) {
    const custom = projectMeta.repos?.[repoName];
    if (custom?.category) return custom.category;
    return projectMeta.defaultCategory || "hackintosh";
  }

  function getCategoryLabel(catId) {
    const cat = (projectMeta.categories || []).find((c) => c.id === catId);
    if (!cat) return catId;
    return pickBi(cat);
  }

  const FALLBACK_REPOS = [
    { name: "Game-5040.github.io", html_url: "https://github.com/Game-5040/Game-5040.github.io", description: "Shang personal homepage", language: "JavaScript", stargazers_count: 0, forks_count: 0, fork: false, pushed_at: "2026-12-31T05:00:00Z", topics: ["homepage", "silksong"], clone_url: "https://github.com/Game-5040/Game-5040.github.io.git" },
    { name: "hackintosh-hp-8f06-macos26", html_url: "https://github.com/Game-5040/hackintosh-hp-8f06-macos26", description: "Hackintosh on HP OMEN 16 (Ryzen 9 9955HX + RTX 5070): macOS 26.7.1 Tahoe", language: "Shell", stargazers_count: 3, forks_count: 0, fork: false, pushed_at: "2026-12-25T08:53:17Z", topics: ["hackintosh", "macos26", "tahoe"], clone_url: "https://github.com/Game-5040/hackintosh-hp-8f06-macos26.git" },
    { name: "nvmtl-perfpack-macos", html_url: "https://github.com/Game-5040/nvmtl-perfpack-macos", description: "Zero-ghosting NullMoth v3.4.1 NVMTLDriver PerfPack", language: "Shell", stargazers_count: 0, forks_count: 0, fork: false, pushed_at: "2026-12-25T08:53:14Z", topics: ["metal", "nvidia", "macos"], clone_url: "https://github.com/Game-5040/nvmtl-perfpack-macos.git" },
    { name: "s0ix-sleep-macos", html_url: "https://github.com/Game-5040/s0ix-sleep-macos", description: "macOS 26 S0ix / Deep Idle sleep stack for AMD Ryzen + NVIDIA Blackwell", language: "C++", stargazers_count: 0, forks_count: 0, fork: false, pushed_at: "2026-12-24T09:34:55Z", topics: ["s0ix", "acpi", "kext"], clone_url: "https://github.com/Game-5040/s0ix-sleep-macos.git" },
    { name: "acp6x-pdm-macos", html_url: "https://github.com/Game-5040/acp6x-pdm-macos", description: "AMD ACP6x/ACP6.3 PDM digital microphone driver for macOS", language: "C", stargazers_count: 1, forks_count: 0, fork: false, pushed_at: "2026-12-24T09:22:31Z", topics: ["acp6x", "coreaudio", "kext"], clone_url: "https://github.com/Game-5040/acp6x-pdm-macos.git" },
    { name: "voodooi2chid-amd-gpiopoll", html_url: "https://github.com/Game-5040/voodooi2chid-amd-gpiopoll", description: "VoodooI2CHID AMD FCH GPIO polling: 146 Hz / 0% drops", language: "C++", stargazers_count: 0, forks_count: 0, fork: false, pushed_at: "2026-12-14T15:24:10Z", topics: ["touchpad", "i2c", "kext"], clone_url: "https://github.com/Game-5040/voodooi2chid-amd-gpiopoll.git" },
    { name: "continuity-camera-caps", html_url: "https://github.com/Game-5040/continuity-camera-caps", description: "Enable Continuity Camera on macOS 26 Hackintosh", language: "Shell", stargazers_count: 0, forks_count: 0, fork: false, pushed_at: "2026-12-14T12:03:20Z", topics: ["continuity-camera", "macos"], clone_url: "https://github.com/Game-5040/continuity-camera-caps.git" },
    { name: "sidecar-fit-macos", html_url: "https://github.com/Game-5040/sidecar-fit-macos", description: "Faceless AppKit daemon fixing Sidecar letterboxing & blur", language: "Swift", stargazers_count: 0, forks_count: 0, fork: false, pushed_at: "2026-12-14T12:03:18Z", topics: ["sidecar", "swift", "macos"], clone_url: "https://github.com/Game-5040/sidecar-fit-macos.git" },
    { name: "s5usbkill-macos", html_url: "https://github.com/Game-5040/s5usbkill-macos", description: "Stops Hackintosh laptops from powering back on after shutdown", language: "Shell", stargazers_count: 0, forks_count: 0, fork: false, pushed_at: "2026-12-05T03:59:13Z", topics: ["kext", "xhci", "shutdown"], clone_url: "https://github.com/Game-5040/s5usbkill-macos.git" },
    { name: "gputemp-macos", html_url: "https://github.com/Game-5040/gputemp-macos", description: "Read NVIDIA Blackwell laptop GPU temperature on macOS", language: "C++", stargazers_count: 0, forks_count: 0, fork: false, pushed_at: "2026-12-05T03:57:09Z", topics: ["blackwell", "gpu", "smc"], clone_url: "https://github.com/Game-5040/gputemp-macos.git" },
    { name: "nvidia-macos-driver", html_url: "https://github.com/Game-5040/nvidia-macos-driver", description: "Metal driver for NVIDIA GeForce cards on macOS Sequoia", language: "C++", stargazers_count: 0, forks_count: 0, fork: true, pushed_at: "2026-10-23T11:01:10Z", topics: ["nvidia", "metal"], clone_url: "https://github.com/Game-5040/nvidia-macos-driver.git" },
  ];

  const FALLBACK_GALLERY = Array.from({ length: 12 }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return { id: `photo-${n}`, frame: n, src: `assets/gallery/photo-${n}.jpg`, thumb: `assets/gallery/thumbs/photo-${n}.jpg`, date: "2025", device: "Minolta X-700" };
  });

  const SCENES = [
    { id: "silksong", label: { zh: "丝之歌", en: "Silksong", bug: "SHAW" }, colors: ["#f4ede2", "#e3535f", "#f0b8b0"], driftY: -0.58, silkWisps: true },
    { id: "citadel",  label: { zh: "圣歌城堡", en: "Citadel", bug: "BELL" }, colors: ["#f7e5bc", "#d8ae62", "#fff5de"], driftY: -0.32, silkWisps: false },
    { id: "cradle",   label: { zh: "摇篮圣所", en: "Cradle", bug: "SILK" }, colors: ["#eef2ff", "#b8c4f2", "#ffffff"], driftY: -0.4,  silkWisps: true },
    { id: "abyss",    label: { zh: "深渊", en: "Abyss", bug: "VOID" }, colors: ["#b6b3c2", "#757182", "#e4e2ec"], driftY: -0.26, silkWisps: false },
    { id: "surface",  label: { zh: "地表", en: "Surface", bug: "SKY" }, colors: ["#d9ecf8", "#8ec0de", "#f4f9fc"], driftY: 0.24,  silkWisps: false },
  ];

  /* ==================== GLOBAL STATE ==================== */
  let currentLang = "zh";
  let lastHumanLang = "zh";
  let currentSceneIdx = 0;
  let activeTab = "home";
  let currentCodexTheme = PROJECT_THEMES_POOL[0];
  let trapDisarmed = false;
  let hornetSitting = false;

  const langListeners = [];

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.zh[key] || key;
  }

  function pickBi(obj) {
    if (!obj) return "";
    if (currentLang === "bug") return obj.bug || obj.en || obj.zh;
    return obj[currentLang] || obj.zh;
  }

  function showToast(msg) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "silk-toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 2000);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function copyText(text, label) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(`${label}：${text}`);
  }

  function showBubble(bubbleEl, text, ms = 2400) {
    if (!bubbleEl || !text) return;
    document.querySelectorAll(".speech-bubble").forEach((b) => {
      if (b !== bubbleEl) b.hidden = true;
    });
    bubbleEl.textContent = text;
    bubbleEl.hidden = false;
    clearTimeout(Number(bubbleEl.dataset.timer || 0));
    const id = setTimeout(() => {
      bubbleEl.hidden = true;
    }, ms);
    bubbleEl.dataset.timer = String(id);
  }

  /* ==================== 1. BILINGUAL ENGINE + SILENT BUG-TONGUE EASTER EGG ==================== */
  function initI18n() {
    const langBtn = document.getElementById("lang-toggle-btn");
    const langLabel = document.getElementById("lang-label");
    const heroTitle = document.getElementById("hero-title");
    const searchInput = document.getElementById("repo-search");
    const sceneLabel = document.getElementById("scene-label");

    try {
      const saved = localStorage.getItem("shang_lang");
      if (saved === "zh" || saved === "en") {
        currentLang = saved;
        lastHumanLang = saved;
      }
    } catch {
      // ignore
    }

    function applyLanguage() {
      document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
      document.title = t("pageTitle");

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t(el.dataset.i18n);
      });

      if (searchInput) searchInput.placeholder = t("projects.searchPlaceholder");
      if (sceneLabel) sceneLabel.textContent = pickBi(SCENES[currentSceneIdx].label);
      if (heroTitle) heroTitle.textContent = currentLang === "bug" ? "SHAW!" : "Shang's Corner";

      if (langLabel) {
        langLabel.textContent = currentLang === "zh" ? "EN" : currentLang === "en" ? "中文" : "SHAW";
      }
      langBtn?.classList.toggle("is-bug-mode", currentLang === "bug");

      langListeners.forEach((fn) => fn());
    }

    // Silent Easter Egg: 3 rapid clicks within 2.8s unlocks Pharloom Bug-Tongue (zero explanatory toast!)
    let clickTimes = [];
    langBtn?.addEventListener("click", () => {
      const now = Date.now();
      clickTimes = clickTimes.filter((ts) => now - ts < 2800);
      clickTimes.push(now);

      if (currentLang === "bug") {
        currentLang = lastHumanLang;
        clickTimes = [];
        applyLanguage();
        return;
      }

      if (clickTimes.length >= 3) {
        currentLang = "bug";
        clickTimes = [];
        applyLanguage();
        return;
      }

      currentLang = currentLang === "zh" ? "en" : "zh";
      lastHumanLang = currentLang;
      try {
        localStorage.setItem("shang_lang", currentLang);
      } catch {
        // ignore
      }
      applyLanguage();
    });

    applyLanguage();
  }

  /* ==================== 2. THEME-MATCHED AMBIENT PARTICLE CANVAS ==================== */
  function initParticleCanvas() {
    const canvas = document.getElementById("ambient-particles");
    if (!canvas || REDUCED_MOTION) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const count = w < 720 ? 16 : 30;
    const motes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: 0.4 + Math.random() * 0.85,
      r: 1.0 + Math.random() * 2.0,
      phase: Math.random() * Math.PI * 2,
      ci: idx % 3,
      alpha: 0.25 + Math.random() * 0.55,
      isWisp: idx % 6 === 0,
    }));

    let lastFrame = 0;
    function tick(now) {
      requestAnimationFrame(tick);
      if (document.hidden) return;
      if (now - lastFrame < 26) return;
      lastFrame = now;

      const sc = SCENES[currentSceneIdx];
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < motes.length; i++) {
        const p = motes[i];
        p.phase += 0.02;
        p.x += p.vx + Math.sin(p.phase) * 0.28;
        p.y += p.vy * sc.driftY;

        if (p.y < -18) { p.y = h + 14; p.x = Math.random() * w; }
        else if (p.y > h + 18) { p.y = -14; p.x = Math.random() * w; }
        if (p.x < -18) p.x = w + 14;
        else if (p.x > w + 18) p.x = -14;

        const twinkle = 0.65 + 0.35 * Math.sin(p.phase * 1.4);
        ctx.globalAlpha = p.alpha * twinkle;

        if (sc.silkWisps && p.isWisp) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - Math.sin(p.phase) * 10, p.y + 18);
          ctx.strokeStyle = sc.colors[0];
          ctx.lineWidth = 0.9;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = sc.colors[p.ci];
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(tick);
  }

  /* ==================== 3. NAVIGATION & OFFICIAL MENU THEMES ==================== */
  function initNavigationAndScenes() {
    const tabs = [...document.querySelectorAll(".j-tab")];
    const views = {
      home: document.getElementById("view-home"),
      projects: document.getElementById("view-projects"),
      gallery: document.getElementById("view-gallery"),
      contact: document.getElementById("view-contact"),
    };

    function switchTab(target, silent = false) {
      if (!views[target]) target = "home";
      activeTab = target;
      document.body.dataset.activeTab = target;

      tabs.forEach((btn) => {
        const on = btn.dataset.tab === target;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-selected", on ? "true" : "false");
      });

      Object.entries(views).forEach(([key, sec]) => {
        if (!sec) return;
        const on = key === target;
        sec.hidden = !on;
        sec.classList.toggle("is-active", on);
      });

      if (window.location.hash !== `#${target}`) {
        history.replaceState(null, "", `#${target}`);
      }
      if (!silent) window.scrollTo({ top: 0, behavior: "smooth" });
    }

    tabs.forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", () => switchTab(el.dataset.nav));
    });

    const sceneBtn = document.getElementById("scene-cycle-btn");
    const sceneLabel = document.getElementById("scene-label");

    sceneBtn?.addEventListener("click", () => {
      currentSceneIdx = (currentSceneIdx + 1) % SCENES.length;
      const sc = SCENES[currentSceneIdx];
      document.documentElement.setAttribute("data-scene", sc.id);
      if (sceneLabel) sceneLabel.textContent = pickBi(sc.label);
    });

    window.addEventListener("keydown", (e) => {
      if (e.target.closest?.("input, textarea, select")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.getElementById("lightbox")?.classList.contains("is-open")) return;
      if (e.key === "1") switchTab("home");
      else if (e.key === "2") switchTab("projects");
      else if (e.key === "3") switchTab("gallery");
      else if (e.key === "4") switchTab("contact");
    });

    const initialHash = window.location.hash.replace(/^#/, "");
    switchTab(views[initialHash] ? initialHash : "home", true);
  }

  /* ==================== 4. NATIVE UNITY TK2D SPRITE-ANIMATION STAGE + NPC INTERACTIONS ==================== */
  function initTk2dStage() {
    const canvas = document.getElementById("silksong-stage-canvas");
    const ringBtn = document.getElementById("ring-equip-btn");
    const hintBtn = document.getElementById("wall-clue-btn");
    const benchSwitchBtn = document.getElementById("bench-switch-btn");
    const benchSwitchLabel = document.getElementById("bench-switch-label");
    const cryBubble = document.getElementById("stage-cry-bubble");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return null;

    // Logical coordinate space (640 x 260) — compact, unclipped 180° circular claw sweep (+180° -> +270° -> +360°)
    const STAGE_W = 640;
    const STAGE_H = 260;
    const GROUND_Y = 244;
    const HORNET_SCALE = 0.72;
    const HORNET_FOOT_LIFT = 44; // exact scaled foot offset (61.1 * 0.72 = 44px) so Hornet stands ON the floor & sits ON the bench rail

    // Exact layout coordinates in logical stage space (1:1 Unity native ratio: bench 0.66 vs Hornet 0.72 -> 1.055 width/height match!)
    const WALL_X = 34;
    const LEVER_X = 34;
    const HORNET_HOME_X = 246;
    const BENCH_X = 396;
    const BENCH_SCALE = 0.66; // exact 1:1 Unity pixel parity with HORNET_SCALE=0.72 (0.62*0.72 / 0.68 = 0.656!)
    const BENCH_SIT_Y = GROUND_Y - 5; // cloak rests dead-on bench seat rail (GROUND_Y - 23), feet hover 1.5px above floor!
    const SICKLE_PIVOT_X = BENCH_X - 4;
    const SICKLE_PIVOT_Y = GROUND_Y - 144; // 100px -> exact 180° sweep slices dead-center through seated Hornet on 0.66 bench!
    const SICKLE_SCALE = 0.54; // compact claw (radius ~131px), proportionate to 0.66 bench!

    let hornetMeta = null;
    let benchMeta = null;
    let hornetImg = null;
    let benchImg = null;
    let ready = false;

    let ringEquipped = false;
    let wallHits = 0; // 0 = intact, 1 = cracked, 2 = broken -> lever revealed
    let wallBroken = false;
    let wallShakeT = 0;
    let wallHintUntil = 0;

    let leverPulled = false;
    let leverAnimT = 0;
    let leverAnimPlaying = false;
    let leverFadeT = 0; // fades out smoothly & disappears completely after pulling!
    let leverGone = false;

    // Hornet state machine driven strictly by official Unity tk2dSpriteAnimation clips & FPS!
    // States: 'idle' | 'taunt' | 'tauntEnd' | 'runToBench' | 'sit' | 'sitIdle' | 'getOff' | 'runFromBench' | 'turnBack' | 'knockback' | 'land'
    let hState = "idle";
    let hClip = "idle";
    let hClipT = 0;
    let hX = HORNET_HOME_X;
    let hY = GROUND_Y;
    let hFacing = 1; // +1 = facing RIGHT (flipX = true because raw Knight tk2d sprites face LEFT)
    let hInvulnUntil = 0;
    let pendingTauntAfterGetOff = false;

    // Overlay FX clip (garamaThread or poshankaFlash) played at exact Unity frame sync!
    let fxClip = null;
    let fxClipT = 0;
    let fxDelay = 0;

    // Bench trap choreography state (matching ant_17.bundle FSM 'Control' + real video!)
    // Phases: 'none' | 'delay' | 'antic' | 'swipe' | 'slam' | 'reset'
    let trapPhase = "none";
    let trapT = 0;
    let trapHitDone = false;
    let benchSpringT = 0;
    let benchSinkY = 0; // exact ant_17.bundle Trap Bench [Click]: bench & Hornet sink down ~5.5px in 0.075s before claw springs!
    let benchClickFxT = -1; // symmetrical official clamber_lines flash on both sides of bench on click-sink (00:01.500 in video!)
    let benchClickTriggered = false;
    let benchStyleIdx = 0; // 0 = ant_bench_basic; unlocked after disarming trap to cycle 6 official Silksong benches!
    let hitStopT = 0; // authentic ~0.16s Silksong freeze-frame on damage impact (matching 00:02.500-00:02.660 in video!)
    let hitShardReleased = false;

    function getCurrentBenchStyle() {
      const styles = benchMeta?.benchStyles;
      if (styles && styles.length) return styles[benchStyleIdx % styles.length];
      return { id: "ant_bench_basic", zh: "猎手小径", en: "Hunter's March", sitOffset: 0 };
    }

    function getBenchSitY() {
      return BENCH_SIT_Y + (getCurrentBenchStyle().sitOffset || 0);
    }

    function updateBenchSwitchLabel() {
      if (!benchSwitchLabel) return;
      const st = getCurrentBenchStyle();
      const base = t("home.benchSwitchBtn");
      const name = currentLang === "en" ? st.en : (currentLang === "bug" ? "SHAW" : st.zh);
      benchSwitchLabel.textContent = `${base} · ${name}`;
    }

    // Video-matched Hero Damage Impact VFX (`hit_white`, `hit_beam`, `binding_flash`, `focus_ring`, `stun_burst`)
    let hitVfxActive = false;
    let hitVfxT = 0;
    let hitVfxX = BENCH_X;
    let hitVfxY = GROUND_Y - 40;
    let hitVfxIsDamage = false; // true = full hero hurt blast (beam+glow+ring+shards); false = small wall/lever hit burst

    // Official RestBench Safe Rest Flash (`White Flash` + `Heal Anim` Burst + rising `Particle Rest` cloud)
    // & Eva Sylphsong Arch Halo (`Silk_Recharge_glow0000..0004`) — matched frame-by-frame to Shang's real video!
    let benchBurstT = -1;
    let restFlashT = -1; // 0..0.80s big warm-white bench rest bloom & smooth Hornet white-bath fade (f_03 -> f_05 in video!)
    let evaPhase = "none"; // 'none' | 'wait' | 'active' | 'fade'
    let evaT = 0;

    // Official RestBench (`default_mote`) & Trap (`hot_spring_smoke`, `rock_particles`, white radial hurt shards) particle systems!
    const benchMotes = [];
    const fxParticles = [];
    let moteSpawnAcc = 0;
    let restGlowAlpha = 0;
    let restBurstDone = false;

    function spawnBenchMote(isRestBurst = false) {
      // Matched to Shang's real video (h_07..h_12):
      // - Ambient: sparse tiny pinpoint specks
      // - Rest burst: 40 soft glowing cream-white round orbs rising gracefully from the 0.66 bench seat!
      const spreadX = isRestBurst ? 46 : 54;
      const vx = isRestBurst ? (Math.random() - 0.5) * 26 : (-5 + Math.random() * 10);
      const vy = isRestBurst ? -(22 + Math.random() * 44) : -(5 + Math.random() * 9);
      benchMotes.push({
        x: BENCH_X + (Math.random() - 0.5) * spreadX * 2,
        y: GROUND_Y - (isRestBurst ? 8 + Math.random() * 26 : 16 + Math.random() * 68),
        vx,
        vy,
        t: 0,
        life: isRestBurst ? (1.05 + Math.random() * 0.85) : (2.6 + Math.random() * 1.8),
        scale: isRestBurst ? (0.14 + Math.random() * 0.16) : (0.06 + Math.random() * 0.07),
        rot: Math.random() * Math.PI * 2,
        wobble: Math.random() * Math.PI * 2,
        peakAlpha: isRestBurst ? (0.82 + Math.random() * 0.18) : 0.36,
      });
    }

    function spawnDamageShards(x, y) {
      // Exact 00:02.800-00:03.000 radial explosion of 24 elongated bright white teardrop/silk shards!
      for (let i = 0; i < 24; i++) {
        const ang = (i / 24) * Math.PI * 2 + (Math.random() - 0.5) * 0.24;
        const spd = 145 + Math.random() * 215;
        fxParticles.push({
          kind: "shard",
          x: x + Math.cos(ang) * 8,
          y: y + Math.sin(ang) * 8,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 18,
          drag: 0.92,
          t: 0,
          life: 0.28 + Math.random() * 0.26,
          scaleX: 0.13 + Math.random() * 0.07,
          scaleY: 0.36 + Math.random() * 0.28,
        });
      }
    }

    function spawnTrapDebris(x, y, count = 6, dirX = -1) {
      for (let i = 0; i < count; i++) {
        fxParticles.push({
          kind: "rock",
          x: x + (Math.random() - 0.5) * 28,
          y: y + (Math.random() - 0.5) * 20,
          vx: dirX * (35 + Math.random() * 95) + (Math.random() - 0.5) * 50,
          vy: -(25 + Math.random() * 80),
          grav: 310,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 12,
          t: 0,
          life: 0.45 + Math.random() * 0.4,
          scale: 0.46 + Math.random() * 0.38,
          frame: Math.floor(Math.random() * 4),
        });
      }
      fxParticles.push({
        kind: "smoke",
        x,
        y,
        vx: dirX * 16,
        vy: -16,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 1.5,
        t: 0,
        life: 0.42,
        scale: 0.72,
      });
    }

    function spawnBenchRestBurst() {
      // Exact match to Shang's real Eva bench video (f_03 -> f_09):
      // 1. Instant radiant white bloom engulfing bench & Hornet (`restFlashT` + `benchBurstT`)
      // 2. Lush rising cloud of 40 glowing warm-white orbs along the bench seat (`f_04 -> f_06`)
      // 3. Large arching Eva Sylphsong spire-halo (`Silk_Recharge_glow`) rising above Hornet's horns (`f_06 -> f_09`)!
      benchBurstT = 0;
      restFlashT = 0;
      evaPhase = "wait";
      evaT = 0;
      for (let i = 0; i < 40; i++) spawnBenchMote(true);
    }

    function cancelEvaRest() {
      if (evaPhase === "active") {
        evaPhase = "fade";
        evaT = 0;
      } else {
        evaPhase = "none";
        evaT = 0;
      }
      benchBurstT = -1;
      restFlashT = -1;
    }

    // Offscreen tint canvas for exact solid-white Unity invulnerability hit-flash frames
    const tintCanvas = document.createElement("canvas");
    tintCanvas.width = 260;
    tintCanvas.height = 260;
    const tintCtx = tintCanvas.getContext("2d");

    function loadImage(src) {
      return new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = src;
      });
    }

    function syncCanvasSize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(1, Math.round((rect.width || STAGE_W) * dpr));
      const ch = Math.max(1, Math.round((rect.height || STAGE_H) * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      ctx.setTransform(cw / STAGE_W, 0, 0, ch / STAGE_H, 0, 0);
    }

    function setHornetClip(name) {
      hClip = name;
      hClipT = 0;
    }

    function getClipFrame(meta, clipName, elapsedSec, loopOverride = null) {
      const clip = meta?.clips?.[clipName];
      if (!clip || !clip.frames?.length) return null;
      const fps = clip.fps || 12;
      const total = clip.frames.length;
      const isLoop = loopOverride !== null ? loopOverride : (clip.wrapMode === 0);
      const rawIdx = Math.floor(elapsedSec * fps);
      const idx = isLoop ? (rawIdx % total) : Math.min(total - 1, rawIdx);
      const done = !isLoop && rawIdx >= total;
      return { sprite: meta.sprites[clip.frames[idx]], idx, total, done };
    }

    function drawSprite(img, sp, x, y, opts = {}) {
      if (!img || !sp) return;
      const { scale = 1, scaleX = null, scaleY = null, flipX = false, rotation = 0, alpha = 1, whiteFlash = false, hurtTint = false, whiteMix = 0, glow = false, additive = false } = opts;
      const sx = scaleX !== null ? scaleX : scale;
      const sy = scaleY !== null ? scaleY : scale;
      ctx.save();
      ctx.globalAlpha = alpha;
      if (additive) ctx.globalCompositeOperation = "lighter";
      ctx.translate(x, y);
      if (rotation) ctx.rotate(rotation);
      if (flipX) ctx.scale(-sx, sy);
      else ctx.scale(sx, sy);

      if (glow) {
        ctx.filter = "brightness(1.55) drop-shadow(0 0 8px rgba(232,195,126,0.92))";
      }

      if ((whiteFlash || hurtTint || whiteMix > 0.01) && tintCtx) {
        const tw = sp.w, th = sp.h;
        if (tintCanvas.width < tw) tintCanvas.width = tw;
        if (tintCanvas.height < th) tintCanvas.height = th;
        tintCtx.clearRect(0, 0, tw, th);
        tintCtx.globalCompositeOperation = "source-over";
        tintCtx.drawImage(img, sp.x, sp.y, sp.w, sp.h, 0, 0, tw, th);
        tintCtx.globalCompositeOperation = "source-atop";
        if (whiteFlash) {
          tintCtx.fillStyle = "#ffffff";
        } else if (whiteMix > 0.01) {
          tintCtx.fillStyle = `rgba(255, 250, 236, ${Math.min(1, whiteMix)})`;
        } else {
          tintCtx.fillStyle = "rgba(255, 214, 218, 0.58)";
        }
        tintCtx.fillRect(0, 0, tw, th);
        tintCtx.globalCompositeOperation = "source-over";
        ctx.drawImage(tintCanvas, 0, 0, tw, th, sp.ox, sp.oy, sp.w, sp.h);
      } else {
        ctx.drawImage(img, sp.x, sp.y, sp.w, sp.h, sp.ox, sp.oy, sp.w, sp.h);
      }
      ctx.restore();
    }

    function triggerBurst(x, y, isDamage = false) {
      hitVfxActive = true;
      hitVfxT = 0;
      hitVfxX = x;
      hitVfxY = y;
      hitVfxIsDamage = isDamage;
    }

    function positionCryBubble(stageX) {
      if (!cryBubble) return;
      const pct = Math.max(15, Math.min(85, (stageX / STAGE_W) * 100));
      cryBubble.style.left = `${pct}%`;
    }

    function startTauntNow() {
      hState = "taunt";
      hFacing = 1;
      if (ringEquipped) {
        setHornetClip("poshanka");
        // Taunt Rings Flash triggers right on frame 6/7 ring-clang of Taunt Rings (24fps -> 0.25s)
        fxClip = "poshankaFlash";
        fxClipT = 0;
        fxDelay = 6 / 24;
        positionCryBubble(hX);
        showBubble(cryBubble, "POSHANKA!!", 1100);
      } else {
        setHornetClip("garama");
        // Start cleanly at frame 4 (taunt0002, matching Team Cherry's Taunt Collapse1 entry) to avoid a 1-frame -23px downward snap from upright idle,
        // and offset Taunt Thread by the exact same 0.167s so the silk burst lands dead-on frame 9 (taunt0005) needle slash!
        hClipT = 4 / 24;
        fxClip = "garamaThread";
        fxClipT = 3 / 18;
        fxDelay = 0;
        positionCryBubble(hX);
        showBubble(cryBubble, "GARAMA!", 1100);
      }
    }

    function triggerTaunt() {
      if (!ready) return;
      if (hState === "sitIdle" || hState === "benchCharge") {
        // Play official Get Off animation cleanly before taunting instead of teleporting!
        cancelEvaRest();
        pendingTauntAfterGetOff = true;
        hState = "getOff";
        hFacing = 1;
        setHornetClip(hornetMeta?.clips?.getOff ? "getOff" : "runToIdle");
        return;
      }
      if (hState !== "idle") return;
      startTauntNow();
    }

    function triggerBench() {
      if (!ready) return;
      if (hState === "sitIdle" || hState === "benchCharge") {
        // Official Get Off animation -> hop off bench -> run cleanly back to standing spot -> turn right!
        cancelEvaRest();
        pendingTauntAfterGetOff = false;
        hState = "getOff";
        hFacing = -1;
        setHornetClip(hornetMeta?.clips?.getOff ? "getOff" : "runToIdle");
        if (cryBubble) cryBubble.hidden = true;
        return;
      }
      if (hState !== "idle") return;

      hState = "runToBench";
      hFacing = 1;
      setHornetClip("idleToRun");
      if (cryBubble) cryBubble.hidden = true;
    }

    function triggerWallOrLever() {
      if (!ready) return;
      if (!wallBroken) {
        wallHits++;
        wallShakeT = 0.24;
        wallHintUntil = 0;
        triggerBurst(WALL_X, GROUND_Y - 56);
        spawnTrapDebris(WALL_X, GROUND_Y - 56, 7, -1);
        if (wallHits >= 2) {
          wallBroken = true;
          if (hintBtn) hintBtn.hidden = true;
        }
        return;
      }
      if (!leverPulled) {
        leverPulled = true;
        trapDisarmed = true;
        leverAnimPlaying = true;
        leverAnimT = 0;
        benchSinkY = 0;
        triggerBurst(LEVER_X, GROUND_Y - 52);
        spawnTrapDebris(LEVER_X, GROUND_Y - 46, 5, 1);
        if (benchSwitchBtn) {
          benchSwitchBtn.hidden = false;
          updateBenchSwitchLabel();
        }
      }
    }

    // Switch Official Silksong Benches (unlocked in the exact `提示` button slot after disarming the trap!)
    benchSwitchBtn?.addEventListener("click", () => {
      if (!ready || !trapDisarmed || !benchMeta?.benchStyles?.length) return;
      benchStyleIdx = (benchStyleIdx + 1) % benchMeta.benchStyles.length;
      updateBenchSwitchLabel();
      if (hState === "sitIdle" || hState === "sit") {
        hY = getBenchSitY();
      }
      fxParticles.push({
        kind: "smoke",
        x: BENCH_X,
        y: GROUND_Y - 22,
        vx: 0,
        vy: -14,
        rot: Math.random() * Math.PI * 2,
        vrot: 1.0,
        t: 0,
        life: 0.36,
        scale: 0.65,
      });
    });

    // Keep bench switch label synced on language toggle
    document.getElementById("lang-toggle")?.addEventListener("click", () => {
      if (trapDisarmed) setTimeout(updateBenchSwitchLabel, 0);
    });

    // Ring Equip Toggle Button (Official T_shakra_ring icon!)
    ringBtn?.addEventListener("click", () => {
      ringEquipped = !ringEquipped;
      ringBtn.classList.toggle("is-equipped", ringEquipped);
      ringBtn.setAttribute("aria-pressed", ringEquipped ? "true" : "false");
    });

    // Subtle Wall Highlight Hint Button
    hintBtn?.addEventListener("click", () => {
      if (wallBroken) return;
      wallHintUntil = performance.now() + 3600;
    });

    function stageCoordsFromEvent(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * STAGE_W,
        y: ((e.clientY - rect.top) / rect.height) * STAGE_H,
      };
    }

    function hitZone(pt) {
      if (pt.x >= 0 && pt.x <= WALL_X + 46 && pt.y >= GROUND_Y - 108 && pt.y <= GROUND_Y + 12) {
        if (!wallBroken || (!leverPulled && !leverGone)) return "wall";
      }
      if (pt.x >= BENCH_X - 72 && pt.x <= BENCH_X + 72 && pt.y >= GROUND_Y - 92 && pt.y <= GROUND_Y + 12) {
        return "bench";
      }
      if (pt.x >= hX - 52 && pt.x <= hX + 52 && pt.y >= hY - 128 && pt.y <= hY + 12) {
        return "hornet";
      }
      return null;
    }

    canvas.addEventListener("pointermove", (e) => {
      const z = hitZone(stageCoordsFromEvent(e));
      canvas.style.cursor = z ? "pointer" : "default";
    });

    canvas.addEventListener("click", (e) => {
      const z = hitZone(stageCoordsFromEvent(e));
      if (z === "wall") triggerWallOrLever();
      else if (z === "bench") triggerBench();
      else if (z === "hornet") triggerTaunt();
    });

    let lastTs = performance.now();
    function tick(now) {
      requestAnimationFrame(tick);
      if (document.hidden || activeTab !== "home" || !ready) {
        lastTs = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      // Authentic Silksong damage hit-stop: freezes Hornet & claw right at impact (~0.16s) while impact beam/glow/ring bloom live!
      let simDt = dt;
      if (hitStopT > 0) {
        hitStopT = Math.max(0, hitStopT - dt);
        simDt = 0;
        if (hitStopT === 0 && !hitShardReleased) {
          hitShardReleased = true;
          spawnDamageShards(BENCH_X - 4, GROUND_Y - 36);
        }
      }

      // 1. Update Hornet state machine (paused during damage hit-stop!)
      hClipT += simDt;

      if (hState === "taunt") {
        const res = getClipFrame(hornetMeta, hClip, hClipT, false);
        if (fxClip) {
          if (fxDelay > 0) fxDelay = Math.max(0, fxDelay - simDt);
          else fxClipT += simDt;
        }
        if (res?.done) {
          fxClip = null;
          if (hClip === "garama" && hornetMeta?.clips?.garamaEnd) {
            hState = "tauntEnd";
            setHornetClip("garamaEnd");
          } else {
            hState = "idle";
            setHornetClip("idle");
          }
        }
      } else if (hState === "tauntEnd") {
        const res = getClipFrame(hornetMeta, "garamaEnd", hClipT, false);
        if (res?.done) {
          hState = "idle";
          setHornetClip("idle");
        }
      } else if (hState === "runToBench") {
        const speed = 265;
        hX = Math.min(BENCH_X, hX + speed * simDt);
        if (hClip === "idleToRun") {
          const r0 = getClipFrame(hornetMeta, "idleToRun", hClipT, false);
          if (r0?.done) setHornetClip("run");
        }
        if (hX >= BENCH_X) {
          hState = "sit";
          hX = BENCH_X;
          hY = getBenchSitY();
          restBurstDone = false;
          setHornetClip("sit");
        }
      } else if (hState === "sit") {
        const res = getClipFrame(hornetMeta, "sit", hClipT, false);
        if (res?.done) {
          hState = "sitIdle";
          setHornetClip("sitIdle");
          if (!trapDisarmed && trapPhase === "none") {
            // Exact ant_17.bundle Trap Bench [Click] -> subtle bench sink (+5.5px in 0.075s) + symmetrical clamber_lines -> claw springs!
            trapPhase = "delay";
            trapT = 0;
            trapHitDone = false;
            benchClickTriggered = false;
          } else if (trapDisarmed && !restBurstDone) {
            restBurstDone = true;
            spawnBenchRestBurst();
          }
        }
      } else if (hState === "sitIdle") {
        // Keep Hornet locked vertically to the bench seat (including subtle sink down when trapped bench clicks!)
        hY = getBenchSitY() + benchSinkY;
      } else if (hState === "getOff") {
        // Official Get Off hop down from bench seat onto floor (GROUND_Y)
        const offDur = 0.22;
        const u = Math.min(1, hClipT / offDur);
        const startY = getBenchSitY();
        hX = BENCH_X - u * 26;
        hY = startY * (1 - u) + GROUND_Y * u - Math.sin(u * Math.PI) * 14;
        if (u >= 1) {
          hY = GROUND_Y;
          fxParticles.push({
            kind: "smoke",
            x: hX,
            y: GROUND_Y - 8,
            vx: -12,
            vy: -10,
            rot: Math.random() * Math.PI * 2,
            vrot: 0.8,
            t: 0,
            life: 0.32,
            scale: 0.42,
          });
          if (pendingTauntAfterGetOff) {
            pendingTauntAfterGetOff = false;
            startTauntNow();
          } else {
            hState = "runFromBench";
            hFacing = -1;
            setHornetClip("idleToRun");
          }
        }
      } else if (hState === "runFromBench") {
        const speed = 265;
        hX = Math.max(HORNET_HOME_X, hX - speed * simDt);
        if (hClip === "idleToRun") {
          const r0 = getClipFrame(hornetMeta, "idleToRun", hClipT, false);
          if (r0?.done) setHornetClip("run");
        }
        if (hX <= HORNET_HOME_X) {
          hX = HORNET_HOME_X;
          hState = "turnBack";
          hFacing = 1;
          setHornetClip(hornetMeta?.clips?.turn ? "turn" : "runToIdle");
        }
      } else if (hState === "turnBack") {
        const res = getClipFrame(hornetMeta, hClip, hClipT, false);
        if (res?.done) {
          hState = "idle";
          hFacing = 1;
          setHornetClip("idle");
        }
      } else if (hState === "knockback") {
        // Parabolic airborne recoil arc matching 00:02.700-00:03.100 in Shang's real video!
        const kDur = 0.42;
        const u = Math.min(1, hClipT / kDur);
        const landX = HORNET_HOME_X - 18;
        hX = BENCH_X + (landX - BENCH_X) * (1 - Math.pow(1 - u, 1.85));
        hY = BENCH_SIT_Y * (1 - u) + GROUND_Y * u - Math.sin(u * Math.PI) * 58;
        if (u >= 1) {
          hX = landX;
          hY = GROUND_Y;
          hState = "land";
          setHornetClip(hornetMeta?.clips?.land ? "land" : "runToIdle");
          fxParticles.push({
            kind: "smoke",
            x: landX,
            y: GROUND_Y - 6,
            vx: -20,
            vy: -12,
            rot: Math.random() * Math.PI * 2,
            vrot: -1.1,
            t: 0,
            life: 0.36,
            scale: 0.50,
          });
        }
      } else if (hState === "land") {
        // Official Land clip (24fps, 14f) on ground while white invuln blink continues (matching 00:03.2-00:03.6!)
        const res = getClipFrame(hornetMeta, hClip, hClipT, false);
        hX += (HORNET_HOME_X - hX) * Math.min(1, simDt * 6);
        if (res?.done) {
          hX = HORNET_HOME_X;
          hY = GROUND_Y;
          hState = "idle";
          setHornetClip("idle");
        }
      }

      // 2. Update Hunter's March Compact 180° Claw Trap FSM (+180° horizontal right teeth-down -> +270° smash! -> +360° horizontal left!)
      let sickleVisible = false;
      let sickleAngleDeg = 180;
      let sickleBlurred = false;
      let sickleAlpha = 1;

      if (trapPhase !== "none") {
        trapT += simDt;
        if (trapPhase === "delay") {
          // Exact ant_17.bundle Trap Bench [Click] (matching 00:01.333 -> 00:01.500 in video!):
          // At t=0.08s after sitting, bench & Hornet click & sink down +5.5px in 0.075s with symmetrical clamber_lines flash!
          if (!benchClickTriggered && trapT >= 0.08) {
            benchClickTriggered = true;
            benchClickFxT = 0;
          }
          if (trapT >= 0.08) {
            const sinkU = Math.min(1, (trapT - 0.08) / 0.075);
            benchSinkY = sinkU * 5.5;
          }
          if (trapT >= 0.46) {
            trapPhase = "antic";
            trapT = 0;
            spawnTrapDebris(SICKLE_PIVOT_X + 90, SICKLE_PIVOT_Y + 18, 5, -0.3);
          }
        } else if (trapPhase === "antic") {
          sickleVisible = true;
          const u = Math.min(1, trapT / 0.14);
          // Brief tension shudder horizontally on the right (+177° -> +180°, teeth pointing straight down)
          sickleAngleDeg = 177 + u * 3;
          sickleAlpha = Math.min(1, u * 2.2);
          if (u >= 1) {
            trapPhase = "swipe";
            trapT = 0;
          }
        } else if (trapPhase === "swipe") {
          sickleVisible = true;
          sickleAlpha = 1;
          const u = Math.min(1, trapT / 0.18);
          // Exact 180° fast circular rotation: +180° (right) -> +270° (vertical smash!) -> +360° (left)
          const ease = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          sickleAngleDeg = 180 + ease * 180;
          sickleBlurred = u >= 0.12 && u <= 0.88;

          if (!trapHitDone && sickleAngleDeg >= 266) {
            trapHitDone = true;
            hitStopT = 0.16; // FREEZE FRAME right on contact (matching 00:02.500-00:02.660!)
            hitShardReleased = false;
            benchSpringT = 0.26;
            benchSinkY = 0; // bench snaps back up as trap launches Hornet off!
            triggerBurst(BENCH_X - 4, GROUND_Y - 38, true);
            spawnTrapDebris(BENCH_X - 14, GROUND_Y - 40, 7, -1.1);
            document.body.classList.remove("is-shaking");
            void document.body.offsetWidth;
            document.body.classList.add("is-shaking");
            setTimeout(() => document.body.classList.remove("is-shaking"), 460);

            hState = "knockback";
            hFacing = 1;
            // Invuln white blink lasts ~1.35s total (through hit-stop, airborne arc, AND ~0.8s after landing — matching 00:02.7-00:03.6!)
            hInvulnUntil = now + 1350;
            setHornetClip("recoil");
          }

          if (u >= 1) {
            trapPhase = "slam";
            trapT = 0;
            spawnTrapDebris(SICKLE_PIVOT_X - 115, SICKLE_PIVOT_Y - 8, 6, -0.7);
          }
        } else if (trapPhase === "slam") {
          sickleVisible = true;
          sickleBlurred = false;
          // Crisp stop at exact 180° opposite (+360°) with tiny recoil bounce
          const bounce = Math.sin(Math.min(1, trapT / 0.10) * Math.PI) * 4;
          sickleAngleDeg = 360 - bounce;
          sickleAlpha = 1;
          if (trapT >= 0.18) {
            trapPhase = "reset";
            trapT = 0;
          }
        } else if (trapPhase === "reset") {
          sickleVisible = true;
          const u = Math.min(1, trapT / 0.22);
          sickleAngleDeg = 360;
          sickleAlpha = Math.max(0, 1 - u);
          if (u >= 1) {
            trapPhase = "none";
            trapT = 0;
          }
        }
      }

      // 2b. Update Video-Matched Bench Particles (`RestBench` Particle B/F have rate=0 when unoccupied! Only gentle specks while resting!)
      const isSafeResting = hState === "sitIdle" && trapDisarmed;
      if (isSafeResting) {
        moteSpawnAcc += dt;
        if (moteSpawnAcc >= 0.42) {
          moteSpawnAcc = 0;
          if (benchMotes.length < 16) spawnBenchMote(false);
        }
      } else {
        moteSpawnAcc = 0;
      }
      if (benchClickFxT >= 0) {
        benchClickFxT += dt;
        if (benchClickFxT >= 0.22) benchClickFxT = -1;
      }
      if (trapPhase === "none" && benchSinkY > 0) {
        benchSinkY = Math.max(0, benchSinkY - dt * 28);
      }
      for (let i = benchMotes.length - 1; i >= 0; i--) {
        const p = benchMotes[i];
        p.t += dt;
        if (p.t >= p.life) { benchMotes.splice(i, 1); continue; }
        p.x += (p.vx + Math.sin(p.t * 1.8 + p.wobble) * 5) * dt;
        p.y += p.vy * dt;
        p.vx *= 0.96;
      }
      for (let i = fxParticles.length - 1; i >= 0; i--) {
        const p = fxParticles[i];
        p.t += dt;
        if (p.t >= p.life) { fxParticles.splice(i, 1); continue; }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.drag) { p.vx *= p.drag; p.vy *= p.drag; }
        if (p.grav) p.vy += p.grav * dt;
        if (p.vrot) p.rot += p.vrot * dt;
      }
      // Unoccupied bench has ZERO foggy spotlight glow (matching 00:00.0-00:02.3 & h_00-h_03!)
      const targetGlow = isSafeResting ? (evaPhase === "active" ? 1.05 : 0.72) : 0;
      restGlowAlpha += (targetGlow - restGlowAlpha) * Math.min(1, dt * 4.5);
      if (benchBurstT >= 0) {
        benchBurstT += dt;
        if (benchBurstT >= 6 / 22) benchBurstT = -1;
      }
      if (restFlashT >= 0) {
        restFlashT += dt;
        if (restFlashT >= 0.85) restFlashT = -1;
      }
      // Video-matched Eva Sylphsong arch halo timing (f_03 flash -> f_04..f_05 rising orbs -> f_06..f_09 glowing spire-arch persists while seated!)
      if (evaPhase === "wait") {
        if (!isSafeResting) {
          evaPhase = "none";
          evaT = 0;
        } else {
          evaT += dt;
          if (evaT >= 0.65) {
            evaPhase = "active";
            evaT = 0;
          }
        }
      } else if (evaPhase === "active") {
        evaT += dt;
        if (!isSafeResting) {
          evaPhase = "fade";
          evaT = 0;
        }
      } else if (evaPhase === "fade") {
        evaT += dt;
        if (evaT >= 0.20) {
          evaPhase = "none";
          evaT = 0;
        }
      }

      const leverSeq = [
        "ant_lever_animated0000",
        "ant_lever_animated0001",
        "ant_lever_animated0002",
        "ant_lever_animated0002",
        "ant_lever_animated0005",
        "ant_lever_animated0001",
      ];

      if (wallShakeT > 0) wallShakeT = Math.max(0, wallShakeT - dt);
      if (benchSpringT > 0) benchSpringT = Math.max(0, benchSpringT - dt);
      if (leverAnimPlaying) {
        leverAnimT += dt;
        if (leverAnimT >= leverSeq.length / 18) {
          leverAnimPlaying = false;
          leverFadeT = 0.001;
        }
      } else if (leverPulled && !leverGone && leverFadeT > 0) {
        leverFadeT += dt;
        if (leverFadeT >= 0.45) leverGone = true;
      }
      if (hitVfxActive) {
        hitVfxT += dt;
        if (hitVfxT >= (hitVfxIsDamage ? 0.52 : 0.36)) hitVfxActive = false;
      }

      // 3. Render Frame
      syncCanvasSize();
      ctx.clearRect(0, 0, STAGE_W, STAGE_H);

      // (a) Subtle ground shadow line beneath props
      ctx.save();
      const grd = ctx.createLinearGradient(16, GROUND_Y, STAGE_W - 20, GROUND_Y);
      grd.addColorStop(0, "rgba(243,239,230,0)");
      grd.addColorStop(0.25, "rgba(243,239,230,0.16)");
      grd.addColorStop(0.8, "rgba(243,239,230,0.18)");
      grd.addColorStop(1, "rgba(243,239,230,0)");
      ctx.strokeStyle = grd;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(16, GROUND_Y + 2);
      ctx.lineTo(STAGE_W - 20, GROUND_Y + 2);
      ctx.stroke();
      ctx.restore();

      // (b) Subtly Disguised Corner Wall OR Revealed Official Lever (vanishes cleanly after pulling!)
      if (!wallBroken) {
        const shakeX = wallShakeT > 0 ? Math.sin(wallShakeT * 65) * 3.5 : 0;
        const isHinted = now < wallHintUntil;
        const hintAlpha = isHinted ? (0.72 + 0.24 * Math.sin(now * 0.012)) : (wallHits === 1 ? 0.55 : 0.14);
        const bush = benchMeta.sprites["wilds_mid_bush_ant"];
        const br0 = benchMeta.sprites["ant_break_branches_0001_1"];
        const br1 = benchMeta.sprites["ant_break_branches_0000_1"];
        drawSprite(benchImg, bush, WALL_X + shakeX, GROUND_Y - 32, { scale: 0.34, alpha: hintAlpha, glow: isHinted });
        drawSprite(benchImg, br0, WALL_X - 4 + shakeX, GROUND_Y + 2, { scale: 0.38, alpha: Math.min(1, hintAlpha + 0.08), glow: isHinted });
        if (wallHits === 0) {
          drawSprite(benchImg, br1, WALL_X + 12 + shakeX, GROUND_Y + 2, { scale: 0.42, alpha: Math.min(1, hintAlpha + 0.06), glow: isHinted });
        }
      } else if (!leverGone) {
        const lIdx = !leverPulled
          ? 0
          : (leverAnimPlaying ? Math.min(leverSeq.length - 1, Math.floor(leverAnimT * 18)) : leverSeq.length - 1);
        const leverSp = benchMeta.sprites[leverSeq[lIdx]];
        const fadeAlpha = leverFadeT > 0 ? Math.max(0, 1 - leverFadeT / 0.45) : 0.94;
        drawSprite(benchImg, leverSp, LEVER_X, GROUND_Y - 46, { scale: 0.60, alpha: fadeAlpha });
      }

      // (c0) Soft Official Bench Radial Glow (`hit_white`) + Semicircular RestBench `Heal Anim` (`Burst Effect`) clipped flat at GROUND_Y!
      const hwSp = benchMeta.sprites["hit_white"];
      if (hwSp && restGlowAlpha > 0.02) {
        const pulse = 0.94 + 0.06 * Math.sin(now * 0.0024);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, STAGE_W, GROUND_Y + 1);
        ctx.clip();
        drawSprite(benchImg, hwSp, BENCH_X, GROUND_Y - 24, {
          scale: (isSafeResting ? 0.95 : 0.58) * pulse,
          alpha: Math.min(0.24, restGlowAlpha * 0.15),
          additive: true,
        });
        ctx.restore();
      }
      if (benchBurstT >= 0 && benchMeta.benchBurstOrder?.length) {
        const bIdx = Math.min(benchMeta.benchBurstOrder.length - 1, Math.floor(benchBurstT * 22));
        const bSp = benchMeta.sprites[benchMeta.benchBurstOrder[bIdx]];
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, STAGE_W, GROUND_Y + 1);
        ctx.clip();
        drawSprite(benchImg, bSp, BENCH_X, GROUND_Y - 8, {
          scale: 1.18,
          alpha: 0.92,
          additive: true,
        });
        ctx.restore();
      }

      // (c1) Official Eva Sylphsong Arching Spire-Halo (`animations_assets_bench.bundle` exact Unity AnimationClips!):
      // Appear: [0000, 0001, 0002, 0003] @ 30fps (0.133s) -> Loop: [0002, 0003] @ 12fps (steady alpha=0.72!) -> Disappear: [0004, 0000] @ 15fps!
      if ((evaPhase === "active" || evaPhase === "fade") && benchMeta.evaSilkOrder?.length >= 5) {
        const order = benchMeta.evaSilkOrder;
        let eIdx = 2;
        let eAlpha = 0.72;
        if (evaPhase === "active") {
          if (evaT < 4 / 30) {
            // Exact `Silk_Recharge_glow Appear` (4 frames @ 30fps = 0.133s)
            eIdx = Math.min(3, Math.floor(evaT * 30));
            eAlpha = 0.72;
          } else {
            // Exact `Silk_Recharge_glow Loop` (2 frames: 0002 <-> 0003 @ 12fps, constant alpha ~0.72 — living shimmer, zero violent jitter!)
            eIdx = 2 + (Math.floor((evaT - 4 / 30) * 12) % 2);
            eAlpha = 0.72;
          }
        } else {
          // Exact `Silk_Recharge_glow Disappear` ([0004, 0000] -> fade out)
          eIdx = evaT < 0.08 ? 4 : 0;
          eAlpha = Math.max(0, (1 - evaT / 0.20) * 0.72);
        }
        drawSprite(benchImg, benchMeta.sprites[order[eIdx]], BENCH_X, GROUND_Y - 134, {
          scale: 0.49,
          alpha: eAlpha,
          additive: true,
        });
      }

      // (c) Official Silksong Bench (`ant_bench_basic` or switched official bench at true 1:1 Unity ratio scale=0.66!)
      const curBenchStyle = getCurrentBenchStyle();
      const benchSp = benchMeta.sprites[curBenchStyle.id] || benchMeta.sprites["ant_bench_basic"];
      const benchDip = benchSpringT > 0 ? Math.sin((benchSpringT / 0.26) * Math.PI) * 3.0 : 0;
      const benchRot = benchSpringT > 0 ? -0.05 * Math.sin((benchSpringT / 0.26) * Math.PI) : 0;
      // ant_bench_basic uses center anchor (GROUND_Y - 25), extra benches use bottom-center anchor (GROUND_Y + 1)!
      const benchBaseY = curBenchStyle.id === "ant_bench_basic" ? (GROUND_Y - 25) : (GROUND_Y + 1);
      drawSprite(benchImg, benchSp, BENCH_X, benchBaseY + benchSinkY + benchDip, { scale: BENCH_SCALE, rotation: benchRot });

      // (c2) Official Trapped Bench Click/Sink Step-Effects (`clamber_lines` symmetrical on left & right — matching 00:01.500 in video!)
      if (benchClickFxT >= 0) {
        const cu = benchClickFxT / 0.22;
        const cAlpha = Math.sin(cu * Math.PI) * 0.85;
        const clSp = benchMeta.sprites["clamber_lines"];
        if (clSp) {
          drawSprite(benchImg, clSp, BENCH_X - 54, GROUND_Y - 18, { scaleX: 0.34, scaleY: 0.42, flipX: true, rotation: -0.35, alpha: cAlpha, additive: true });
          drawSprite(benchImg, clSp, BENCH_X + 54, GROUND_Y - 18, { scaleX: 0.34, scaleY: 0.42, flipX: false, rotation: 0.35, alpha: cAlpha, additive: true });
        }
      }

      // (d) Hornet (exact Unity tk2dSpriteAnimation frame + exact Unity pivot!)
      const hLoop = hState === "idle" || hState === "sitIdle" || ((hState === "runToBench" || hState === "runFromBench") && hClip === "run");
      const hFrame = getClipFrame(hornetMeta, hClip, hClipT, hLoop);
      if (hFrame?.sprite) {
        const invulnRem = hInvulnUntil - now;
        const isSolidWhite = hitStopT > 0 || (invulnRem > 0 && (Math.floor(invulnRem / 95) % 2 === 0));
        const isHurtPink = !isSolidWhite && hState === "knockback" && invulnRem > 0;
        // Video-matched smooth white-light bath on Hornet right after safe bench rest flash (`h_04 -> h_11`)!
        const restWhiteMix = (restFlashT >= 0 && isSafeResting) ? Math.max(0, Math.pow(1 - restFlashT / 0.75, 1.35)) : 0;
        drawSprite(hornetImg, hFrame.sprite, hX, hY - HORNET_FOOT_LIFT, {
          scale: HORNET_SCALE,
          flipX: hFacing > 0,
          whiteFlash: isSolidWhite,
          hurtTint: isHurtPink,
          whiteMix: restWhiteMix,
        });

        // Official synced overlay VFX (Taunt Thread for GARAMA or Taunt Rings Flash for POSHANKA!)
        if (hState === "taunt" && fxClip && fxDelay <= 0) {
          const fxFrame = getClipFrame(hornetMeta, fxClip, fxClipT, false);
          if (fxFrame?.sprite && !fxFrame.done && fxFrame.sprite.w > 4) {
            drawSprite(hornetImg, fxFrame.sprite, hX, hY - HORNET_FOOT_LIFT, {
              scale: HORNET_SCALE,
              flipX: hFacing > 0,
            });
          }
        }
      }

      // (d1) Video-Matched SEMICIRCULAR Radiant Warm-White Rest Dome Flash (`h_04 -> h_06`, clipped flat at GROUND_Y!)
      if (restFlashT >= 0 && restFlashT < 0.50 && hwSp) {
        const fu = restFlashT / 0.50;
        const fAlpha = fu < 0.14 ? (fu / 0.14) : Math.pow(1 - (fu - 0.14) / 0.86, 1.45);
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, STAGE_W, GROUND_Y + 1);
        ctx.clip();
        drawSprite(benchImg, hwSp, BENCH_X, GROUND_Y - 10, {
          scale: 1.25 + fu * 0.72,
          alpha: fAlpha * 0.96,
          additive: true,
        });
        const bfSp = benchMeta.sprites["binding_flash"];
        if (bfSp && fu < 0.36) {
          drawSprite(benchImg, bfSp, BENCH_X, GROUND_Y - 16, {
            scale: 1.15 + fu * 0.5,
            alpha: (1 - fu / 0.36) * 0.88,
            additive: true,
          });
        }
        ctx.restore();
      }

      // (d2) Official Video-Matched Delicate White Pinpoint Dust Motes (`default_mote`)
      const moteSp = benchMeta.sprites["default_mote"];
      if (moteSp) {
        for (let i = 0; i < benchMotes.length; i++) {
          const p = benchMotes[i];
          const u = p.t / p.life;
          const a = Math.sin(u * Math.PI) * p.peakAlpha;
          drawSprite(benchImg, moteSp, p.x, p.y, {
            scale: p.scale * (0.75 + 0.35 * (1 - u)),
            rotation: p.rot,
            alpha: a,
            additive: true,
          });
        }
      }

      // (e) Official Hunter's March Compact 180° Claw Trap (`ant_sickle_trap` / `ant_sickle_trap_blurred`)
      if (sickleVisible && sickleAlpha > 0.01) {
        const hingeSp = benchMeta.sprites["ant_trap_hinge_0000_1"];
        const sName = sickleBlurred ? "ant_sickle_trap_blurred" : "ant_sickle_trap";
        const sSp = benchMeta.sprites[sName];
        drawSprite(benchImg, sSp, SICKLE_PIVOT_X, SICKLE_PIVOT_Y, {
          scale: SICKLE_SCALE,
          flipX: true,
          rotation: (sickleAngleDeg * Math.PI) / 180,
          alpha: sickleAlpha,
        });
        drawSprite(benchImg, hingeSp, SICKLE_PIVOT_X, SICKLE_PIVOT_Y, {
          scale: 0.60,
          alpha: sickleAlpha * 0.88,
        });
      }

      // (e2) Official Trap/Wall Debris (`rock_particles`), Dust (`hot_spring_smoke`) & 00:02.800 Radial White Hurt Shards!
      const rockIds = benchMeta.trapRocks || [];
      const smokeSp = benchMeta.sprites["hot_spring_smoke"];
      for (let i = 0; i < fxParticles.length; i++) {
        const p = fxParticles[i];
        const u = p.t / p.life;
        if (p.kind === "rock" && rockIds.length) {
          const sp = benchMeta.sprites[rockIds[p.frame % rockIds.length]];
          drawSprite(benchImg, sp, p.x, p.y, { scale: p.scale, rotation: p.rot, alpha: Math.max(0, 1 - u * 1.1) });
        } else if (p.kind === "smoke" && smokeSp) {
          drawSprite(benchImg, smokeSp, p.x, p.y, {
            scale: p.scale * (0.65 + u * 0.7),
            rotation: p.rot,
            alpha: Math.sin(u * Math.PI) * 0.36,
            additive: true,
          });
        } else if (p.kind === "shard" && moteSp) {
          const ang = Math.atan2(p.vy, p.vx) + Math.PI / 2;
          drawSprite(benchImg, moteSp, p.x, p.y, {
            scaleX: p.scaleX * (1 - u * 0.4),
            scaleY: p.scaleY * (1 - u * 0.3),
            rotation: ang,
            alpha: Math.max(0, 1 - u * 1.15),
            additive: true,
          });
        }
      }

      // (f) Video-Matched Hero Damage Impact Blast (`00:02.500-00:02.800`: `hit_white` + `hit_beam` + `binding_flash` + `focus_ring` + `stun_burst`)!
      if (hitVfxActive) {
        const dur = hitVfxIsDamage ? 0.52 : 0.36;
        const bu = Math.min(1, hitVfxT / dur);

        if (hitVfxIsDamage) {
          // 1. Large soft luminous white radial glow (`hit_white`, lights up whole bench area!)
          if (hwSp) {
            drawSprite(benchImg, hwSp, hitVfxX, hitVfxY, {
              scale: 1.25 + bu * 1.15,
              alpha: Math.max(0, (1 - bu * 1.15) * 0.72),
              additive: true,
            });
          }
          // 2. Razor-sharp diagonal white hero-damage crack beam (`hit_beam` shooting across screen!)
          const beamSp = benchMeta.sprites["hit_beam"];
          if (beamSp && bu < 0.62) {
            const bFade = 1 - bu / 0.62;
            drawSprite(benchImg, beamSp, hitVfxX - 38, hitVfxY - 12, {
              scaleX: 1.85 + bu * 1.1,
              scaleY: 0.72 * bFade + 0.14,
              rotation: 0.30,
              alpha: Math.min(1, bFade * 1.4),
              additive: true,
            });
          }
          // 3. Blazing starburst core right on Hornet (`binding_flash` during hit-stop!)
          const bfSp = benchMeta.sprites["binding_flash"];
          if (bfSp && bu < 0.45) {
            const fFade = 1 - bu / 0.45;
            drawSprite(benchImg, bfSp, hitVfxX, hitVfxY, {
              scale: 0.65 + bu * 0.9,
              alpha: fFade * 0.95,
              additive: true,
            });
          }
          // 4. Expanding flaming white-gold shockwave ring (`focus_ring`, matching 00:02.700!)
          const frSp = benchMeta.sprites["focus_ring"];
          if (frSp) {
            drawSprite(benchImg, frSp, hitVfxX, hitVfxY, {
              scale: 0.25 + Math.pow(bu, 0.65) * 1.28,
              alpha: Math.max(0, (1 - bu) * 0.92),
              additive: true,
            });
          }
        } else {
          // Compact hit ring for wall/lever strike
          const frSp = benchMeta.sprites["focus_ring"];
          if (frSp) {
            drawSprite(benchImg, frSp, hitVfxX, hitVfxY, {
              scale: 0.12 + bu * 0.42,
              alpha: (1 - bu) * 0.7,
              additive: true,
            });
          }
        }

        const sOrder = benchMeta.stunBurstOrder;
        const bIdx = Math.min(sOrder.length - 1, Math.floor(hitVfxT * 18));
        if (hitVfxT < sOrder.length / 18 + 0.08) {
          drawSprite(benchImg, benchMeta.sprites[sOrder[bIdx]], hitVfxX - 18, hitVfxY - 6, {
            scale: hitVfxIsDamage ? 0.78 : 0.48,
            rotation: -0.24,
            alpha: Math.max(0, 1 - bu * 1.3),
            additive: true,
          });
        }
      }
    }

    Promise.all([
      fetch("assets/silksong/engine/hornet-clips.json").then((r) => r.json()),
      fetch("assets/silksong/engine/bench-props.json").then((r) => r.json()),
      loadImage("assets/silksong/engine/hornet-sheet.png"),
      loadImage("assets/silksong/engine/bench-sheet.png"),
    ])
      .then(([hJson, bJson, hIm, bIm]) => {
        hornetMeta = hJson;
        benchMeta = bJson;
        hornetImg = hIm;
        benchImg = bIm;
        ready = true;
        requestAnimationFrame(tick);
      })
      .catch(() => {});

    window.addEventListener("resize", () => {
      if (ready) syncCanvasSize();
    }, { passive: true });

    return {
      triggerTaunt,
      triggerBench,
      triggerWallOrLever,
      getState: () => ({ ready, hState, hClip, ringEquipped, wallHits, wallBroken, leverPulled, trapDisarmed, trapPhase }),
    };
  }

  function initEasterEggs() {
    const stageApi = initTk2dStage();
    window.__silksongStage = stageApi;

    // Sherma's 4-Line Pilgrimage Song (iconic vocalization only, zero system text!)
    const shermaBtn = document.getElementById("sherma-btn");
    const shermaBubble = document.getElementById("sherma-bubble");
    const shermaLinesZh = [
      "法里杜拉西玛内特～ ♪",
      "多尼帕纳沃里内特～ ♪",
      "皮纳索米马尼塞特～ ♪",
      "达纳丰苏拉乌本！♪",
    ];
    const shermaLinesEn = [
      "Fa ri do la si ma net~ ♪",
      "Do ni pa na vo ri net~ ♪",
      "Pi na so mi ma ni set~ ♪",
      "Da na fun su la u ben! ♪",
    ];
    let shermaIdx = 0;
    shermaBtn?.addEventListener("click", () => {
      const list = currentLang === "en" ? shermaLinesEn : shermaLinesZh;
      showBubble(shermaBubble, list[shermaIdx % list.length], 2400);
      shermaIdx++;
      shermaBtn.classList.remove("is-hop");
      void shermaBtn.offsetWidth;
      shermaBtn.classList.add("is-hop");
    });

    // Bell Beast petting: pure animated rumble & bounce (zero text!)
    const bellBtn = document.getElementById("bellbeast-btn");
    bellBtn?.addEventListener("click", () => {
      bellBtn.classList.remove("is-rumbled");
      void bellBtn.offsetWidth;
      bellBtn.classList.add("is-rumbled");
    });

    // `V` key taunt: on Home (`长椅`) plays official GARAMA! or POSHANKA! depending on Ring equip state; on Projects Shakra replies POSHANKA!!
    window.addEventListener("keydown", (e) => {
      if (e.target.closest?.("input, textarea, select")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() !== "v") return;

      if (activeTab === "home") {
        stageApi?.triggerTaunt();
      } else if (activeTab === "projects" && currentCodexTheme?.id === "shakra") {
        const npcBubble = document.getElementById("codex-npc-bubble");
        const npcBtn = document.getElementById("codex-npc-btn");
        showBubble(npcBubble, "POSHANKA!!", 2200);
        npcBtn?.classList.remove("is-hop");
        void npcBtn?.offsetWidth;
        npcBtn?.classList.add("is-hop");
      }
    });
  }

  /* ==================== 5. LIVE GITHUB HUNTER'S JOURNAL (CUSTOM DOMAIN CATEGORIES) ==================== */
  function initGitHubCodex() {
    const listEl = document.getElementById("codex-list");
    const detailBody = document.getElementById("codex-detail-body");
    const detailBg = document.getElementById("codex-detail-bg");
    const detailCrest = document.getElementById("codex-detail-crest");
    const npcImg = document.getElementById("codex-npc-img");
    const npcBtn = document.getElementById("codex-npc-btn");
    const npcBubble = document.getElementById("codex-npc-bubble");
    const regionTag = document.getElementById("codex-region-tag");

    const statusDot = document.getElementById("sync-dot");
    const statusText = document.getElementById("sync-status-text");
    const syncTime = document.getElementById("sync-time");
    const refreshBtn = document.getElementById("sync-refresh-btn");
    const refreshIcon = refreshBtn?.querySelector(".sync-spin-icon");
    const searchInput = document.getElementById("repo-search");
    const sortSelect = document.getElementById("repo-sort");
    const filterTabs = document.getElementById("filter-tabs");
    const countBadge = document.getElementById("repo-count-badge");
    const homeRepoCount = document.getElementById("home-repo-count");

    let allRepos = [...FALLBACK_REPOS];
    let filtered = [...allRepos];
    let selectedName = allRepos[0]?.name || "";
    let activeCategory = "all";
    let query = "";
    let sortBy = "updated";
    let lastSyncState = { cls: "syncing", ts: null, err: null };

    function formatRel(iso) {
      if (!iso) return "—";
      const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
      const isEn = currentLang === "en" || currentLang === "bug";
      if (diff < 60) return isEn ? "just now" : "刚刚";
      const m = Math.floor(diff / 60);
      if (m < 60) return isEn ? `${m}m ago` : `${m} 分钟前`;
      const h = Math.floor(m / 60);
      if (h < 24) return isEn ? `${h}h ago` : `${h} 小时前`;
      const d = Math.floor(h / 24);
      if (d < 30) return isEn ? `${d}d ago` : `${d} 天前`;
      const mo = Math.floor(d / 30);
      return isEn ? `${mo}mo ago` : `${mo} 个月前`;
    }

    function applySyncText() {
      if (statusDot) statusDot.className = `sync-gem ${lastSyncState.cls}`;
      const isEn = currentLang === "en";
      if (lastSyncState.cls === "syncing") {
        if (statusText) statusText.textContent = isEn ? `Syncing @${GITHUB_USER}...` : `正在同步 @${GITHUB_USER}...`;
        if (syncTime) syncTime.textContent = "GET api.github.com/users/Game-5040/repos";
      } else if (lastSyncState.cls === "fallback") {
        if (statusText) statusText.textContent = isEn ? `Built-in snapshot (@${GITHUB_USER})` : `当前展示内置快照（@${GITHUB_USER}）`;
        if (syncTime) syncTime.textContent = isEn ? `API unreachable (${lastSyncState.err || "offline"})` : `API 暂不可达（${lastSyncState.err || "离线"}）`;
      } else {
        const tStr = lastSyncState.ts ? new Date(lastSyncState.ts).toLocaleTimeString(isEn ? "en-US" : "zh-CN", { hour12: false }) : "";
        if (statusText) statusText.textContent = isEn ? `GitHub Live Sync (@${GITHUB_USER})` : `GitHub 实时同步就绪（@${GITHUB_USER}）`;
        if (syncTime) syncTime.textContent = isEn ? `Synced ${tStr} · ${allRepos.length} public repos` : `同步时间 ${tStr} · 共 ${allRepos.length} 个公开仓库`;
      }
    }

    function renderDetail(repo, idxInList = 0) {
      if (!detailBody) return;
      if (npcBubble) npcBubble.hidden = true;

      if (!repo) {
        detailBody.innerHTML = `<p class="detail-summary">${escapeHtml(t("projects.empty"))}</p>`;
        return;
      }

      const theme = getProjectTheme(repo.name, idxInList);
      currentCodexTheme = theme;
      if (detailBg) detailBg.style.backgroundImage = `url("${theme.bg}")`;
      if (detailCrest) detailCrest.src = theme.crest;
      if (npcImg) {
        npcImg.src = theme.npc;
        npcImg.alt = pickBi(theme.region);
        npcImg.classList.toggle("npc-breathe", !theme.isGif);
      }
      if (regionTag) regionTag.textContent = pickBi(theme.region);

      const customMeta = projectMeta.repos?.[repo.name];
      const summary = customMeta
        ? pickBi(customMeta)
        : (repo.description || (currentLang === "en" ? "Explore source code on GitHub." : "前往 GitHub 查看源码与说明。"));
      const showRaw = currentLang === "zh" && repo.description && repo.description !== summary;
      const cloneCmd = `git clone ${repo.clone_url || `https://github.com/${GITHUB_USER}/${repo.name}.git`}`;
      const pushed = repo.pushed_at ? new Date(repo.pushed_at).toLocaleDateString(currentLang === "en" ? "en-US" : "zh-CN") : "—";
      const catLabel = getCategoryLabel(getRepoCategory(repo.name));
      const topicsHtml = (repo.topics || []).slice(0, 6).map((tp) => `<span class="topic-chip">#${escapeHtml(tp)}</span>`).join("");

      detailBody.innerHTML = `
        <div class="detail-head">
          <h3 class="detail-title">${escapeHtml(repo.name)}</h3>
          <span class="detail-tag">${escapeHtml(catLabel)}</span>
        </div>
        <p class="detail-summary">${escapeHtml(summary)}</p>
        ${showRaw ? `<p class="detail-raw-desc">${escapeHtml(repo.description)}</p>` : ""}
        <div class="detail-metrics">
          <span class="detail-metric-item">${escapeHtml(t("projects.metricLang"))} · ${escapeHtml(repo.language || "Mixed")}</span>
          <span class="detail-metric-item">Stars · ${repo.stargazers_count || 0}</span>
          <span class="detail-metric-item">Forks · ${repo.forks_count || 0}</span>
          <span class="detail-metric-item">${escapeHtml(t("projects.metricUpdated"))} · ${pushed}</span>
        </div>
        ${topicsHtml ? `<div class="detail-topics">${topicsHtml}</div>` : ""}
        <div class="clone-strip">
          <code>${escapeHtml(cloneCmd)}</code>
          <button type="button" class="silk-btn-sm" id="codex-copy-clone">${escapeHtml(t("projects.copyClone"))}</button>
        </div>
        <div class="detail-actions">
          <a class="silk-btn silk-btn-crimson" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("projects.openGh"))}</a>
          <a class="silk-btn" href="${escapeHtml(repo.html_url)}/releases" target="_blank" rel="noopener noreferrer">${escapeHtml(t("projects.releases"))}</a>
        </div>
      `;

      document.getElementById("codex-copy-clone")?.addEventListener("click", () => {
        copyText(cloneCmd, currentLang === "en" ? "Copied" : "已复制");
      });
    }

    // NPC interaction: iconic cry only (if character has one) + playful hop animation (zero explanatory prose!)
    npcBtn?.addEventListener("click", () => {
      if (!currentCodexTheme) return;
      if (currentCodexTheme.cry) {
        showBubble(npcBubble, pickBi(currentCodexTheme.cry), 2000);
      }
      npcBtn.classList.remove("is-hop");
      void npcBtn.offsetWidth;
      npcBtn.classList.add("is-hop");
    });

    function renderCodex() {
      const q = query.trim().toLowerCase();
      filtered = allRepos.filter((r) => {
        const catId = getRepoCategory(r.name);
        if (activeCategory !== "all" && catId !== activeCategory) return false;
        if (!q) return true;
        const custom = projectMeta.repos?.[r.name];
        const hay = `${r.name} ${custom ? (custom.zh || "") + " " + (custom.en || "") : ""} ${r.description || ""} ${catId} ${(r.topics || []).join(" ")}`.toLowerCase();
        return hay.includes(q);
      });

      filtered.sort((a, b) => {
        if (sortBy === "stars") return (b.stargazers_count || 0) - (a.stargazers_count || 0) || new Date(b.pushed_at) - new Date(a.pushed_at);
        if (sortBy === "name") return a.name.localeCompare(b.name);
        return new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0);
      });

      if (countBadge) countBadge.textContent = `${filtered.length} / ${allRepos.length} ${t("projects.countUnit")}`;
      if (homeRepoCount) homeRepoCount.textContent = String(allRepos.length);

      if (!filtered.some((r) => r.name === selectedName)) {
        selectedName = filtered[0]?.name || "";
      }

      if (listEl) {
        listEl.innerHTML = "";
        const frag = document.createDocumentFragment();
        filtered.forEach((repo, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "codex-row" + (repo.name === selectedName ? " is-selected" : "");
          btn.setAttribute("role", "option");
          btn.setAttribute("aria-selected", repo.name === selectedName ? "true" : "false");
          const catLabel = getCategoryLabel(getRepoCategory(repo.name));

          btn.innerHTML = `
            <span class="codex-row-left">
              <span class="row-cursor" aria-hidden="true"></span>
              <span class="row-name">${escapeHtml(repo.name)}</span>
            </span>
            <span class="row-meta">
              <span class="row-cat-pill">${escapeHtml(catLabel)}</span>
              <span>${formatRel(repo.pushed_at)}</span>
            </span>
          `;

          btn.addEventListener("click", () => {
            if (selectedName === repo.name) return;
            selectedName = repo.name;
            listEl.querySelectorAll(".codex-row").forEach((el) => {
              el.classList.remove("is-selected");
              el.setAttribute("aria-selected", "false");
            });
            btn.classList.add("is-selected");
            btn.setAttribute("aria-selected", "true");
            renderDetail(repo, idx);
          });
          frag.appendChild(btn);
        });
        listEl.appendChild(frag);
      }

      const selIdx = filtered.findIndex((r) => r.name === selectedName);
      renderDetail(selIdx >= 0 ? filtered[selIdx] : null, Math.max(0, selIdx));
    }

    function rebuildCategoryChips() {
      if (!filterTabs) return;
      const cats = projectMeta.categories || [];
      filterTabs.querySelectorAll(".filter-chip").forEach((b) => b.remove());

      const allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "filter-chip" + (activeCategory === "all" ? " is-active" : "");
      allBtn.dataset.cat = "all";
      allBtn.setAttribute("role", "tab");
      allBtn.setAttribute("aria-selected", activeCategory === "all" ? "true" : "false");
      allBtn.textContent = t("projects.filterAll");
      filterTabs.insertBefore(allBtn, countBadge);

      cats.forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "filter-chip" + (activeCategory === c.id ? " is-active" : "");
        btn.dataset.cat = c.id;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", activeCategory === c.id ? "true" : "false");
        btn.textContent = pickBi(c);
        filterTabs.insertBefore(btn, countBadge);
      });
    }

    async function syncGitHub(force = false) {
      if (!force) {
        try {
          const raw = localStorage.getItem(GH_CACHE_KEY);
          if (raw) {
            const cached = JSON.parse(raw);
            if (Date.now() - cached.ts < GH_CACHE_TTL && Array.isArray(cached.repos) && cached.repos.length) {
              allRepos = cached.repos;
              lastSyncState = { cls: "", ts: cached.ts, err: null };
              rebuildCategoryChips();
              renderCodex();
              applySyncText();
              return;
            }
          }
        } catch {
          // ignore
        }
      }

      refreshIcon?.classList.add("is-spinning");
      lastSyncState = { cls: "syncing", ts: null, err: null };
      applySyncText();

      try {
        const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!Array.isArray(data) || !data.length) throw new Error("Empty");

        allRepos = data;
        const ts = Date.now();
        try {
          localStorage.setItem(GH_CACHE_KEY, JSON.stringify({ ts, repos: data }));
        } catch {
          // ignore
        }
        lastSyncState = { cls: "", ts, err: null };
        rebuildCategoryChips();
        renderCodex();
        applySyncText();
      } catch (err) {
        lastSyncState = { cls: "fallback", ts: null, err: err.message };
        rebuildCategoryChips();
        renderCodex();
        applySyncText();
      } finally {
        refreshIcon?.classList.remove("is-spinning");
      }
    }

    filterTabs?.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-chip");
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      filterTabs.querySelectorAll(".filter-chip").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      renderCodex();
    });

    searchInput?.addEventListener("input", (e) => { query = e.target.value; renderCodex(); });
    sortSelect?.addEventListener("change", (e) => { sortBy = e.target.value; renderCodex(); });
    refreshBtn?.addEventListener("click", () => syncGitHub(true));

    langListeners.push(() => {
      rebuildCategoryChips();
      renderCodex();
      applySyncText();
    });

    // Load custom project categories & repo mappings from studio-managed JSON
    fetch("assets/data/projects-meta.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.categories)) {
          projectMeta = data;
          rebuildCategoryChips();
          renderCodex();
        }
      })
      .catch(() => {});

    rebuildCategoryChips();
    renderCodex();
    applySyncText();
    syncGitHub(false);
  }

  /* ==================== 6. MINIMAL GALLERY (TIME & DEVICE FILTERS, ZERO GRID TEXT) ==================== */
  function initPureGallery() {
    const grid = document.getElementById("photo-grid");
    const homePhotoCount = document.getElementById("home-photo-count");
    const timeWrap = document.getElementById("gallery-time-filters");
    const deviceWrap = document.getElementById("gallery-device-filters");

    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lb-img");
    const lbCounter = document.getElementById("lb-counter");
    const lbMetaSep = document.getElementById("lb-meta-sep");
    const lbExif = document.getElementById("lb-exif");
    const lbClose = document.getElementById("lb-close");
    const lbPrev = document.getElementById("lb-prev");
    const lbNext = document.getElementById("lb-next");

    let allPhotos = [...FALLBACK_GALLERY];
    let visiblePhotos = [...allPhotos];
    let activeTime = "all";
    let activeDevice = "all";
    let lbIdx = 0;

    function buildFilterPills(container, values, currentVal, onPick) {
      if (!container) return;
      container.innerHTML = "";
      const items = ["all", ...values];
      items.forEach((val) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "g-pill" + (val === currentVal ? " is-active" : "");
        btn.textContent = val === "all" ? t("gallery.all") : val;
        btn.addEventListener("click", () => onPick(val));
        container.appendChild(btn);
      });
    }

    function renderFilters() {
      const dates = [...new Set(allPhotos.map((p) => (p.date || "").trim()).filter(Boolean))].sort((a, b) => b.localeCompare(a));
      const devices = [...new Set(allPhotos.map((p) => (p.device || p.camera || "").trim()).filter(Boolean))];

      buildFilterPills(timeWrap, dates, activeTime, (val) => {
        activeTime = val;
        renderFilters();
        renderGrid();
      });

      buildFilterPills(deviceWrap, devices, activeDevice, (val) => {
        activeDevice = val;
        renderFilters();
        renderGrid();
      });
    }

    function openLightbox(idx) {
      if (!visiblePhotos.length) return;
      lbIdx = ((idx % visiblePhotos.length) + visiblePhotos.length) % visiblePhotos.length;
      const item = visiblePhotos[lbIdx];
      if (lbImg) {
        lbImg.src = item.src;
        lbImg.alt = `Photo ${item.frame || lbIdx + 1}`;
      }
      if (lbCounter) {
        lbCounter.textContent = `${String(lbIdx + 1).padStart(2, "0")} / ${String(visiblePhotos.length).padStart(2, "0")}`;
      }
      const metaParts = [item.date, item.device || item.camera].filter(Boolean);
      const metaText = metaParts.join(" · ");
      if (lbExif) lbExif.textContent = metaText;
      if (lbMetaSep) lbMetaSep.hidden = !metaText;
      if (lbExif) lbExif.hidden = !metaText;

      lightbox?.classList.add("is-open");
      lightbox?.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
      lightbox?.classList.remove("is-open");
      lightbox?.setAttribute("aria-hidden", "true");
    }

    function renderGrid() {
      if (!grid) return;
      visiblePhotos = allPhotos.filter((p) => {
        const d = (p.date || "").trim();
        const dev = (p.device || p.camera || "").trim();
        if (activeTime !== "all" && d !== activeTime) return false;
        if (activeDevice !== "all" && dev !== activeDevice) return false;
        return true;
      });

      grid.innerHTML = "";
      const frag = document.createDocumentFragment();
      visiblePhotos.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pure-photo-item";
        btn.setAttribute("aria-label", `Photo ${String(idx + 1).padStart(2, "0")}`);
        btn.innerHTML = `<img src="${escapeHtml(item.thumb || item.src)}" alt="" loading="lazy" decoding="async" />`;
        btn.addEventListener("click", () => openLightbox(idx));
        frag.appendChild(btn);
      });
      grid.appendChild(frag);
      if (homePhotoCount) homePhotoCount.textContent = String(allPhotos.length);
    }

    lbClose?.addEventListener("click", closeLightbox);
    lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
    lbPrev?.addEventListener("click", () => openLightbox(lbIdx - 1));
    lbNext?.addEventListener("click", () => openLightbox(lbIdx + 1));

    window.addEventListener("keydown", (e) => {
      if (!lightbox?.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") openLightbox(lbIdx - 1);
      else if (e.key === "ArrowRight") openLightbox(lbIdx + 1);
    });

    langListeners.push(() => {
      renderFilters();
    });

    fetch("assets/gallery/gallery.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.photos) && data.photos.length) {
          allPhotos = data.photos;
          renderFilters();
          renderGrid();
        }
      })
      .catch(() => {});

    renderFilters();
    renderGrid();
  }

  /* ==================== 7. BOOTSTRAP ==================== */
  function initGlobalActions() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".copy-btn");
      if (!btn) return;
      copyText(btn.dataset.copy, currentLang === "en" ? "Copied" : "已复制");
    });

    const yearEl = document.getElementById("year-now");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function init() {
    initParticleCanvas();
    initNavigationAndScenes();
    initI18n();
    initEasterEggs();
    initGitHubCodex();
    initPureGallery();
    initGlobalActions();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
