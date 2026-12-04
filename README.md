# Gressia Birthday Wonderland

An interactive birthday site made for **Indriana Mika Gressia Siagian** — a soft, gummy, matcha-green little world with a 3D cake, a memory garden, a balloon game, Christmas blessings, a sealed letter, and a finale.

Built with React 18, Vite 5, Tailwind CSS 3.4, Motion, React Three Fiber, and `canvas-confetti`. There is no backend and no tracking.

---

## The nine sections

| # | Section | What it does |
| - | ------- | ------------ |
| 01 | Opening | Animated welcome gate. The site only starts after a tap. |
| 02 | Greeting card | Envelope opens into a personal note; closes again cleanly. |
| 03 | Birthday cake | Lazy-loaded 3D cake with sixteen candles. Blow with the microphone or use the tap fallback. Includes relight, wish state, confetti, and an SVG fallback when WebGL is unavailable. |
| 04 | Little memories | Sixteen photo slots, lazy images, keyboard-friendly lightbox with previous/next/Escape. Designed placeholders cover missing photos. |
| 05 | Gummy balloons | Thirty-second tap game, live score, local best score, win/lose messages, replay. |
| 06 | Christmas blessings | The four provided Indonesian verses, displayed exactly as written. |
| 07 | Secret letter | Sealed envelope that opens into the full letter and folds back. |
| 08 | Birthday artwork | 4:5 poster frame with a full-screen viewer and designed placeholder. |
| 09 | Final celebration | Confetti finale, share/copy link, and a replay button that returns to the opening. |

**Background music:** the supplied track is included at `public/assets/music/birthday-song.mp3`. One audio instance loops the track. Playback starts when the visitor taps **Enter** (a real user gesture), and the floating player provides play/pause, mute, volume, hide/show, and a missing-file message. Nothing plays on the opening screen before that tap. Set `siteConfig.music.autoplay` to `false` if you prefer a fully manual start.

**Navigation:** desktop pill navigation with active-section tracking and scroll progress; mobile drawer with the same links, Escape-to-close, and a locked page while open.

**Accessibility:** skip link, landmarks, labelled controls, visible focus styles, dialog semantics and focus handling in lightboxes, `aria-live` music status, and reduced-motion support for animation, smooth scrolling, and confetti.

---

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
npm run preview  # preview the production build
```

Requires Node 18+ and a modern browser. The microphone requires **HTTPS or localhost**.

> Sanity note from development: installing `node_modules` directly on some Android shared-storage mounts can fail with `ENOTEMPTY` or stalled downloads. If that happens, copy the project to internal storage (or a normal Linux filesystem), install there, and build. The app itself is portable.

---

## Personalize it

All copy, paths, game settings, and feature switches live in `src/data/`:

| File | Purpose |
| ---- | ------- |
| `src/data/siteConfig.js` | Names, dates, every section's copy, microphone threshold/cooldown, music path/title, feature flags |
| `src/data/gallery.js` | The sixteen photo entries (`src`, `alt`, `caption`) |
| `src/data/verses.js` | The four Indonesian verse texts — kept exact; edit only with care |
| `src/data/sections.js` | Navigation order and labels; hidden sections follow the feature flags |

To hide an optional section, set its flag to `false` in `siteConfig.features`. The matching section and navigation link are both removed.

### Assets to add

The site is deliberately honest about missing personal media rather than inventing it. Until real files exist, designed placeholders appear.

| Path | Required format | Status |
| ---- | --------------- | ------ |
| `public/assets/music/birthday-song.mp3` | MP3, looping background track | **Included** |
| `public/assets/images/memories/photo-01.webp` … `photo-16.webp` | WebP, one per memory slot | **Missing — placeholders shown** |
| `public/assets/images/poster/gressia-birthday-poster.webp` | 1080 × 1350 WebP (4:5) | **Missing — placeholder shown** |

Put the sixteen photos in the memories folder using exactly those filenames. Update `alt` and `caption` text in `gallery.js` so each memory is described meaningfully.

---

## Design system

- Palette: matcha `#A8C69F`, pistachio `#C9DDBB`, milk `#EDF3E5`, cream `#FFF4DC`, berry `#F5BFC1`, forest `#344B3B`
- Type: Fredoka (display), Nunito (body), Quicksand (labels)
- Soft shadows, gummy radii, floating hearts, restrained sparkle, and motion that respects `prefers-reduced-motion`
- Mobile-first: tested layouts from 360 px up, with safe-area padding for notches and home indicators

---

## Testing status (honest)

### ✅ Build-tested

`npm run build` completes successfully with Vite 5.4. Latest output:

- app JS: ~418 KB (136 KB gzip)
- 3D chunk: ~843 KB (227 KB gzip), loaded only when the cake enters view
- CSS: ~43.6 KB (9.1 KB gzip)

### ✅ Browser smoke-tested

Automated **headless Chromium** (Playwright) run on a production-like dev server covered:

- opening → enter → all eight content sections present
- greeting card open/close
- cake tap-to-blow and wish state
- gallery lightbox, arrow navigation, Escape close
- balloon game start, score increment, 30-second result, next section
- 16 gallery photos loading, lightbox slide transition, keyboard controls
- 4 exact Indonesian verses, secret letter, artwork lightbox
- greeting card PNG generation (1080 × 1350) from a random memory and download
- music starts at 0s after Enter, pauses on pagehide and replay
- mute, hide/show, and mobile drawer navigation with active state
- **no horizontal overflow at 360, 390, 430, 768, and 1280 px**
- reduced-motion context loads and interacts without page errors

### ⚠️ Not yet verified on real hardware

- Android Chrome and iOS Safari on physical phones
- actual microphone permission flow and blow sensitivity in a real room
- audible volume/loudness of the included MP3 on device speakers
- screen-reader announcements (VoiceOver/TalkBack) and full keyboard-only traversal
- Firefox and desktop Safari
- visual rendering of the 3D cake on a real GPU (the headless software renderer lost its WebGL context; the 2D fallback was verified instead)
- slow-network and low-end-device performance

Please complete a manual pass on the target Android phone before sharing widely.

---

## Known limitations

- Microphone blow detection is loudness-based; loud speech or wind can trigger it. Tune `siteConfig.mic.threshold` and `cooldownMs`.
- Browsers may block audio autoplay even after navigation. If that happens, the player shows **“Tap play to start the music”**; use the play button.
- On screens narrower than 640 px the music player starts collapsed into a single music button to keep the reading area clear. Music still plays; tap the note button to open the controls.
- The 3D scene is intentionally heavy but isolated behind a lazy import. Weak GPUs fall back to the SVG cake after a context loss or a 12-second first-frame timeout.
- Gallery and poster placeholders remain until real files are added.

---

## Project structure

```text
src/
  App.jsx                     sections, error boundaries, enter/replay flow
  components/
    3d/BirthdayCake3D.jsx     React Three Fiber cake
    layout/                   Navigation, MusicPlayer
    ui/                       Reveal, SectionHeading, Lightbox, PhotoPlaceholder, FloatingHearts, ErrorBoundary
  data/                       siteConfig, gallery, verses, sections
  hooks/useMicrophoneBlow.js  permission, level metering, cooldown, cleanup
  sections/                   the nine sections
  styles/index.css            tokens, layout, controls, reduced-motion rules
  utils/confetti.js           burst / popBurst / celebrate / fireworks
public/assets/                music now; photos and poster to be added
```

`motion-audits/` contains the earlier motion-design audit report, kept as design documentation.

---

## Deploy ke Vercel

Repository: `https://github.com/RielAkuonza99/BirthdayGress.git` (branch `main`).

1. Buka <https://vercel.com/new>, pilih **Import Git Repository**, lalu pilih `RielAkuonza99/BirthdayGress`.
2. Biarkan pengaturan default:
   - Framework Preset: **Vite**
   - Root Directory: `./`
   - Install Command: `npm ci`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Node.js: **20.x**
3. Tidak ada environment variable yang wajib diisi. Klik **Deploy**.
4. Setelah deploy, uji di HP sungguhan: musik dari detik 0, 16 foto, game balon, mikrofon, surat, artwork, dan unduh kartu ucapan.

Panduan lengkap dan catatan keamanan token ada di `FIXES_AND_DEPLOY.md`. Jangan commit `.env` files; `.gitignore` sudah mengabaikannya.
