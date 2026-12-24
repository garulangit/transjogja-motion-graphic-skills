# Mulai dari komputer sendiri

[Beranda](../README.md) · [Contoh prompt](prompt.md) · [Kendala](kendala.md)

## 1. Persiapan satu kali

Unduh [Node.js LTS](https://nodejs.org/en/download) versi 20 atau lebih baru. Pasang [FFmpeg](https://ffmpeg.org/download.html) beserta ffprobe dan pastikan keduanya tersedia di PATH. Jika memakai Windows, buka ulang PowerShell setelah menambahkan folder `bin` FFmpeg ke PATH. Git hanya perlu jika menggunakan clone.

Buka terminal di folder yang berisi `package-lock.json` dan `AGENTS.md`. Jalankan satu baris pada satu waktu.

```sh
node --version
npm --version
ffmpeg -version
ffprobe -version
npm ci
npm run doctor
```

Pastikan Node.js, Canvas, FFmpeg, ffprobe, dan encoder mendapat tanda `OK`. Jika ingin menguji contoh yang sudah disertakan, jalankan `npm run check` dan `npm run verify`.

## 2. Buat video tanpa menulis kode animasi

Coba `npm run preview` sekali. Video percobaan berdurasi 12 detik berada di `out/fokus/fokus-9x16-preview.mp4`.

Gunakan perintah lintas platform berikut untuk menyalin [JSON bawaan](../examples/fokus/brief.json). Perintah akan berhenti jika salinan sudah ada.

```sh
node -e "const fs=require('node:fs');fs.mkdirSync('projects/tas-sekolah',{recursive:true});fs.copyFileSync('examples/fokus/brief.json','projects/tas-sekolah/brief.json',fs.constants.COPYFILE_EXCL)"
```

Buka `projects/tas-sekolah/brief.json` di editor teks. Ganti `slug` menjadi `tas-sekolah`. Ganti `series`, judul dan kalimat pendek di tiap adegan. Ikuti [daftar properti](../examples/fokus/README.md) untuk memilih ilustrasi. Simpan lalu jalankan dari akar repo.

```sh
npm run preview -- --config projects/tas-sekolah/brief.json --frames
npm run preview -- --config projects/tas-sekolah/brief.json
npm run render -- --config projects/tas-sekolah/brief.json
npm run verify -- out/tas-sekolah/tas-sekolah-9x16.mp4
```

Lihat setiap PNG dan putar video. Periksa durasi baca, kontras, dan apakah teks tertutup kontrol platform. `--frames` hanya menghasilkan PNG. Gunakan perintah tanpa opsi itu untuk MP4.

## 3. Versi kedua dan rasio lain

```sh
npm run render -- --config projects/tas-sekolah/brief.json --format 16:9 --out out/v2
```

Hasilnya `out/v2/tas-sekolah/tas-sekolah-16x9.mp4`. Tanpa perubahan nama atau direktori, render berikutnya akan menimpa video dengan nama yang sama.

## 4. Coba demo aplikasi

```sh
npm run frames:tj
npm run render:tj
```

Buka folder [examples/trans-jogja](../examples/trans-jogja/README.md). Dua render baru berada di samping `motion.cjs`. Video acuan di `materi/` tetap utuh. Mekanisme ini memakai kode animasi khusus dengan SFX 22 detik. Flag JSON Fokus hanya berlaku untuk Fokus.

## 5. Simpan hasil

`projects/` dan `out/` dikecualikan dari Git. Salin hasil yang ingin disimpan sebelum menutup lingkungan sementara. Untuk membagikan satu proyek, sertakan brief, kode yang diubah, aset berizin beserta atribusi, perintah render, dan MP4. Hindari memasukkan token atau foto yang belum diizinkan.
