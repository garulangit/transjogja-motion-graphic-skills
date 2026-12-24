---
name: motion-check
description: Periksa video, log render, audio, teks dan komposisi sebelum menyerahkan hasil atau membandingkan revisi.
---

# Pemeriksaan hasil

Jalankan `npm run verify -- jalur/hasil.mp4` dari akar repo. Untuk beberapa versi sebutkan semua jalur terpisah spasi. Tanpa argumen skrip hanya memeriksa video acuan. Cocokkan metadata dengan brief, termasuk jumlah bingkai, durasi dan keberadaan trek audio.

Ambil sampel MP4 yang sudah dikodekan. Contoh untuk detik kedua dari video berdurasi lebih dari dua detik.

```sh
ffmpeg -v error -ss 2 -i jalur/hasil.mp4 -frames:v 1 out/cek-02.png
```

- Periksa awal, akhir, kalimat terpanjang, perubahan nilai, setiap transisi dan waktu yang disebut pengguna. Cari duplikasi logo, teks terpotong, tampilan simulasi yang tidak berlabel, atau aset yang salah merek.
- Bandingkan versi vertikal, horizontal dan persegi bila tersedia. Lihat pada ukuran layar ponsel. Periksa sumber angka dan kredit data.
- Putar dan dengarkan jika didukung. Cocokkan VO dan puncak SFX dengan aksi. Jika pemeriksaan audio terbatas pada metadata, tulis batasannya.
- Perbaiki masalah, render ulang bagian terkait, lalu ulangi tes. Simpan ringkasan `qa.md` berisi nama berkas, spesifikasi, waktu sampel, hasil uji dan hal yang belum terverifikasi.
- Periksa paket akhir. Keluarkan kredensial, cache, node_modules, bahan privat, dan hasil percobaan. Jangan mengunggah hasil tanpa instruksi pengguna.
