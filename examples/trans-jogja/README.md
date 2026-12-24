# Trans Jogja • Busnya kapan? Haltenya ramai?
[Beranda](../../README.md) · [MP4 vertikal](materi/Trans-Jogja-Logo-9x16.mp4) · [MP4 horizontal](materi/Trans-Jogja-Logo-16x9.mp4) · [Storyboard](materi/Storyboard-Trans-Jogja.pdf) · [Panduan adegan](SKILL.md)

![Pratinjau kampanye](materi/Pratinjau-Logo.png)

Folder [materi](materi/) memuat dua MP4, storyboard, sampul, peta, dan caption. [VO.txt](VO.txt) berisi naskah opsional untuk suara perempuan muda yang ceria. Uji durasinya saat merekam. Video memakai SFX saja.


Video promosi 22 detik. Sasaran penonton adalah penumpang yang turun di Stasiun Yogyakarta dan melanjutkan perjalanan dengan Trans Jogja. Teks dan efek suara menyampaikan cerita tanpa narasi.

## Edit lewat Claude Code atau Codex

Dari akar repo, minta agent menyalin contoh ke projects/tj-v2 dan mengikuti [petunjuk revisi](PROMPT.txt). Jika hanya membuka folder examples/trans-jogja, jadikan salinannya sebagai proyek. Panduan lokal bernama trans-jogja-motion tersedia di .claude/skills dan .agents/skills. Jika aplikasi menyembunyikan folder bertitik, berikan isi file SKILL.md kepada asisten. File PROMPT.txt berisi contoh perintah.

## Render lokal

Dari akar repo, jalankan `npm ci`, `npm run frames:tj`, lalu `npm run render:tj`. Gunakan Node.js 20 atau lebih baru, npm, dan FFmpeg dengan encoder libx264 serta AAC di PATH.

Jika folder contoh berdiri sendiri, jalankan perintah berikut di folder tersebut.

    npm install
    npm run frames
    npm run vertical
    npm run horizontal

npm run frames menghasilkan delapan gambar PNG vertikal untuk meninjau adegan. npm run render menjalankan kedua render video. Output default adalah Trans-Jogja-Logo-9x16.mp4 dan Trans-Jogja-Logo-16x9.mp4, 60 fps, H.264 dan AAC. Render berulang menimpa nama output yang sama. Pindahkan hasil sebelumnya atau pilih nama lain dengan variabel OUTPUT. Untuk pratinjau cepat di macOS atau Linux, jalankan perintah berikut.

    SCALE=0.5 FPS=24 OUTPUT=preview.mp4 node motion.cjs --vertical

## Bagian yang bisa diubah

| Waktu | Fungsi di [motion.cjs](motion.cjs) | Apa yang diubah |
| --- | --- | --- |
| 0–2 detik | `intro` | Pertanyaan pembuka |
| 2–4,7 detik | `phone`, `phoneMap` | Ponsel, bus dan judul |
| 4,7–8,2 detik | `search` | Ketikan, nama halte dan interaksi |
| 8,2–10,8 detik | `route`, `mapCamera` | Gerak bus dan posisi kamera |
| 10,8–14,6 detik | `arrivals` | Estimasi dan pertanyaan kedua |
| 14,6–19,5 detik | `feature`, `snapshot`, `still` | Halte Snapshot dan interval foto |
| 19,5–22 detik | `end`, `partnerCredits` | Ajakan dan logo mitra |

## Penggantian materi

- motion.cjs mengatur teks, bentuk, palet, semua animasi dan waktu. File ini menggunakan Canvas melalui @napi-rs/canvas.
- assets/transjogja.png dan assets/bus.png berasal dari materi Trans Jogja pada halaman 30 dan 1 presentasi kampanye. Konfirmasi hak publikasi sebelum menyebarluaskan materi.
- Halte Snapshot, interval 10 detik, jalur 1B, 3B, 8, L-1 dan contoh waktu tiba merujuk pada gambar kampanye yang dibagikan. Posisi bus serta peta dibuat untuk menjelaskan konsep. Antarmuka disederhanakan.
- Opsional, tambahkan foto yang disetujui sebagai assets/snapshot.png. Aplikasi akan menggunakannya otomatis saat render. Gunakan foto tanpa data pribadi yang dapat dikenali. Rasio bidang foto 486 x 219. Sinkronkan indikator kepadatan di fungsi snapshot dengan foto.
- sfx.wav adalah campuran efek suara orisinal untuk animasi ini. Efek dihasilkan dengan Sound lalu disunting dan disinkronkan. Tidak ada musik, suara narator, atau audio dari video TikTok.
- Font Plus Jakarta Sans disertakan dengan lisensi di fonts/OFL.txt.
- Referensi gerak berupa video “Simple motion graphic for gojek” oleh @raihanvisuals di https://vt.tiktok.com/ZSGKsjJAL/. Tidak ada bingkai video tersebut dalam proyek.


## Peta dan adegan Halte Snapshot

Layar ponsel dan peta utama menggunakan data yang sama di assets/peta.json. Sumber serta lisensi peta ada di assets/ATRIBUSI-PETA.txt. Utara di atas. Tugu Jogja berada di timur laut Stasiun Tugu. Shelter Intermoda berada di sisi barat daya stasiun. Ikon bus mengikuti contoh segmen masuk rute 1B lewat Jalan Pasar Kembang.

File assets/ilustrasi-halte.png merupakan ilustrasi AI untuk Halte Snapshot. Animasi memberi label ILUSTRASI pada gambar ini. Contoh kepadatan dan estimasi kedatangan mengikuti materi kampanye dan tidak terhubung ke data langsung. Foto asli dapat menggantikan ilustrasi melalui mekanisme snapshot.png di atas.

CAPTION.txt berisi teks pendamping video. Jika mengunggah, sertakan kredit peta © OpenStreetMap contributors, https://www.openstreetmap.org/copyright.

## Logo dan penempatan

- Detik 0–3 tetap tanpa watermark. Setelah HP muncul, watermark masuk perlahan dari detik 3,00 sampai 3,28 di tengah atas. Urutan kiri ke kanan adalah PT AMI, simbol Trans Jogja, lalu NGI.
- Watermark menghilang saat transisi ke penutup pada detik 19,10–19,32. Logo lengkap Trans Jogja tetap di bagian utama. PT AMI dan NGI muncul di tengah bawah pada detik 20,03–20,37 dan bertahan hingga selesai.
- Fungsi makeBrandRow, watermark, dan partnerCredits di motion.cjs mengatur ukuran, posisi, dan waktu. Fungsi symbol memakai bidang 220 × 220 piksel dari logo asli Trans Jogja. Salinan ikonnya ada di assets/ikon-transjogja.png.
- Bentuk PT AMI dan NGI ditelusuri ulang sebagai SVG dari kedua gambar yang diberikan. Untuk menggantinya dengan berkas vektor master, gunakan assets/pt-ami.svg dan assets/ngi.svg dengan kanvas transparan yang pas dengan batas logo. Periksa tampilan logo setelah render.
