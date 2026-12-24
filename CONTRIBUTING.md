# Mengembangkan repo

[Beranda](README.md) · [Arsitektur skill](docs/agent.md) · [Atribusi](docs/aset.md)

1. Buka branch kerja. Jalankan `npm ci` lalu `npm run doctor`.
2. Edit instruksi umum di `skills/<nama>/SKILL.md`. Edit instruksi khusus Trans Jogja di `examples/trans-jogja/SKILL.md`. Pertahankan metadata YAML `name` dan `description`. Jalankan `npm run sync` untuk menyalin perubahan ke kedua adapter. Saat mengganti nama atau menghapus skill, bersihkan salinan lama secara manual.
3. Pertahankan cakupan setiap contoh. Untuk menambah contoh lain, buat folder terpisah berisi kode, konfigurasi, sumber aset dan cara menjalankannya. Sertakan hasil yang telah ditinjau.
4. Jalankan pemeriksaan di bawah. Buka hasil visual. Catat perubahan dan pengujian pada deskripsi pull request.

```sh
npm run check
npm run preview
npm run verify -- out/fokus/fokus-9x16-preview.mp4
npm run verify
git diff --check
```

`npm run check` memeriksa dua salinan per skill, tautan relatif Markdown, sintaks CommonJS dan hasil uji PNG sementara. `npm run verify` tanpa argumen mencocokkan spesifikasi tiga MP4 acuan serta mendekode seluruh stream video dan audio utamanya. Sesuaikan nilai acuan hanya jika spesifikasi contoh memang berubah.

### Memperbarui gambar dokumentasi

Render kandidat lebih dulu. Setelah ditinjau, salin MP4 terpilih ke `materi/` milik contoh dengan nama yang digunakan skrip. Jalankan `node scripts/screenshots.cjs` untuk memperbarui ketiga JPG di `docs/screenshots/`. Jika urutan adegan berubah, sesuaikan detik ekstraksi di skrip terlebih dahulu. Tinjau hasilnya di README.

### Membuat ulang storyboard Trans Jogja

Pembuatan PDF bersifat opsional dan memerlukan Python 3, ReportLab serta FFmpeg. Pasang ReportLab di lingkungan virtual yang aktif dengan `python -m pip install reportlab`. Jalankan `python examples/trans-jogja/storyboard.py` dari akar repo. Skrip membaca MP4 di folder `materi/` dan menulis PDF serta cuplikan ke `examples/trans-jogja/out/`. Periksa kelima halaman sebelum mengganti PDF acuan. Jika naskah berubah, ubah juga teks di skrip.

### Sebelum push

Periksa `git status --short` dan `git diff --cached --stat`. Kecualikan proyek pengguna, foto privat, kredensial, dan dependensi lokal. Periksa hak penggunaan materi dan sertakan sumber. Gunakan tautan relatif supaya dokumentasi tetap berfungsi pada fork.
