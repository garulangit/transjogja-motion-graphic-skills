---
name: motion-render
description: Buat animasi Canvas deterministik dan ekspor dengan FFmpeg.
---

Cek node --version, npm --version, ffmpeg -version dan ffprobe -version. Pelajari examples/trans-jogja/motion.cjs khususnya group, at, frame dan render. Untuk proyek baru salin package.json dan font beserta lisensi, tulis motion.cjs sesuai storyboard tanpa dependensi aset contoh. Sesuaikan durasi, nama file, skrip npm dan daftar waktu pratinjau. Gunakan posisi berdasarkan frame/fps, easing halus, gerak berurutan dan jeda baca. Pasang dependensi dengan npm install jika diperlukan. Render PNG percobaan di setiap adegan dan transisi. Setelah audio siap, ekspor H.264 yuv420p dengan faststart, 1080×1920 atau 1920×1080 sesuai brief. Simpan versi baru terpisah.
