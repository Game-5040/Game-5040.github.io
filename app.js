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
      pageTitle: "SHANG · 空洞骑士：丝之歌",
      "nav.home": "主页",
      "nav.projects": "项目图鉴",
      "nav.gallery": "画廊",
      "nav.contact": "关于与联系",
      "home.bio": "中国科学技术大学在读 · 业余开发者。平时主要折腾黑苹果与系统底层小工具，喜欢拍胶片，目前正在学习具身智能。",
      "home.menuProjects": "项目图鉴 · GitHub 实时同步",
      "home.menuGallery": "摄影画廊 · 35mm 实拍",
      "home.menuContact": "关于与联系方式",
      "home.reposUnit": "仓库",
      "home.galleryLabel": "画廊",
      "home.framesUnit": "帧",
      "home.wallHintBtn": "提示",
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
      pageTitle: "SHANG · Hollow Knight: Silksong",
      "nav.home": "Home",
      "nav.projects": "Journal",
      "nav.gallery": "Gallery",
      "nav.contact": "Waypost",
      "home.bio": "USTC student & amateur developer. Mostly tinkering with Hackintosh drivers and low-level tools, shooting 35mm film, and currently learning Embodied AI.",
      "home.menuProjects": "Project Journal · Live GitHub Sync",
      "home.menuGallery": "Film Gallery · 35mm Photographs",
      "home.menuContact": "About & Waypost Links",
      "home.reposUnit": "repos",
      "home.galleryLabel": "Gallery",
      "home.framesUnit": "frames",
      "home.wallHintBtn": "Hint",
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
      "home.wallHintBtn": "SHAW?",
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
      if (heroTitle) heroTitle.textContent = currentLang === "bug" ? "SHAW!" : "SHANG";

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

  /* ==================== 4. NPC INTERACTIONS (SHERMA / BELL BEAST / SHAKRA) ==================== */
  function initEasterEggs() {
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

    // Shakra `V` key POSHANKA!! response on Projects
    window.addEventListener("keydown", (e) => {
      if (e.target.closest?.("input, textarea, select")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() !== "v") return;

      if (activeTab === "projects" && currentCodexTheme?.id === "shakra") {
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
