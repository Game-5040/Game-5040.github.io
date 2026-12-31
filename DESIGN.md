# Design System: Shang · Silksong

## Visual World
Authentic *Hollow Knight: Silksong* in-game Menu Theme shell using 5 official Team Cherry menu style wallpapers (`丝之歌` / `圣歌城堡` / `摇篮圣所` / `深渊` / `地表`) paired with lightweight theme-matched ambient particles, official transparent game sprites (Hornet, Sherma, Shakra, Bell Beast, Crests, Tools, Rosaries, Shell Shards, and Hunter's March / Bellhart Benches), playful interactive easter eggs, and a pure zero-caption 35mm film photography gallery. Zero audio.

## Color Tokens
- **Void Ground**: `#070609` (`--void`)
- **Smoky Ink Veil**: `rgba(11, 10, 14, 0.84)` (`--veil`), `rgba(7, 6, 10, 0.94)` (`--veil-deep`)
- **Bone Ivory Ink**: `#f3efe6` (`--ivory`), secondary `rgba(243, 239, 230, 0.78)`, muted `rgba(226, 218, 202, 0.56)`
- **Silk Hairlines**: `rgba(243, 239, 230, 0.22)` (`--silk-line`), active `rgba(243, 239, 230, 0.52)`
- **Menu Theme Accents**:
  - `silksong`: `#c92a38` / `#e34250`
  - `citadel`: `#c99d54` / `#e8c37e`
  - `cradle`: `#9faad6` / `#cdd5f6`
  - `abyss`: `#8e8b99` / `#cfccd8`
  - `surface`: `#6899b8` / `#97c4e0`

## Typography
- **Display**: Self-hosted `Cinzel` (`assets/fonts/cinzel-latin*.woff2`) + `Songti SC` / `STSong` / `Noto Serif SC`.
- **Body**: `PingFang SC` / `Hiragino Sans GB` / system sans.
- **Data & Code**: `SF Mono` / `Menlo` with `tabular-nums`.

## Key Features
- **Clean Header & Official Dialogue Box Ornament**: Enlarged avatar-only brand mark (zero HUD counters) and official Hornet dialogue box top ornament (`hornet-dialogue-top.png`) across all headers.
- **Bilingual Chinese / English + Silent Bug-Tongue Easter Egg**: One-click `EN` / `中文` switcher in the top header; clicking 3 times rapidly unlocks silent Pharloom Bug-Tongue mode.
- **5 Official Menu Theme Wallpapers + Ambient Particle Canvas**: 36fps-paced `O(N)` particles (zero `shadowBlur`, auto-pauses when tab hidden) with a calm static Hornet in the bottom-left corner of Home.
- **Custom Project Categories & Per-Project NPC + Area Backdrop**: Live `@Game-5040` GitHub Hunter's Journal filtered by custom domain categories (`assets/data/projects-meta.json`: `黑苹果 / 机械臂 / 其他`), each entry displaying its own Silksong NPC (`lace-idle.gif`, `garmond-zaza.gif`, and clean transparent PNGs) and region backdrop.
- **Minimal Photography Gallery with Time & Device Filters**: Dedicated `#gallery` page with minimal Time & Device filter bar, zero-caption photo grid, and darkroom lightbox (`01 / 12 · 2025 · Minolta X-700`).
- **Companion Local Visual Studio** (`../homepage-studio/`): Zero-dependency macOS local manager for project categorization, batch photo upload/compression/EXIF tagging, and one-click GitHub Pages publish.
