---
name: motion-studio
description: Produksi atau revisi motion graphic dari satu brief hingga MP4. Gunakan untuk iklan, tutorial, pengumuman, presentasi data dan video edukasi.
---

# Produksi dari satu brief

Gunakan folder berisi `AGENTS.md` dan `package-lock.json` sebagai akar repo. Seluruh jalur instruksi relatif terhadap folder itu. Jika pengguna hanya meminta satu tahap, jalankan tahap tersebut saja.

## Tentukan hasil dan bahan

1. Ambil topik, audiens, manfaat, durasi, bahasa, platform, rasio, aset, audio, dan batasan dari permintaan. Untuk revisi, pertahankan bagian di luar perubahan. Untuk proyek baru tanpa spesifikasi gunakan 15 detik, 9:16, 30 fps. Catat pilihan kreatif. Tanyakan hanya fakta yang benar-benar menghalangi pekerjaan.
2. Tentukan slug singkat huruf kecil. Buat `projects/<slug>/`. Saat mengerjakan revisi, gunakan slug atau folder hasil baru jika berkas lama perlu dipertahankan.
3. Jika diperlukan render, cek dependensi melalui `npm run doctor`. Jalankan `npm ci` dari akar jika dependensi belum ada. Untuk kendala instalasi lihat `docs/kendala.md`.

## Pilih jalur

| Situasi | Sumber awal | Keputusan |
| --- | --- | --- |
| Teks pendek, pengumuman, tips, satu angka | `examples/fokus/brief.json` | Salin JSON, ganti slug, seluruh teks, ikon, warna dan durasi. Gunakan renderer bawaan. |
| Produk lain, UI, grafik, visual spesifik | `examples/fokus/motion.cjs` atau kode baru | Salin kode dan font beserta OFL. Buat adegan khusus di proyek. Lepas elemen yang tidak relevan. |
| Revisi Trans Jogja | `examples/trans-jogja/SKILL.md` | Salin motion.cjs, package.json, fonts, assets dan sfx.wav ke proyek. Gunakan jalur lokal dan ikuti peta adegan kampanye. |

## Eksekusi

Baca modul dari `skills/<nama>/SKILL.md` per tahap. Gunakan `motion-brief` untuk naskah, `motion-design` untuk komposisi, `motion-audio` untuk rencana waktu dan bahan suara, `motion-render` untuk pratinjau serta ekspor, kemudian `motion-check` untuk verifikasi. Perbaiki masalah lalu ulangi tahap terkait.

Kirim tautan MP4, berkas yang bisa diedit dan keluaran lain sesuai brief. Laporkan bagian yang masih simulasi, sumber data, dan apa yang berhasil diuji. Jangan klaim ada audio, unggahan, atau render jika proses itu belum dilakukan.
