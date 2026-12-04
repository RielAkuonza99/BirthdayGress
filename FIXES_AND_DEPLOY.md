# Catatan Perbaikan & Deploy BirthdayGress

## Perbaikan terakhir

- **Tanggal diperbaiki** menjadi **4 Desember 2010** (tanggal lahir) dan **4 Desember 2026** (perayaan). Semua teks tanggal di UI memakai format `4 Desember 2026`.
- ZIP terbaru dari pemilik proyek dipakai sebagai dasar kode, lalu disesuaikan: terjemahan sisa, perbaikan pemutar musik, dan perbaikan tombol kue.
- Tombol **Skip Intro** dihapus. Lagu mulai dari **0 detik** setelah tombol **Masuk ke Dunia Gress** ditekan.
- Lagu dijeda otomatis saat tab tersembunyi, halaman ditutup (`pagehide`/`beforeunload`), atau tombol **Balik ke awal** ditekan.
- 16 foto kenangan asli dan artwork spesial pemilik proyek tetap dipakai tanpa diubah.
- Mini game berjalan **full screen**, balon melayang naik dengan ayunan, ada SFX `pop`, dan tombol **Lanjut ke Berkat Natal** setelah permainan.
- Surat dan kartu ucapan punya SFX pembuka, kartu ucapan PNG 1080 × 1350 dibuat dari satu foto acak, bisa disimpan atau dibagikan lewat menu berbagi HP.
- Empat ayat tetap memakai redaksi bahasa Indonesia yang diberikan.

## Pemeriksaan yang sudah dilakukan

- `npm ci` / `npm install` dan `npm run build` **berhasil** (Vite 5.4).
- Uji browser otomatis (Chromium headless, Playwright) **berhasil** untuk:
  - pembuka → masuk → delapan bagian konten,
  - musik mulai dari 0 detik, jeda saat `pagehide`, sembunyi/tampil pemutar,
  - kartu ucapan, kue + tiup, lightbox galeri (16 foto termuat), keyboard Escape/panah,
  - game balon full screen, skor, hasil, lanjut ke bagian Natal,
  - empat ayat, surat, artwork, kartu ucapan + unduh PNG 1080 × 1350, replay,
  - navigasi mobile/desktop dan reduced motion,
  - **tidak ada overflow horizontal** di 360, 390, 430, 768, dan 1280 px.
- Catatan: 3D cake tidak diverifikasi visualnya di renderer perangkat lunak headless (WebGL context loss); fallback SVG sudah terverifikasi. SFX/Web Audio tidak bisa dinilai dari audio output di lingkungan headless.
- **Belum diuji** di HP fisik (Android/iOS), mikrofon asli, dan speaker asli. Silakan cek manual setelah deploy.

## Deploy ke Vercel

1. Push branch `main` ke GitHub sampai repository berisi commit terbaru.
2. Buka <https://vercel.com/new> dan **Import Git Repository**.
3. Pilih repository `RielAkuonza99/BirthdayGress`.
4. Biarkan pengaturan berikut (biasanya terdeteksi otomatis):
   - **Framework Preset:** Vite
   - **Root Directory:** `./`
   - **Install Command:** `npm ci`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Node.js Version:** 20.x
5. Tidak perlu environment variable. Klik **Deploy**.
6. Setelah selesai, buka URL Vercel di HP dan uji: tombol masuk + musik, 16 foto, game balon, surat, artwork, dan unduh/bagikan kartu ucapan.

## Keamanan token

Token GitHub yang pernah dipakai untuk push sebaiknya **dicabut dan dibuat ulang** setelah deploy selesai, karena sudah tampil di percakapan. Simpan token baru hanya di GitHub Secrets/credential helper, jangan di source code.
