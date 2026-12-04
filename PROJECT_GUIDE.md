# PROJECT_GUIDE

**Status: correction branch — source fixes applied; this branch still requires a fresh build and browser QA before merge. Earlier checkpoint 3 smoke-test notes describe the previous baseline, not these new changes.**

This guide is for whoever maintains the project next. For the public-facing overview, setup, and asset checklist, see `README.md`.

---

## Current correction branch

Branch: `fix/birthday-gress-dec-04`.

- Birthday date: 4 December 2010; celebration date: 4 December 2026.
- Balloon game now defines the missing upward-flight keyframes, uses a full-screen play state, adds a synthesized pop sound, and offers a next-section action after the round.
- Background music pauses on `visibilitychange`, `pagehide`, and `beforeunload`.
- Cake candles are positioned on the top surface and rendered as sixteen candles.
- Christmas scene uses an illustrated Jesus figure with a luminous face; snow remains part of the scene.
- The final share action generates a 1080 × 1350 PNG card using a randomly selected available gallery photo; if no photo file exists, it generates a designed fallback.
- Secret letter opening has a short synthesized sound effect.
- This branch has **not yet been build-tested or browser-tested**. Run `npm run build` and test Android Chrome before merging.

## 1. Stack

- React 18.3 + Vite 5.4
- Tailwind CSS 3.4 (custom palette, fonts, shadows, keyframes)
- Motion 14 (`motion/react`) for reveals, drawers, and page transitions
- Three.js 0.169 + `@react-three/fiber` 8 + `@react-three/drei` 9 for the cake
- `canvas-confetti` for celebration effects
- `lucide-react` icons
- No backend, database, analytics, or external API calls

---

## 2. Source map

| Path | Responsibility |
| ---- | -------------- |
| `src/App.jsx` | Enter/replay state, skip link, mounts all sections, wraps each in an `ErrorBoundary`, applies feature flags |
| `src/components/layout/Navigation.jsx` | Desktop pill nav, mobile drawer, active section tracking with rAF throttling, scroll progress, Escape close, body scroll lock |
| `src/components/layout/MusicPlayer.jsx` | Single `Audio` instance, loop, autostart after Enter, play/pause, mute, volume, hide/show, missing-file status, cleanup |
| `src/components/3d/BirthdayCake3D.jsx` | 3D cake scene; `ReadySignal` reports first frame; `webglcontextlost` reports failure |
| `src/components/ui/Lightbox.jsx` | Shared dialog with overlay, Escape, arrow keys, focus handling, scroll lock |
| `src/components/ui/Reveal.jsx` | In-view reveal animation that becomes instant under reduced motion |
| `src/components/ui/SectionHeading.jsx` | Consistent kicker/title/intro block |
| `src/components/ui/PhotoPlaceholder.jsx` | Designed stand-in for missing photos |
| `src/components/ui/FloatingHearts.jsx` | Decorative hearts, disabled under reduced motion |
| `src/components/ui/ErrorBoundary.jsx` | Keeps a broken section from blanking the whole site |
| `src/data/siteConfig.js` | All copy, recipient data, paths, music, mic, game, feature flags |
| `src/data/gallery.js` | Sixteen photo slots and their metadata |
| `src/data/verses.js` | Four exact Indonesian verse texts |
| `src/data/sections.js` | Navigation entries filtered by feature flags |
| `src/hooks/useMicrophoneBlow.js` | Secure-context check, session tokens, RMS level meter, sustained blow detection, cooldown, track cleanup |
| `src/sections/*.jsx` | The nine experiences |
| `src/styles/index.css` | Design tokens, shell/section spacing, buttons, chips, animations, reduced-motion overrides |
| `src/utils/confetti.js` | `burst`, `popBurst`, `celebrate`, `fireworks`; all no-op with reduced motion |
| `public/assets/` | Music (included), memories and poster (to add) |

---

## 3. Content and configuration

Everything personal is centralized:

- **Copy/dates/settings:** `src/data/siteConfig.js`
- **Photos:** `src/data/gallery.js`
- **Verses:** `src/data/verses.js`
- **Order/labels:** `src/data/sections.js`
- **Visibility:** `siteConfig.features` (`gallery`, `game`, `christmas`, `letter`, `poster`)
- **Microphone tuning:** `siteConfig.mic.threshold`, `siteConfig.mic.cooldownMs`
- **Game tuning:** duration, target score, storage key under `siteConfig.game`

The letter text and the four Indonesian verses were preserved from the project brief. Treat them as content, not lorem ipsum.

### Asset contract

| File | Notes |
| ---- | ----- |
| `public/assets/music/birthday-song.mp3` | Present. Loops. 2.4 MB. |
| `public/assets/images/memories/photo-01.webp` … `photo-16.webp` | Missing. Components show designed placeholders. |
| `public/assets/images/poster/gressia-birthday-poster.webp` | Missing. 1080 × 1350 (4:5). Placeholder shown. |

Placeholders are intentional. Do not replace personal photos or the poster with stock or AI-generated people.

---

## 4. Behaviour details

### Enter / replay

`App.jsx` renders the opening gate until `entered` is true. Replay clears `entered`, scrolls to the top, and remounts the gate. Section components unmount, which releases audio, microphone tracks, timers, observers, and animation frames.

### Music

- One `new Audio()` per `MusicPlayer` mount.
- `loop = true`, `preload = 'auto'`.
- With `siteConfig.music.autoplay === true` (default), `play()` is attempted immediately after mount. Because mount follows the Enter tap, this normally satisfies autoplay policy. Failure shows “Tap play to start the music”. Set it to `false` to require a manual play tap.
- The player is collapsed on screens under 640 px, but playback continues; the floating note button indicates playing.
- Hidden/missing file is reported through `role="status"` and never breaks the page.
- Unmount pauses, removes listeners, clears `src`, and calls `load()`.

### Cake

- `IntersectionObserver` starts the lazy 3D import only when the cake is near the viewport.
- Candles relight when the section re-enters view.
- Tap fallback is always available and is the only path tested in headless QA.
- WebGL context loss or a 12-second first-frame timeout swaps to the SVG cake.
- Low-power detection caps DPR and disables shadows/extra effects.

### Microphone

- Permission is requested only after an explicit button press.
- Requires a secure context.
- Level metering is throttled; a sustained loud input above threshold triggers the blow.
- Cooldown prevents repeated triggers.
- `getTracks().forEach(track => track.stop())` runs on stop, error, denied permission, and unmount.
- The UI states that audio is only analysed locally and never recorded.

### Balloon game

- 30-second round, tap-to-pop, spawn timers, live score, best score in `localStorage`.
- All timers are cleared on unmount and restart.
- Keyboard play is not implemented; the copy is honest about tap interaction.

### Lightboxes

- Dialog semantics, labelled by the viewer title.
- Escape closes; gallery uses arrow keys.
- Body scroll is locked while open and restored afterwards.
- Thumbnails are lazy-loaded; missing images fall back to designed placeholders.

---

## 5. Verification record

### Build

Passed with `npm run build` on the `/tmp/opencode/gressia-preview` copy (the sdcard mount is unreliable for `npm install`).

Latest bundle sizes:

| Asset | Raw | Gzip |
| ----- | --- | ---- |
| app JS | ~403 KB | ~131 KB |
| 3D chunk | ~843 KB | ~227 KB |
| CSS | ~41.7 KB | ~8.6 KB |

The 3D chunk is isolated and only fetched near the cake. A future optimization could replace the scene or split Three/drei further, but it is not required for correctness.

### Automated browser smoke test

Playwright + headless Chromium at a 390 × 844 base viewport:

- all sections mounted after Enter
- greeting open/close
- cake tap-to-blow and wish message
- gallery lightbox, ArrowRight, Escape
- balloon game start, score, 30 s result, replay
- four verse references present
- letter open/fold
- poster lightbox
- share feedback and replay flow
- music autostart, pause, resume, mute, hide/show
- mobile drawer navigation and active section
- overflow checks at 360/390/430/768/1280 px — all 0 px
- reduced-motion context — no page errors

WebGL under the headless software renderer produced shader/context-loss messages. The fallback path was verified; the actual 3D visuals were **not** verified in that environment.

### Not tested

Real Android/iOS hardware, real microphone input, audible speaker output, VoiceOver/TalkBack, keyboard-only traversal of every control, Firefox, desktop Safari, slow networks, low-end GPU rendering.

---

## 6. Known limitations and next steps

1. **Real-device QA** on the target Android phone: enter flow, nav drawer, music volume, mic permission allow/deny, cake frame rate, gallery touch targets.
2. **Add real photos and poster**, then update alt/caption text in `gallery.js`.
3. **Tune microphone** if speech or room noise triggers the candles too easily.
4. **Optional performance work**: measure real-device load; consider simplifying the 3D scene or replacing it with a static hero if the chunk is too heavy on low-end phones.
5. **Deployment** is deferred. Build output is static and deployable to Vercel, Netlify, or any static host when approved.

---

## 7. Environment notes

- Working directory: `/mnt/sdcard/Download/Project/gressia` (not a filesystem-friendly install target).
- Build/test copy: `/tmp/opencode/gressia-preview` with `node_modules`.
- Vite dev server used during QA: `http://localhost:5174/` (5173 was occupied).
- No browser binaries were originally present; Playwright Chromium was installed in `/tmp/opencode/qa` for QA only and is not a project dependency.
