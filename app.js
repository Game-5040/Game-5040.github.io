/* ==========================================================================
   Shang — Dark Liquid Glass (High-FPS Safari-Safe Engine)
   - Single rAF loop (auto-pauses when tab hidden)
   - GPU translate3d cursor & aurora glow (zero layout thrash)
   - Lightweight Canvas 2D particles, comet trail & click shockwaves
   - Live GitHub API real-time sync (@Game-5040) with cache & fallback
   ========================================================================== */

(() => {
  "use strict";

  const GITHUB_USER = "Game-5040";
  const CACHE_KEY = "shang_github_live_cache_v2";
  const CACHE_TTL_MS = 5 * 60 * 1000;
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Concise Chinese 1-line summaries for known repos (new repos automatically use live GitHub description)
  const SHORT_DESCS = {
    "Game-5040.github.io": "暗色液态玻璃风格的个人主页，零依赖纯前端并支持实时同步 GitHub 项目。",
    "hackintosh-hp-8f06-macos26": "HP OMEN 16 (Ryzen 9 9955HX + RTX 5070) 黑苹果 macOS 26 完整配置与记录。",
    "nvmtl-perfpack-macos": "macOS 26 下 NullMoth NVMTL 驱动性能优化包，帧率提升且无残影。",
    "s0ix-sleep-macos": "AMD Ryzen + NVIDIA Blackwell 黑苹果 S0ix 深度休眠驱动与工具栈。",
    "acp6x-pdm-macos": "AMD ACP6x/6.3 笔记本内置 PDM 麦克风 macOS 驱动（kext + HAL 插件）。",
    "voodooi2chid-amd-gpiopoll": "VoodooI2CHID 的 AMD GPIO 轮询补丁，实现 146Hz 流畅触控板。",
    "sidecar-fit-macos": "修复黑苹果随航（Sidecar）黑边与缩放模糊的轻量后台守护工具。",
    "continuity-camera-caps": "在黑苹果上启用连续互通相机（Continuity Camera）的用户态能力补丁。",
    "gputemp-macos": "读取 NVIDIA RTX 50 系列笔记本 GPU 温度并接入 SMC 的 macOS 驱动。",
    "s5usbkill-macos": "修复黑苹果插着 USB 设备关机后自动重启问题的 kext 补丁。",
    "nvidia-macos-driver": "NVIDIA GeForce 显卡在 macOS 上的 Metal 驱动仓库（Fork）。",
  };

  const FALLBACK_USER = {
    login: "Game-5040",
    name: "Shang",
    public_repos: 10,
    html_url: "https://github.com/Game-5040",
  };

  const FALLBACK_REPOS = [
    {
      name: "hackintosh-hp-8f06-macos26",
      html_url: "https://github.com/Game-5040/hackintosh-hp-8f06-macos26",
      description: SHORT_DESCS["hackintosh-hp-8f06-macos26"],
      language: "Shell",
      stargazers_count: 3,
      forks_count: 0,
      fork: false,
      pushed_at: "2026-12-25T08:53:17Z",
      topics: ["hackintosh", "macos26", "omen-16"],
      clone_url: "https://github.com/Game-5040/hackintosh-hp-8f06-macos26.git",
    },
    {
      name: "nvmtl-perfpack-macos",
      html_url: "https://github.com/Game-5040/nvmtl-perfpack-macos",
      description: SHORT_DESCS["nvmtl-perfpack-macos"],
      language: "Shell",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: "2026-12-25T08:53:14Z",
      topics: ["metal", "nvidia", "macos"],
      clone_url: "https://github.com/Game-5040/nvmtl-perfpack-macos.git",
    },
    {
      name: "s0ix-sleep-macos",
      html_url: "https://github.com/Game-5040/s0ix-sleep-macos",
      description: SHORT_DESCS["s0ix-sleep-macos"],
      language: "C++",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: "2026-12-24T09:34:55Z",
      topics: ["s0ix", "kext", "hackintosh"],
      clone_url: "https://github.com/Game-5040/s0ix-sleep-macos.git",
    },
    {
      name: "acp6x-pdm-macos",
      html_url: "https://github.com/Game-5040/acp6x-pdm-macos",
      description: SHORT_DESCS["acp6x-pdm-macos"],
      language: "C",
      stargazers_count: 1,
      forks_count: 0,
      fork: false,
      pushed_at: "2026-12-24T09:22:31Z",
      topics: ["acp6x", "coreaudio", "kext"],
      clone_url: "https://github.com/Game-5040/acp6x-pdm-macos.git",
    },
    {
      name: "voodooi2chid-amd-gpiopoll",
      html_url: "https://github.com/Game-5040/voodooi2chid-amd-gpiopoll",
      description: SHORT_DESCS["voodooi2chid-amd-gpiopoll"],
      language: "C++",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: "2026-12-14T15:24:10Z",
      topics: ["touchpad", "i2c", "kext"],
      clone_url: "https://github.com/Game-5040/voodooi2chid-amd-gpiopoll.git",
    },
    {
      name: "continuity-camera-caps",
      html_url: "https://github.com/Game-5040/continuity-camera-caps",
      description: SHORT_DESCS["continuity-camera-caps"],
      language: "Shell",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: "2026-12-14T12:03:20Z",
      topics: ["continuity-camera", "macos", "shim"],
      clone_url: "https://github.com/Game-5040/continuity-camera-caps.git",
    },
    {
      name: "sidecar-fit-macos",
      html_url: "https://github.com/Game-5040/sidecar-fit-macos",
      description: SHORT_DESCS["sidecar-fit-macos"],
      language: "Swift",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: "2026-12-14T12:03:18Z",
      topics: ["sidecar", "swift", "macos"],
      clone_url: "https://github.com/Game-5040/sidecar-fit-macos.git",
    },
    {
      name: "s5usbkill-macos",
      html_url: "https://github.com/Game-5040/s5usbkill-macos",
      description: SHORT_DESCS["s5usbkill-macos"],
      language: "Shell",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: "2026-12-05T03:59:13Z",
      topics: ["kext", "xhci", "shutdown"],
      clone_url: "https://github.com/Game-5040/s5usbkill-macos.git",
    },
    {
      name: "gputemp-macos",
      html_url: "https://github.com/Game-5040/gputemp-macos",
      description: SHORT_DESCS["gputemp-macos"],
      language: "C++",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: "2026-12-05T03:57:09Z",
      topics: ["gpu", "smc", "kext"],
      clone_url: "https://github.com/Game-5040/gputemp-macos.git",
    },
    {
      name: "nvidia-macos-driver",
      html_url: "https://github.com/Game-5040/nvidia-macos-driver",
      description: SHORT_DESCS["nvidia-macos-driver"],
      language: "C++",
      stargazers_count: 0,
      forks_count: 0,
      fork: true,
      pushed_at: "2026-10-23T11:01:10Z",
      topics: ["nvidia", "metal"],
      clone_url: "https://github.com/Game-5040/nvidia-macos-driver.git",
    },
  ];

  const LANG_COLORS = {
    "C++": "#f34b7d",
    C: "#55a6ff",
    Swift: "#ff8a4c",
    Shell: "#4ade80",
    Python: "#38bdf8",
    JavaScript: "#facc15",
    TypeScript: "#60a5fa",
    Rust: "#fb923c",
    Default: "#94a3b8",
  };

  const THEMES = [
    { id: "aurora", label: "极光", hues: ["#38bdf8", "#a78bfa", "#f472b6"] },
    { id: "cyber", label: "赛博", hues: ["#00f0ff", "#3b82f6", "#10b981"] },
    { id: "nebula", label: "星云", hues: ["#c084fc", "#fb7185", "#fbbf24"] },
  ];

  let currentThemeIdx = 0;

  const pointer = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.4,
    smoothX: window.innerWidth * 0.5,
    smoothY: window.innerHeight * 0.4,
    moved: false,
    speed: 0,
  };

  function showToast(msg) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "glass-toast";
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("toast-out");
      setTimeout(() => toast.remove(), 280);
    }, 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==================== 1. ON-DEMAND HIGH-FPS FX LOOP (AUTO-SLEEPS WHEN IDLE) ==================== */
  function initFxEngine() {
    const canvas = document.getElementById("bg-particles");
    const ctx = canvas ? canvas.getContext("2d", { alpha: true }) : null;
    const lens = document.getElementById("cursor-lens");
    const dot = document.getElementById("cursor-dot");
    const glow = document.getElementById("aurora-cursor-glow");

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (canvas && ctx) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const trail = [];
    const ripples = [];
    const sparks = [];

    let rafId = 0;
    let canvasDirty = false;
    let pendingSpecularEl = null;
    let pendingSpecX = 0;
    let pendingSpecY = 0;

    function wakeLoop() {
      if (!rafId && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function spawnBurst(x, y, power = 1) {
      const colors = THEMES[currentThemeIdx].hues;
      ripples.push({ x, y, r: 8, maxR: 165 * power, alpha: 0.72, color: colors[0], width: 2.2 });
      ripples.push({ x, y, r: 2, maxR: 105 * power, alpha: 0.52, color: colors[2], width: 1.4 });
      const n = Math.min(18, Math.floor(14 * power));
      for (let i = 0; i < n; i++) {
        const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.3;
        const spd = (1.8 + Math.random() * 3.6) * power;
        sparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 1.5 + Math.random() * 2,
          life: 1,
          decay: 0.028 + Math.random() * 0.018,
          color: colors[i % 3],
        });
      }
      wakeLoop();
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        const dx = e.clientX - pointer.x;
        const dy = e.clientY - pointer.y;
        pointer.speed = Math.hypot(dx, dy);
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.moved = true;
        document.body.classList.add("cursor-active");

        if (dot) {
          dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        }

        if (!REDUCED_MOTION && pointer.speed > 1.8) {
          trail.push({ x: pointer.x, y: pointer.y, life: 1 });
          if (trail.length > 16) trail.shift();
        }

        const spec = e.target.closest?.(".glass-specular");
        if (spec) {
          pendingSpecularEl = spec;
          pendingSpecX = e.clientX;
          pendingSpecY = e.clientY;
        }

        wakeLoop();
      },
      { passive: true }
    );

    window.addEventListener("pointerdown", (e) => {
      document.body.classList.add("cursor-down");
      spawnBurst(e.clientX, e.clientY, 1);
    });
    window.addEventListener("pointerup", () => document.body.classList.remove("cursor-down"));
    window.addEventListener("pointerleave", () => document.body.classList.remove("cursor-active"));

    document.addEventListener("pointerover", (e) => {
      if (e.target.closest?.("a, button, input, select, .repo-card")) {
        document.body.classList.add("cursor-hover");
      }
    });
    document.addEventListener("pointerout", (e) => {
      if (e.target.closest?.("a, button, input, select, .repo-card")) {
        document.body.classList.remove("cursor-hover");
      }
    });

    function tick() {
      rafId = 0;
      if (document.hidden) return;

      let keepRunning = false;

      // Smooth cursor & background aura follow (auto-stops once settled)
      const dx = pointer.x - pointer.smoothX;
      const dy = pointer.y - pointer.smoothY;
      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        pointer.smoothX += dx * 0.2;
        pointer.smoothY += dy * 0.2;
        if (lens) {
          lens.style.transform = `translate3d(${pointer.smoothX.toFixed(1)}px, ${pointer.smoothY.toFixed(1)}px, 0)`;
        }
        if (glow) {
          glow.style.transform = `translate3d(${pointer.smoothX.toFixed(1)}px, ${pointer.smoothY.toFixed(1)}px, 0)`;
        }
        keepRunning = true;
      }

      if (pendingSpecularEl) {
        const rect = pendingSpecularEl.getBoundingClientRect();
        pendingSpecularEl.style.setProperty("--mx", `${(pendingSpecX - rect.left).toFixed(0)}px`);
        pendingSpecularEl.style.setProperty("--my", `${(pendingSpecY - rect.top).toFixed(0)}px`);
        pendingSpecularEl = null;
      }

      const hasCanvasFx = trail.length > 0 || ripples.length > 0 || sparks.length > 0;
      if (ctx && (hasCanvasFx || canvasDirty)) {
        ctx.clearRect(0, 0, w, h);
        canvasDirty = hasCanvasFx;

        if (hasCanvasFx) {
          const colors = THEMES[currentThemeIdx].hues;

          // Prismatic cursor comet trail
          if (trail.length > 0) {
            ctx.lineCap = "round";
            for (let i = 0; i < trail.length; i++) {
              trail[i].life -= 0.08;
            }
            for (let i = 1; i < trail.length; i++) {
              const p0 = trail[i - 1];
              const p1 = trail[i];
              if (p1.life <= 0) continue;
              const frac = i / trail.length;
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(p1.x, p1.y);
              ctx.strokeStyle = i % 2 === 0 ? colors[0] : colors[1];
              ctx.globalAlpha = Math.max(0, p1.life * frac * 0.48);
              ctx.lineWidth = frac * 3;
              ctx.stroke();
            }
            while (trail.length && trail[0].life <= 0) trail.shift();
          }

          // Click shockwave ripples
          for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.r += (rp.maxR - rp.r) * 0.14 + 2.2;
            rp.alpha *= 0.9;
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
            ctx.strokeStyle = rp.color;
            ctx.globalAlpha = rp.alpha;
            ctx.lineWidth = rp.width;
            ctx.stroke();
            if (rp.alpha < 0.02 || rp.r > rp.maxR) ripples.splice(i, 1);
          }

          // Click spark particles
          for (let i = sparks.length - 1; i >= 0; i--) {
            const s = sparks[i];
            s.x += s.vx;
            s.y += s.vy;
            s.vx *= 0.93;
            s.vy *= 0.93;
            s.life -= s.decay;
            if (s.life <= 0) {
              sparks.splice(i, 1);
              continue;
            }
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
            ctx.fillStyle = s.color;
            ctx.globalAlpha = s.life;
            ctx.fill();
          }
          ctx.globalAlpha = 1;
          keepRunning = true;
        }
      }

      if (keepRunning) {
        rafId = requestAnimationFrame(tick);
      }
    }

    return { burst: spawnBurst };
  }

  /* ==================== 2. MAGNETIC BUTTONS & THROTTLED 3D TILT ==================== */
  function initMagnetic() {
    if (REDUCED_MOTION) return;
    document.querySelectorAll(".magnetic-target").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  function bindTiltCards(root) {
    if (REDUCED_MOTION) return;
    root.querySelectorAll(".tilt-card").forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      const maxTilt = parseFloat(card.dataset.tiltMax || "5");
      let rafId = 0;

      card.addEventListener("pointermove", (e) => {
        const cx = e.clientX;
        const cy = e.clientY;
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          const rect = card.getBoundingClientRect();
          const px = (cx - rect.left) / rect.width - 0.5;
          const py = (cy - rect.top) / rect.height - 0.5;
          const rx = (-py * maxTilt * 2).toFixed(2);
          const ry = (px * maxTilt * 2).toFixed(2);
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        });
      });

      card.addEventListener("pointerleave", () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        card.style.transform = "";
      });
    });
  }

  /* ==================== 3. HERO KINETIC SCRAMBLE ==================== */
  function initHeroScramble() {
    const el = document.getElementById("hero-scramble");
    if (!el || REDUCED_MOTION) return;

    const phrases = [
      "业余开发者 · 黑苹果折腾中",
      "中科大在读 · 正在学习具身智能",
      "macOS 驱动 & 开源小工具",
    ];
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%*+/<>✦";
    let idx = 0;

    setInterval(() => {
      if (document.hidden) return;
      idx = (idx + 1) % phrases.length;
      const target = phrases[idx];
      let frame = 0;
      const total = 22;
      const timer = setInterval(() => {
        frame++;
        const revealCount = Math.floor((frame / total) * target.length);
        let out = "";
        for (let i = 0; i < target.length; i++) {
          out += i < revealCount || target[i] === " " ? target[i] : glyphs[(Math.random() * glyphs.length) | 0];
        }
        el.textContent = out;
        if (frame >= total) {
          clearInterval(timer);
          el.textContent = target;
        }
      }, 34);
    }, 4200);
  }

  /* ==================== 4. LIVE GITHUB REPOSITORIES SYNC ==================== */
  function initGitHubSync() {
    const grid = document.getElementById("repos-grid");
    const statusDot = document.getElementById("sync-dot");
    const statusText = document.getElementById("sync-status-text");
    const syncTimeEl = document.getElementById("sync-time");
    const refreshBtn = document.getElementById("sync-refresh-btn");
    const searchInput = document.getElementById("repo-search");
    const sortSelect = document.getElementById("repo-sort");
    const filterTabs = document.getElementById("filter-tabs");
    const segIndicator = document.getElementById("seg-indicator");
    const countBadge = document.getElementById("repo-count-badge");

    const statRepos = document.getElementById("stat-repos");
    const statStars = document.getElementById("stat-stars");
    const statLangs = document.getElementById("stat-langs");
    const statUpdated = document.getElementById("stat-updated");

    let allRepos = [...FALLBACK_REPOS];
    let activeFilter = "all";
    let searchQuery = "";
    let sortMode = "updated";

    function formatRelativeTime(isoStr) {
      if (!isoStr) return "未知";
      const diffSec = Math.floor((Date.now() - new Date(isoStr).getTime()) / 1000);
      if (diffSec < 60) return "刚刚";
      const mins = Math.floor(diffSec / 60);
      if (mins < 60) return `${mins} 分钟前`;
      const hours = Math.floor(mins / 60);
      if (hours < 24) return `${hours} 小时前`;
      const days = Math.floor(hours / 24);
      if (days < 30) return `${days} 天前`;
      const months = Math.floor(days / 30);
      return months < 12 ? `${months} 个月前` : `${Math.floor(months / 12)} 年前`;
    }

    function getDisplayDesc(repo) {
      return SHORT_DESCS[repo.name] || repo.description || "开源项目，点击前往 GitHub 查看详情。";
    }

    function updateTelemetry(user, repos) {
      const totalRepos = user?.public_repos ?? repos.length;
      const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
      const langMap = {};
      repos.forEach((r) => {
        if (r.language) langMap[r.language] = (langMap[r.language] || 0) + 1;
      });
      const topLangs = Object.entries(langMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([lang]) => lang);
      const latestPush = repos
        .map((r) => r.pushed_at)
        .filter(Boolean)
        .sort()
        .reverse()[0];

      if (statRepos) statRepos.textContent = String(totalRepos);
      if (statStars) statStars.textContent = String(totalStars);
      if (statLangs && topLangs.length) statLangs.textContent = topLangs.join(" / ");
      if (statUpdated && latestPush) statUpdated.textContent = formatRelativeTime(latestPush);
    }

    function positionSegIndicator() {
      if (!filterTabs || !segIndicator) return;
      const activeBtn = filterTabs.querySelector(".seg-btn.active");
      if (!activeBtn) return;
      segIndicator.style.width = `${activeBtn.offsetWidth}px`;
      segIndicator.style.transform = `translate3d(${activeBtn.offsetLeft - 5}px, 0, 0)`;
    }

    function rebuildFilterTabs(repos) {
      if (!filterTabs) return;
      const langs = [...new Set(repos.map((r) => r.language).filter(Boolean))];
      const desired = ["all", "original", ...langs.slice(0, 5)];
      const existing = [...filterTabs.querySelectorAll(".seg-btn")].map((b) => b.dataset.filter);
      if (desired.join(",") !== existing.join(",")) {
        filterTabs.querySelectorAll(".seg-btn").forEach((b) => b.remove());
        desired.forEach((key) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "seg-btn" + (key === activeFilter ? " active" : "");
          btn.dataset.filter = key;
          btn.setAttribute("role", "tab");
          btn.setAttribute("aria-selected", key === activeFilter ? "true" : "false");
          btn.textContent = key === "all" ? "全部" : key === "original" ? "原创" : key;
          filterTabs.appendChild(btn);
        });
      }
      requestAnimationFrame(positionSegIndicator);
    }

    function renderRepos(flash = false) {
      if (!grid) return;
      const q = searchQuery.trim().toLowerCase();

      const list = allRepos.filter((r) => {
        if (activeFilter === "original" && r.fork) return false;
        if (activeFilter !== "all" && activeFilter !== "original" && r.language !== activeFilter) return false;
        if (!q) return true;
        const hay = `${r.name} ${getDisplayDesc(r)} ${r.description || ""} ${r.language || ""} ${(r.topics || []).join(" ")}`.toLowerCase();
        return hay.includes(q);
      });

      list.sort((a, b) => {
        if (sortMode === "stars") {
          return (b.stargazers_count || 0) - (a.stargazers_count || 0) || new Date(b.pushed_at) - new Date(a.pushed_at);
        }
        if (sortMode === "name") return a.name.localeCompare(b.name);
        return new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0);
      });

      if (countBadge) countBadge.textContent = `显示 ${list.length} / ${allRepos.length} 个项目`;

      grid.innerHTML = "";
      if (!list.length) {
        const empty = document.createElement("div");
        empty.className = "repo-empty liquid-glass";
        empty.textContent = "没有匹配的项目，换个关键词试试。";
        grid.appendChild(empty);
        return;
      }

      const frag = document.createDocumentFragment();
      list.forEach((repo, i) => {
        const card = document.createElement("article");
        card.className = "repo-card liquid-glass glass-specular tilt-card";
        card.style.setProperty("--i", String(i));
        card.dataset.tiltMax = "5";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `查看项目 ${repo.name}`);

        const langColor = LANG_COLORS[repo.language] || LANG_COLORS.Default;
        const isFeatured = repo.stargazers_count > 0 || repo.name === "hackintosh-hp-8f06-macos26";

        card.innerHTML = `
          <div>
            <div class="repo-top">
              <div class="repo-title-wrap">
                <h3 class="repo-name">${escapeHtml(repo.name)}</h3>
                <div class="repo-badges">
                  ${repo.fork ? `<span class="repo-badge">Fork</span>` : `<span class="repo-badge">原创</span>`}
                  ${isFeatured ? `<span class="repo-badge badge-hot">✦ 置顶推荐</span>` : ""}
                </div>
              </div>
              <a class="repo-ext" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" title="在 GitHub 打开" aria-label="在 GitHub 打开 ${escapeHtml(repo.name)}">↗</a>
            </div>
            <p class="repo-desc">${escapeHtml(getDisplayDesc(repo))}</p>
          </div>

          <div class="repo-footer">
            <div class="repo-meta-left">
              <span class="lang-tag"><span class="lang-dot" style="background:${langColor}"></span>${escapeHtml(repo.language || "Mixed")}</span>
              <span class="repo-stat-pill">★ ${repo.stargazers_count || 0}</span>
              <span class="repo-stat-pill">⑂ ${repo.forks_count || 0}</span>
            </div>
            <span>${formatRelativeTime(repo.pushed_at)}</span>
          </div>
        `;

        card.querySelector(".repo-ext").addEventListener("click", (ev) => ev.stopPropagation());
        card.addEventListener("click", () => openRepoModal(repo, getDisplayDesc(repo)));
        card.addEventListener("keydown", (ev) => {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            openRepoModal(repo, getDisplayDesc(repo));
          }
        });
        frag.appendChild(card);
      });

      grid.appendChild(frag);
      bindTiltCards(grid);

      if (flash) {
        grid.classList.remove("sync-flash");
        void grid.offsetWidth;
        grid.classList.add("sync-flash");
      }
    }

    function setSyncState(mode, title, subtitle) {
      if (statusDot) statusDot.className = `sync-dot ${mode}`;
      if (statusText) statusText.textContent = title;
      if (syncTimeEl) syncTimeEl.textContent = subtitle;
    }

    async function syncFromGitHub(force = false) {
      if (!force) {
        try {
          const cachedRaw = localStorage.getItem(CACHE_KEY);
          if (cachedRaw) {
            const cached = JSON.parse(cachedRaw);
            if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.repos) && cached.repos.length) {
              allRepos = cached.repos;
              updateTelemetry(cached.user, allRepos);
              rebuildFilterTabs(allRepos);
              renderRepos(false);
              const tStr = new Date(cached.ts).toLocaleTimeString("zh-CN", { hour12: false });
              setSyncState("", `GitHub 实时同步就绪（@${GITHUB_USER}）`, `最近同步：${tStr} · 共 ${allRepos.length} 个仓库`);
              return;
            }
          }
        } catch {
          // ignore
        }
      }

      refreshBtn?.classList.add("is-loading");
      setSyncState("syncing", `正在同步 @${GITHUB_USER}...`, "GET api.github.com/users/Game-5040/repos");

      try {
        const headers = { Accept: "application/vnd.github+json" };
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USER}`, { headers }),
          fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, { headers }),
        ]);

        if (!reposRes.ok) throw new Error(`HTTP ${reposRes.status}`);
        const userData = userRes.ok ? await userRes.json() : FALLBACK_USER;
        const reposData = await reposRes.json();
        if (!Array.isArray(reposData) || !reposData.length) throw new Error("Empty list");

        allRepos = reposData;
        const ts = Date.now();
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ ts, user: userData, repos: reposData }));
        } catch {
          // ignore
        }

        updateTelemetry(userData, allRepos);
        rebuildFilterTabs(allRepos);
        renderRepos(true);

        const tStr = new Date(ts).toLocaleTimeString("zh-CN", { hour12: false });
        setSyncState("", `GitHub 实时同步成功（@${GITHUB_USER}）`, `同步时间：${tStr} · 共 ${allRepos.length} 个仓库`);
        if (force) showToast(`已同步最新 ${allRepos.length} 个 GitHub 项目 ✦`);
      } catch (err) {
        updateTelemetry(FALLBACK_USER, allRepos);
        rebuildFilterTabs(allRepos);
        renderRepos(false);
        setSyncState("fallback", `当前展示内置快照（@${GITHUB_USER}）`, `API 暂不可达（${err.message}），可点右侧刷新重试`);
        if (force) showToast("GitHub API 暂不可达，已保留本地快照");
      } finally {
        refreshBtn?.classList.remove("is-loading");
      }
    }

    filterTabs?.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      filterTabs.querySelectorAll(".seg-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeFilter = btn.dataset.filter;
      positionSegIndicator();
      renderRepos(false);
    });

    searchInput?.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderRepos(false);
    });

    sortSelect?.addEventListener("change", (e) => {
      sortMode = e.target.value;
      renderRepos(false);
    });

    refreshBtn?.addEventListener("click", () => syncFromGitHub(true));
    window.addEventListener("resize", positionSegIndicator, { passive: true });

    updateTelemetry(FALLBACK_USER, allRepos);
    rebuildFilterTabs(allRepos);
    renderRepos(false);
    syncFromGitHub(false);
  }

  /* ==================== 5. REPO MODAL ==================== */
  function openRepoModal(repo, conciseDesc) {
    const backdrop = document.getElementById("repo-modal");
    if (!backdrop) return;

    document.getElementById("modal-eyebrow").textContent = repo.fork ? "FORKED REPOSITORY" : "OPEN-SOURCE PROJECT";
    document.getElementById("modal-title").textContent = repo.name;
    document.getElementById("modal-desc").textContent = conciseDesc || repo.description || "前往 GitHub 查看源码与 README。";

    const topicsEl = document.getElementById("modal-topics");
    topicsEl.innerHTML = (repo.topics || []).slice(0, 6).map((t) => `<span class="topic-pill">#${escapeHtml(t)}</span>`).join("");

    const statsEl = document.getElementById("modal-stats");
    const pushed = repo.pushed_at ? new Date(repo.pushed_at).toLocaleDateString("zh-CN") : "—";
    statsEl.innerHTML = `
      <span class="modal-stat-item">语言：${escapeHtml(repo.language || "Mixed")}</span>
      <span class="modal-stat-item">★ ${repo.stargazers_count || 0}</span>
      <span class="modal-stat-item">⑂ ${repo.forks_count || 0}</span>
      <span class="modal-stat-item">更新：${pushed}</span>
    `;

    const cloneCmd = `git clone ${repo.clone_url || `https://github.com/${GITHUB_USER}/${repo.name}.git`}`;
    document.getElementById("modal-clone-cmd").textContent = cloneCmd;
    document.getElementById("modal-copy-clone").dataset.copy = cloneCmd;

    document.getElementById("modal-gh-link").href = repo.html_url;
    document.getElementById("modal-releases-link").href = `${repo.html_url}/releases`;

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function initModal() {
    const backdrop = document.getElementById("repo-modal");
    const closeBtn = document.getElementById("modal-close");
    const copyCloneBtn = document.getElementById("modal-copy-clone");
    if (!backdrop) return;

    const close = () => {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
    };

    closeBtn?.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) close();
    });
    copyCloneBtn?.addEventListener("click", () => copyText(copyCloneBtn.dataset.copy, "已复制 Clone 命令"));
  }

  /* ==================== 6. NAV, SCROLL SPY, DOCK & THEME ==================== */
  function initNavAndScroll() {
    const progressBar = document.getElementById("scroll-progress");
    const navIsland = document.querySelector(".nav-island");
    const scrollCue = document.querySelector(".scroll-cue");
    const navLinks = [...document.querySelectorAll(".nav-link")];
    const indicator = document.getElementById("nav-pill-indicator");
    const sections = navLinks.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);

    function moveNavIndicator(activeLink) {
      if (!activeLink || !indicator) return;
      indicator.style.width = `${activeLink.offsetWidth}px`;
      indicator.style.transform = `translate3d(${activeLink.offsetLeft}px, 0, 0)`;
    }

    let scrollRaf = 0;
    function updateOnScroll() {
      scrollRaf = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      navIsland?.classList.toggle("scrolled", window.scrollY > 36);
      scrollCue?.classList.toggle("is-hidden", window.scrollY > 70);

      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let currentId = sections[0]?.id || "hero";
      for (const sec of sections) {
        if (sec.offsetTop <= scrollMarker) currentId = sec.id;
      }

      navLinks.forEach((link) => {
        const isActive = link.dataset.section === currentId;
        link.classList.toggle("active", isActive);
        if (isActive) moveNavIndicator(link);
      });
    }

    function onScroll() {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(updateOnScroll);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    requestAnimationFrame(updateOnScroll);

    // Safe progressive reveal: only hides elements below the fold once IO is ready
    if ("IntersectionObserver" in window && !REDUCED_MOTION) {
      const reveals = [...document.querySelectorAll(".reveal-up")];
      const vh = window.innerHeight;
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.96) el.classList.add("is-visible");
      });
      document.documentElement.classList.add("js-reveal-ready");

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.02, rootMargin: "0px 0px 80px 0px" }
      );
      reveals.forEach((el) => {
        if (!el.classList.contains("is-visible")) io.observe(el);
      });
    }
  }

  function initDockMagnification() {
    const dock = document.getElementById("glass-dock");
    if (!dock || REDUCED_MOTION) return;
    const items = [...dock.querySelectorAll(".dock-item")];

    // Cache resting item centers once (zero getBoundingClientRect() during pointermove!)
    let centers = [];
    let targetX = null;
    let currentScales = items.map(() => 1);
    let dockRaf = 0;

    function measureCenters() {
      const dockRect = dock.getBoundingClientRect();
      centers = items.map((item) => dockRect.left + item.offsetLeft + item.offsetWidth * 0.5);
    }

    function stepDock() {
      dockRaf = 0;
      let moving = false;

      for (let i = 0; i < items.length; i++) {
        let targetScale = 1;
        if (targetX !== null) {
          const dist = Math.abs(targetX - centers[i]);
          if (dist < 118) {
            // Smooth cosine bell curve like real macOS Dock
            const wave = 0.5 * (1 + Math.cos((dist / 118) * Math.PI));
            targetScale = 1 + wave * 0.36;
          }
        }
        const diff = targetScale - currentScales[i];
        if (Math.abs(diff) > 0.002) {
          currentScales[i] += diff * 0.28;
          moving = true;
        } else {
          currentScales[i] = targetScale;
        }
        const s = currentScales[i];
        const lift = -((s - 1) / 0.36) * 8;
        items[i].style.transform =
          s === 1 ? "" : `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
      }

      if (moving) {
        dockRaf = requestAnimationFrame(stepDock);
      } else if (targetX === null) {
        dock.classList.remove("is-tracking");
      }
    }

    dock.addEventListener("pointerenter", (e) => {
      measureCenters();
      dock.classList.add("is-tracking");
      targetX = e.clientX;
      if (!dockRaf) dockRaf = requestAnimationFrame(stepDock);
    });

    dock.addEventListener(
      "pointermove",
      (e) => {
        if (!centers.length) measureCenters();
        targetX = e.clientX;
        if (!dockRaf) dockRaf = requestAnimationFrame(stepDock);
      },
      { passive: true }
    );

    dock.addEventListener("pointerleave", () => {
      targetX = null;
      if (!dockRaf) dockRaf = requestAnimationFrame(stepDock);
    });

    window.addEventListener("resize", () => {
      centers = [];
    }, { passive: true });
  }

  async function copyText(text, label = "已复制") {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label}：${text}`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`${label}：${text}`);
    }
  }

  function initThemeAndCopy(fxCtrl) {
    const themeBtn = document.getElementById("theme-cycle-btn");
    const dockThemeBtn = document.getElementById("dock-theme-btn");
    const themeLabel = document.getElementById("theme-label");
    const burstBtn = document.getElementById("fx-burst-btn");

    function cycleTheme(originEl) {
      currentThemeIdx = (currentThemeIdx + 1) % THEMES.length;
      const theme = THEMES[currentThemeIdx];
      document.documentElement.setAttribute("data-theme", theme.id);
      if (themeLabel) themeLabel.textContent = theme.label;

      if (originEl) {
        const r = originEl.getBoundingClientRect();
        fxCtrl.burst(r.left + r.width / 2, r.top + r.height / 2, 1.3);
      } else {
        fxCtrl.burst(window.innerWidth / 2, window.innerHeight / 2, 1.3);
      }
      showToast(`极光配色已切换：${theme.label}模式 ✦`);
    }

    themeBtn?.addEventListener("click", () => cycleTheme(themeBtn));
    dockThemeBtn?.addEventListener("click", () => cycleTheme(dockThemeBtn));

    burstBtn?.addEventListener("click", () => {
      const cx = window.innerWidth * 0.5;
      const cy = window.innerHeight * 0.42;
      fxCtrl.burst(cx, cy, 1.5);
      setTimeout(() => fxCtrl.burst(cx - 120, cy + 35, 1.05), 110);
      setTimeout(() => fxCtrl.burst(cx + 120, cy - 25, 1.05), 220);
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".copy-btn");
      if (!btn) return;
      copyText(btn.dataset.copy, "已复制邮箱");
    });

    const yearEl = document.getElementById("year-now");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ==================== SAFE BOOTSTRAP ==================== */
  function safeRun(fn) {
    try {
      return fn();
    } catch (err) {
      console.warn("[Homepage]", err);
      return null;
    }
  }

  function init() {
    const fxCtrl = safeRun(initFxEngine) || { burst: () => {} };
    safeRun(initMagnetic);
    safeRun(() => bindTiltCards(document));
    safeRun(initHeroScramble);
    safeRun(initGitHubSync);
    safeRun(initModal);
    safeRun(initNavAndScroll);
    safeRun(initDockMagnification);
    safeRun(() => initThemeAndCopy(fxCtrl));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
