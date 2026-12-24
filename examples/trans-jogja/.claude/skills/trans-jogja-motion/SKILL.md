---
name: trans-jogja-motion
description: Edit dan render video aplikasi Trans Jogja berdurasi 22 detik. Gunakan untuk mengubah copy, antarmuka, rute, timing SFX, serta pengenalan Pantau CCTV Shelter Intermoda pada proyek ini.
---

# Motion graphic Trans Jogja

Baca README.md dan motion.cjs di akar proyek. Gunakan bahasa Indonesia yang singkat dan akrab. Pertahankan adegan penutup tentang Halte Snapshot kecuali pemilik proyek mengubah konsep. Jangan menyebut video langsung. Materi kampanye menunjukkan foto CCTV yang diperbarui setiap 10 detik di Shelter Intermoda Stasiun Yogyakarta.

## Peta adegan

| Detik | Fungsi | Target |
|---|---|---|
| 0–2 | intro | Tampilkan “Turun di Stasiun Yogyakarta?” dalam tiga bagian. |
| 2–4,7 | phone | Munculkan logo, ponsel, dan armada. |
| 4,7–8,2 | search | Ketik Intermoda, perbesar pilihan halte saat klik. |
| 8,2–10,8 | route | Gerakkan bus menuju Intermoda lewat Jl. Pasar Kembang. Tugu Jogja berada di timur laut Stasiun Tugu. |
| 10,8–14,6 | arrivals | Tampilkan estimasi lalu beri jeda untuk “Kalau haltenya, ramai nggak?” |
| 14,6–19,5 | feature, snapshot, still | Perlihatkan nama fitur, kondisi halte, dan keterangan pembaruan foto. |
| 19,5–22 | end | Tutup dengan “Cek Halte Snapshot di aplikasi Trans Jogja”. |

Mulai detik ke-3 setelah ponsel masuk, pasang watermark PT AMI, simbol Trans Jogja tanpa tulisan, dan NGI di tengah atas. Hilangkan watermark saat berpindah ke penutup. Tampilkan hanya PT AMI dan NGI sebagai logo kecil di tengah bawah penutup, dengan logo lengkap Trans Jogja di atas ajakan.

## Langkah kerja

1. Periksa ketersediaan Node.js 20+, FFmpeg dengan libx264, dan dependensi di package.json. Gunakan npm install jika perlu. Pakai aset lokal yang sudah disediakan.
2. Edit fungsi terkait di motion.cjs. frame(time) mengatur peralihan adegan. Semua waktu memakai satuan detik. Nilai V memilih komposisi vertikal. Gunakan at(awal,akhir,easing) untuk gerak deterministik dan group untuk menjaga transformasi tiap objek.
3. Gunakan logo utuh dari assets/transjogja.png pada layar ponsel dan penutup. Gunakan hanya simbolnya untuk watermark. Untuk foto CCTV yang disetujui, gunakan assets/snapshot.png. Pastikan foto cocok dengan halte dan indikator yang ditampilkan. Samarkan wajah pada aset sumber sebelum dipasang jika ada orang yang bisa dikenali. Bila belum ada foto, pertahankan ilustrasi berlabel.
4. Cocokkan nama, kode jalur, data estimasi, dan navigasi dengan aplikasi versi rilis sebelum menyebutnya materi final. Jangan mengarang posisi atau kepadatan saat ini.
5. Pertahankan efek dari sfx.wav jika waktu tidak berubah. Saat mengubah durasi, periksa bagian ketikan, klik tujuan, kartu kedatangan, dan bunyi rana di sekitar detik 16. Gunakan sumber suara berizin untuk revisi. Jangan mengambil audio TikTok.
6. Render cuplikan dengan npm run frames dan periksa tiap teks. Uji juga versi horizontal dengan node motion.cjs --frames 1,3.7,6.48,9.55,12,14,17.9,21. Render video dengan npm run render. Gunakan nama hasil baru bila versi sebelumnya perlu disimpan.
7. Pertahankan posisi relatif penanda dari assets/peta.json dan kredit OpenStreetMap. Cek north-up di phoneMap dan route.
8. Periksa kedua MP4, pastikan durasi audio sama dengan video, dan baca ulang teks pada layar ponsel. Laporkan bagian yang masih berupa ilustrasi.
