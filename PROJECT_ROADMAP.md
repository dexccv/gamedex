# ANALISIS PROYEK & ROADMAP: SLOT GAME

**Tanggal Analisis:** 27 Desember 2025
**Tipe Proyek:** Javascript NxN Slot Game
**Status Saat Ini:** Migrasi Vite & Implementasi Fitur (In Progress)

---

## 1. Rekomendasi Pembaruan Teknis (Technical Stack)

Saat ini proyek hanya menggunakan `http-server`. Untuk meningkatkan pengalaman *developer* (DX) dan performa aplikasi, disarankan melakukan migrasi berikut:

### A. Migrasi ke Modern Bundler (Vite)
*   **Mengapa:** `http-server` bagus untuk file statis sederhana, tetapi **Vite** menawarkan *Hot Module Replacement (HMR)* (perubahan kode langsung terlihat tanpa refresh), optimasi build produksi, dan dukungan plugin yang luas.
*   **Tindakan:**
    *   Install Vite: `npm create vite@latest .`
    *   Ganti script `serve` menjadi `dev` milik Vite.

### B. Implementasi TypeScript
*   **Mengapa:** Game logic (perhitungan slot, RNG, matriks NxN) sangat rentan terhadap bug tipe data. TypeScript akan mencegah error seperti `undefined is not a function` saat coding.
*   **Tindakan:** Rename file `.js` menjadi `.ts` dan tambahkan `tsconfig.json`.

### C. Code Quality (Linter)
*   **Mengapa:** Anda sudah punya `Prettier` (formatter), tapi belum ada Linter. Linter menangkap potensi bug logika, bukan hanya gaya penulisan.
*   **Tindakan:** Install **ESLint**.
    *   `npm init @eslint/config`

### D. Testing Framework
*   **Mengapa:** Bagaimana Anda memastikan logika kemenangan slot (paylines) benar? Testing manual itu lambat dan rawan terlewat.
*   **Tindakan:** Install **Vitest** (jika pakai Vite) atau **Jest**. Buat unit test untuk fungsi kalkulasi kemenangan.

---

## 2. Rekomendasi Fitur Game (Gameplay & UX)

Untuk membuat game slot lebih menarik dan "juicy" (istilah game dev untuk *feel* yang enak):

### A. Visual & Animasi
*   **Library:** Pertimbangkan menggunakan **PixiJS** atau **Phaser** jika manipulasi DOM terasa lambat. Jika tetap ingin DOM, gunakan **GSAP** untuk animasi *spinning* yang halus.
*   **Efek:** Tambahkan partikel saat menang (confetti) dan efek *shake* pada layar saat "Big Win".

### B. Audio (Sound Design)
*   **Library:** Gunakan **Howler.js** untuk manajemen audio.
*   **Fitur:**
    *   Suara putaran (spinning sound).
    *   Suara berhenti reel (reel stop).
    *   Fanfare kemenangan.
    *   Tombol Mute/Unmute.

### C. Logika Permainan
*   **Fairness:** Pastikan RNG (Random Number Generator) tidak bias.
*   **Persistence:** Simpan saldo koin pemain di `localStorage` agar saat browser di-refresh, uang mereka tidak hilang.
*   **Configurable NxN:** Buat UI di mana user bisa memilih ukuran grid (3x3, 5x5) sesuai deskripsi proyek "NxN".

### D. Mekanisme Slot Lanjutan (Advanced Mechanics)
*   **Wild & Scatter Symbols:** Implementasikan simbol 'Wild' (pengganti simbol lain) dan 'Scatter' (pemicu bonus dimanapun posisinya).
*   **Free Spins Mode:** Fitur klasik di mana pemain mendapatkan putaran gratis, seringkali dengan multiplier kemenangan (misal 2x atau 3x).
*   **Cascading Reels:** Simbol yang menang meledak/hilang, dan simbol baru jatuh dari atas mengisi kekosongan (memberikan peluang menang beruntun dalam satu spin).

### E. Retensi Pemain (Gamification)
*   **Daily Login Bonus:** Berikan koin gratis setiap 24 jam untuk mendorong pemain kembali.
*   **Leveling System:** Berikan XP setiap kali spin. Saat level naik, buka fitur baru atau berikan bonus koin.
*   **Achievements:** Lencana untuk pencapaian tertentu, misal "Big Win Pertama" atau "1000 Spin".

### F. Utilitas & Analitik
*   **Spin History:** Tampilkan log 10-20 putaran terakhir (taruhan, hasil, kemenangan) agar pemain bisa melacak permainan mereka.
*   **RTP (Return to Player) Stats:** Tampilkan statistik persentase kemenangan pemain secara real-time di dashboard info.
*   **Responsive Mobile UI:** Pastikan tombol spin mudah dijangkau ibu jari pada layar ponsel (mobile-first design).

---

## 3. Struktur Folder yang Disarankan

Hindari menaruh semua file di root. Gunakan struktur berikut:

```text
root/
├── public/             # Aset statis (gambar, suara)
├── src/
│   ├── assets/         # Aset yang perlu diproses bundler
│   ├── core/           # Logika murni (RNG, Payline Calculator)
│   ├── components/     # UI Components (Reel, Button, ScoreBoard)
│   ├── utils/          # Helper functions
│   ├── main.ts         # Entry point
│   └── style.css
├── tests/              # Unit testing
├── package.json
└── README.md
```

## 4. Langkah Selanjutnya (Action Plan)
1.  Setup **Vite** dan pindahkan kode yang ada ke folder `src`.
2.  Buat fungsi terpisah untuk logika "Check Win" dan tulis Unit Test untuk itu.
3.  Implementasikan sistem audio sederhana.

---

## 5. Panduan Deployment (Pterodactyl)

Agar game dapat diakses oleh teman melalui panel Pterodactyl:

1.  **Update Package.json:** Pastikan script `start` menggunakan port dinamis: `"start": "npx http-server . -c-1 -p $SERVER_PORT"`.
2.  **Pilih Egg:** Gunakan **Node.js (Generic)** pada pengaturan server.
3.  **Startup Command:** Set perintah startup menjadi `npm start`.
4.  **Install Dependencies:** Panel biasanya otomatis menjalankan `npm install`. Jika tidak, ketik `npm install` di Console panel sebelum menyalakan server.
5.  **Akses:** Gunakan IP dan Port yang diberikan oleh panel untuk membuka game.

---

## 6. Konfigurasi Domain & Hosting Gratis

Jika Anda tidak ingin membeli domain, berikut adalah opsi gratis terbaik:

### Opsi A: Hosting Statis (Rekomendasi Terbaik & 100% Gratis)
Karena game ini hanya berisi file statis (HTML/JS/CSS), Anda sebenarnya **tidak wajib** menggunakan Pterodactyl. Layanan ini memberikan domain bersih (tanpa port) dan SSL otomatis.

1.  **Vercel / Netlify:**
    *   Upload kode ke GitHub.
    *   Login ke Vercel atau Netlify menggunakan akun GitHub.
    *   Import repository `slot-game` Anda.
    *   **Hasil:** Game langsung aktif di `nama-game.vercel.app` (Tanpa port, HTTPS aktif, Gratis).

### Opsi B: Menggunakan Layanan DNS Gratis (Untuk Pterodactyl)
Jika Anda tetap ingin menggunakan server Pterodactyl:

1.  **DuckDNS / No-IP:**
    *   Daftar di DuckDNS atau No-IP.
    *   Buat hostname, misal: `slot-gacor.duckdns.org`.
    *   Arahkan ke **IP Address** server Pterodactyl Anda.
2.  **Akses:**
    *   Anda tetap harus mengetik port di belakang domain.
    *   Contoh: `slot-gacor.duckdns.org:12345`.

---

## 7. Log Implementasi Terkini (Executed Updates)

Berikut adalah daftar fitur dan perubahan teknis yang telah dieksekusi:

*   **Migrasi Build Tool:**
    *   [x] Menambahkan `vite` sebagai development server dan bundler.
    *   [x] Membuat `vite.config.js`.
    *   [x] Update script `package.json` (`dev`, `build`, `preview`).
*   **Fitur Gameplay Baru:**
    *   [x] **SlotMechanics.js:** Logika inti baru mendukung simbol *Wild* dan *Scatter*.
    *   [x] **DailyBonus.js:** Sistem bonus harian berbasis `localStorage`.
    *   [x] **AudioManager.js:** Integrasi library `howler` untuk manajemen suara.
*   **Dokumentasi:**
    *   [x] Update `README.md` dengan panduan deployment.
    *   [x] Menambahkan panduan Pterodactyl & Domain di Roadmap.