# Motion Graphic Skills

Buat video promosi, tutorial, pengumuman, atau infografik dari satu brief. Tujuh skill memandu agent dari penulisan naskah sampai pengecekan MP4. **Trans Jogja** memperlihatkan animasi aplikasi dengan peta dan SFX. **Fokus** menunjukkan cara membuat video edukasi dengan mengganti teks dan warna lewat JSON.

![Empat cuplikan video asli. Dua di kiri memperlihatkan aplikasi Trans Jogja dan Halte Snapshot. Dua di kanan memperlihatkan tips belajar dan ilustrasi pengatur waktu.](docs/screenshots/contoh.jpg)

**Tonton contoh** · [Trans Jogja vertikal](examples/trans-jogja/materi/Trans-Jogja-Logo-9x16.mp4) · [Trans Jogja horizontal](examples/trans-jogja/materi/Trans-Jogja-Logo-16x9.mp4) · [Fokus 12 detik](examples/fokus/materi/fokus-9x16.mp4) · [Storyboard PDF](examples/trans-jogja/materi/Storyboard-Trans-Jogja.pdf)

## Gunakan $motion di chat baru

Buka akar repo di Codex dan ketik `$motion Buat infografis dari PDF terlampir.` Di Claude Code gunakan `/motion`. Jika pintasan belum muncul, minta agent membaca [skill motion](skills/motion/SKILL.md). Preset awalnya 45 detik, 1080 × 1920, 60 fps dengan SFX. Untuk instalasi Python dan uji demo 3 detik, ikuti [panduan Motion Kit](motion-kit/README.md). Alur `$motion-studio` tetap tersedia.

## Coba dengan satu prompt

1. Pilih **Code → Download ZIP** lalu ekstrak, atau gunakan perintah `git clone` di bawah.
2. Buka **folder utama** yang memuat `AGENTS.md` di Codex, Claude Code, atau agent lain yang bisa membaca berkas dan menjalankan perintah. Jika memakai agent cloud, pilih repositori ini sebagai ruang kerja.
3. Tempel prompt ini. Ganti bagian topik, durasi, dan format sesuai kebutuhan.

```text
Baca AGENTS.md dan gunakan motion-studio.
Buat video edukasi 12 detik tentang cara menyiapkan tas sekolah.
Pakai gaya Fokus, warna biru dan kuning. Buat empat adegan vertikal
9:16, tanpa suara. Simpan proyek baru dengan nama tas-sekolah.
Siapkan dependensi jika perlu, render, periksa hasil, lalu berikan
MP4, empat cuplikan PNG, caption dan naskah VO terpisah.
```

Agent akan menulis brief di `projects/tas-sekolah/`. Untuk template Fokus, hasil video ada di `out/tas-sekolah/tas-sekolah-9x16.mp4`. Jika memakai agent yang hanya bisa membalas teks, gunakan hasil naskahnya untuk mengisi [template](examples/fokus/brief.json) dan jalankan render lokal.

| Lingkungan | Cara memulai |
| --- | --- |
| Codex | Buka akar repo. Sebut `$motion-studio` atau gunakan prompt di atas. |
| Claude Code | Jalankan dari akar repo. Coba `/motion-studio` diikuti brief. |
| Agent lain | Minta agent membaca [AGENTS.md](AGENTS.md), lalu [motion-studio](skills/motion-studio/SKILL.md). |
| Tanpa agent | Ubah [brief.json](examples/fokus/brief.json) lewat salinan lokal. Ikuti [langkah render](docs/mulai.md). |

[Prompt siap salin untuk 6 kebutuhan](docs/prompt.md) · [Panduan agent](docs/agent.md) · [Solusi kendala](docs/kendala.md)

## Render sendiri

Siapkan **Node.js 20+**, npm, FFmpeg dengan libx264 dan AAC, serta ffprobe. Instalasi pertama memerlukan akses npm. Setelah itu kedua contoh bisa dirender lokal tanpa API key.

```sh
git clone https://github.com/garulangit/transjogja-motion-graphic-skills.git
cd transjogja-motion-graphic-skills
npm ci
npm run doctor
npm run preview
```

Buka `out/fokus/fokus-9x16-preview.mp4`. Untuk membuat versi final, pilih salah satu perintah berikut dari folder utama.

| Perintah | Hasil |
| --- | --- |
| `npm run render` | Fokus 1080 × 1920, 30 fps, senyap |
| `npm run render -- --format 16:9` | Fokus 1920 × 1080 |
| `npm run render -- --format 1:1` | Fokus 1080 × 1080 |
| `npm run frames:tj` | 8 PNG vertikal di `examples/trans-jogja/` |
| `npm run render:tj` | 2 MP4 Trans Jogja di `examples/trans-jogja/`, 22 detik, 60 fps, SFX |
| `npm run check` | Cek salinan skill, tautan lokal, sintaks dan 22 gambar uji |
| `npm run verify` | Periksa dan dekode tiga MP4 contoh di folder `materi/` |
| `npm run verify -- out/fokus/fokus-9x16.mp4` | Periksa MP4 hasil render sendiri |

## Pilih contoh yang cocok

### Fokus · edukasi dan infografik

![Empat adegan Fokus, dari pembuka hingga jeda belajar.](docs/screenshots/fokus.jpg)

Ubah judul, durasi, angka, ikon, warna, dan rasio melalui satu file. Untuk ilustrasi atau animasi baru, agent bisa mengembangkan fungsi `art()` di salinan proyek.

[Referensi JSON](examples/fokus/README.md) · [File konfigurasi](examples/fokus/brief.json) · [Kode animasi](examples/fokus/motion.cjs)

### Trans Jogja · demo aplikasi

![Cuplikan horizontal aplikasi, peta Stasiun Tugu, Halte Snapshot, dan penutup dengan dua logo mitra.](docs/screenshots/trans-jogja.jpg)

Pelajari transisi ponsel ke pencarian, gerak bus di peta, watermark, dan efek rana. UI disederhanakan, posisi dan estimasi bus berupa simulasi, dan foto halte berlabel **ILUSTRASI**. Naskah VO tersedia terpisah. Peta © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

[Panduan edit](examples/trans-jogja/README.md) · [Materi kampanye](examples/trans-jogja/materi/) · [Naskah VO](examples/trans-jogja/VO.txt) · [SFX](examples/trans-jogja/sfx.wav)

## Tujuh skill di dalam repo

| Skill | Tugas | Hasil |
| --- | --- | --- |
| [motion](skills/motion/SKILL.md) | Mengolah brief, dokumen atau repo dengan preset Motion Kit | Satu MP4 dengan SFX |
| [motion-studio](skills/motion-studio/SKILL.md) | Memilih alur kerja sesuai brief | Folder proyek dan urutan produksi |
| [motion-brief](skills/motion-brief/SKILL.md) | Menentukan cerita dan durasi | Storyboard bertanda waktu dan caption |
| [motion-design](skills/motion-design/SKILL.md) | Menata teks, ilustrasi, logo, dan warna | Arahan visual untuk setiap ukuran |
| [motion-render](skills/motion-render/SKILL.md) | Menggerakkan objek dan mengekspor video | Canvas, PNG, dan MP4 |
| [motion-audio](skills/motion-audio/SKILL.md) | Menyusun narasi dan menyelaraskan efek | Naskah VO, petunjuk waktu dan audio bila tersedia |
| [motion-check](skills/motion-check/SKILL.md) | Meninjau gambar dan memeriksa video | Laporan pengujian dan berkas final |

Skill berisi instruksi kerja. Agent menulis atau menyesuaikan kode saat brief membutuhkan adegan di luar template. Rekaman nyata, foto produk, dan suara baru memerlukan bahan atau alat yang tersedia di lingkungan agent.

[Kontribusi dan pengujian](CONTRIBUTING.md) · [Sumber dan hak penggunaan aset](docs/aset.md)
