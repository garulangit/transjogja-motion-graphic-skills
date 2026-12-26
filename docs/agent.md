# Panduan untuk agent dan integrator

[Beranda](../README.md) · [Daftar prompt](prompt.md) · [Pemecahan masalah](kendala.md)

## Cara menemukan skill

| Lokasi | Fungsi |
| --- | --- |
| [AGENTS.md](../AGENTS.md) | Instruksi masuk untuk Codex dan agent lain |
| [CLAUDE.md](../CLAUDE.md) | Instruksi masuk untuk Claude Code |
| [skills/](../skills/) | Sumber tujuh skill umum |
| [.agents/skills/](../.agents/skills/) dan [.claude/skills/](../.claude/skills/) | Salinan lokal yang dibuat oleh [sync.cjs](../sync.cjs) |
| [examples/trans-jogja/SKILL.md](../examples/trans-jogja/SKILL.md) | Aturan khusus revisi kampanye |

Jika platform tidak menemukan skill otomatis, minta agent membaca `AGENTS.md` dan `skills/motion-studio/SKILL.md`. Pastikan seluruh repo tersedia agar jalur relatif ke contoh dan skrip dapat ditemukan. Agent perlu akses baca, tulis dan terminal untuk menghasilkan MP4. Hanya membuka tautan repo di chat belum tentu memberi akses itu.

## Memilih pendekatan

- **Tips, daftar langkah, dan angka** — gunakan salinan JSON Fokus. Jika ilustrasi yang diminta belum ada, perluas renderer di folder proyek.
- **Demo UI, peta, grafik kompleks, atau durasi per interaksi** — tulis fungsi adegan khusus. Gunakan `frame(time)`, `group()`, dan `at()` Trans Jogja sebagai referensi. Ikuti merek dan data pengguna.
- **Revisi kampanye** — salin kode, konfigurasi, aset, font dan SFX proyek terkait ke folder kerja baru. Baca skill contoh jika ada. Pertahankan bagian yang tak diminta berubah.
- **Naskah atau storyboard saja** — berhenti pada keluaran yang diminta. Jika sistem tidak dapat mengeksekusi kode, sebutkan bahwa render belum diuji.

## Contoh kerja dari satu brief

Untuk “video edukasi 12 detik tentang tas sekolah” gunakan struktur berikut. Nama berkas boleh berubah mengikuti permintaan.

```text
projects/tas-sekolah/
  brief.md       audiens, pesan, sumber dan urutan adegan
  brief.json     input untuk renderer Fokus
  caption.txt    teks unggahan
  VO.txt         narasi tanpa kode waktu jika diminta
  audio.md       arahan suara dan waktu jika diminta
  qa.md          pemeriksaan yang dilakukan dan keterbatasan
out/tas-sekolah/
  tas-sekolah-9x16-preview-01.png
  tas-sekolah-9x16-preview.mp4
  tas-sekolah-9x16.mp4
```

Alur terminal tersedia di [panduan mulai](mulai.md). Agent yang menulis kode baru sebaiknya menggunakan argumen proses terpisah untuk nama file dan data pengguna. Baca JSON sebagai data. Simpan semua revisi terpisah dari contoh asli.

## Pemeriksaan sebelum serah terima

1. Cocokkan aspek, durasi, jumlah adegan, angka, nama, logo, dan ajakan dengan brief.
2. Jalankan `npm run verify -- jalur/hasil.mp4`. Dengan argumen file, skrip memeriksa H.264, yuv420p, durasi, dan AAC bila ada, lalu mendekode video. Cocokkan sendiri resolusi, fps, dan durasi yang dilaporkan dengan brief khusus.
3. Tinjau hasil ekspor di titik transisi dan teks terpanjang. Dengarkan audio jika ada dan bisa diputar. Pemeriksaan teknis tidak menilai kecocokan cerita atau pengucapan merek.
4. Beri tautan berkas yang benar-benar ada. Laporkan bagian simulasi, bahan pengganti, keterbatasan audio, serta tes yang belum dijalankan. Pertahankan kredit aset.
