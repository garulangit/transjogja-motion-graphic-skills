# Pemecahan masalah

[Beranda](../README.md) · [Instalasi](mulai.md)

Mulai dengan `npm run doctor` di folder yang memuat `package-lock.json`. Jika ada pesan kesalahan, cari gejala yang sesuai.

| Gejala | Tindakan |
| --- | --- |
| npm tidak menemukan package.json atau perintah preview | Pastikan terminal berada di akar repo. Folder Trans Jogja memiliki skrip npm yang berbeda. |
| Canvas gagal dimuat atau native binding tidak tersedia | Periksa versi Node dan arsitektur sistem. Jalankan `npm ci --include=optional` di sistem tujuan. Hindari menyalin node_modules dari komputer lain. |
| ffmpeg atau ffprobe tidak ditemukan | Pastikan folder bin FFmpeg masuk PATH dan buka ulang terminal. Jalankan `ffmpeg -version` dan `ffprobe -version`. |
| Unknown encoder libx264 | Gunakan build FFmpeg yang menyertakan libx264 dan AAC. Cek kembali dengan `npm run doctor`. |
| EPERM atau izin menulis ditolak | Gunakan folder kerja yang dapat ditulis. Periksa izin agent untuk proses anak dan akses npm. |
| Skill tidak muncul di menu | Buka seluruh akar repo. Minta agent membaca AGENTS.md langsung. Jalankan `npm run sync` setelah mengubah sumber skill. |
| Render selesai tapi videonya masih versi lama | Lihat lokasi di baris terakhir terminal. File `materi/` adalah hasil contoh. Flag `--frames` hanya membuat PNG. |
| JSON tidak diterima | Periksa koma terakhir, tanda kutip ganda, format warna, dan bahwa value berupa string. Jalankan `npm run preview -- --config jalur/brief.json --frames`. |
| Output Fokus tidak bersuara | Fokus memang senyap. Untuk versi bersuara gunakan audio berizin dan minta agent menyinkronkannya. Trans Jogja memiliki SFX. |
| Kartu halte masih menampilkan ilustrasi | Jalur `assets/snapshot.png` relatif terhadap folder motion.cjs Trans Jogja. Foto harus ditinjau sebelum ditambahkan karena menggantikan gambar dan label ilustrasinya. |
| Video GitHub tidak diputar di browser | Buka berkas MP4 dan gunakan Download raw file, lalu putar lokal. |

Jika melaporkan masalah, lampirkan perintah, pesan kesalahan, sistem operasi, versi Node dan FFmpeg, serta satu cuplikan yang sudah disamarkan bila perlu. Hapus token, kredensial dan informasi pribadi.
