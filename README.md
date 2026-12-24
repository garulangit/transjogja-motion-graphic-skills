# Motion Graphic Skills

Buka folder repo di agent yang bisa membaca file dan menjalankan perintah. Tempel satu prompt. Codex membaca AGENTS.md dan Claude Code membaca CLAUDE.md. Jika agent lain tidak menemukan instruksi otomatis, awali prompt dengan “Baca AGENTS.md lalu kerjakan brief berikut sampai render selesai.”

> Buat promo 15 detik untuk aplikasi perpustakaan fiktif Ruang Baca. Tunjukkan cari buku, cek stok, lalu reservasi. Pakai biru tua dan kuning, gaya tipografi bergerak. Buat 9:16 dan 16:9, sertakan teks VO dan caption.

> Revisi contoh Trans Jogja. Ubah pembuka jadi “Baru turun kereta?” Pertahankan peta, logo, dan SFX. Render dua ukuran dan cek detik 3 dan 21.

## Alur produksi

Skill utama [motion-studio](skills/motion-studio/SKILL.md) mengarahkan agent melalui brief, visual, animasi, audio, dan pemeriksaan hasil. Instruksi yang sama tersedia di .agents/skills dan .claude/skills. Untuk memperbarui salinan, jalankan node sync.cjs setelah mengedit skills/.

Agent menulis atau mengadaptasi kode sesuai brief. Proyek baru memerlukan kemampuan menjalankan kode, Node.js 20+, npm, FFmpeg dan ffprobe. Pembuatan suara atau gambar baru membutuhkan alat yang tersedia di agent tersebut. Tanpa alat audio, hasil baru berupa video senyap dan naskah.

## Contoh lengkap

![Trans Jogja](examples/trans-jogja/materi/Pratinjau-Logo.png)

[Lihat panduan proyek](examples/trans-jogja/README.md) · [Video dan storyboard](examples/trans-jogja/materi/) · [Naskah VO](examples/trans-jogja/VO.txt)

Logo dan materi kampanye khusus untuk contoh tersebut. Lisensi font dan atribusi peta disertakan di folder contoh.
