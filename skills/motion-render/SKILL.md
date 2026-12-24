---
name: motion-render
description: Render brief JSON atau animasi Canvas baru dengan Node.js dan FFmpeg. Gunakan untuk membuat PNG, pratinjau dan MP4 berbagai rasio.
---

# Render bertahap

Cek Node.js 20+, npm, Canvas, FFmpeg dengan libx264 dan AAC, serta ffprobe di akar repo. Lihat `docs/mulai.md`. Untuk proyek baru tempatkan sumber di `projects/<slug>/` dan hasil di `out/`.

## Template Fokus

Ganti `nama` dengan slug yang sama di JSON dan jalur berkas. Jalankan perintah ini dari akar repo.

```sh
npm run preview -- --config projects/nama/brief.json --frames
npm run preview -- --config projects/nama/brief.json
npm run render -- --config projects/nama/brief.json
npm run verify -- out/nama/nama-9x16.mp4
```

Nama pada contoh terakhir mengasumsikan 9:16. Flag `--format 16:9` atau `--format 1:1` mengubah rasio. `--out out/v2` memisahkan versi. Untuk adegan di luar template, buat salinan renderer dan jalankan langsung dengan `node projects/nama/motion.cjs --config projects/nama/brief.json`.

## Animasi khusus

- Bangun frame dari indeks dibagi fps. Pakai easing deterministik untuk posisi, opasitas dan skala. Pertahankan keadaan diam selama penonton membaca. Tinjau gerak keluar dan masuk bersamaan.
- Pilih ukuran piksel genap, ekspor H.264, yuv420p dan faststart. Sertakan audio AAC bila trek tersedia. Beri nama berbeda untuk tiap rasio dan versi.
- Untuk salinan Trans Jogja jalankan `node projects/nama/motion.cjs --vertical --frames 1,3.7,9.55,17.9,21`. Hapus flag frames dan daftar waktu untuk MP4. Hilangkan `--vertical` untuk landscape. Hasil berada di samping skrip.
- Periksa status keluar FFmpeg dan lokasi berkas. Jalankan motion-check sebelum menyatakan selesai.
