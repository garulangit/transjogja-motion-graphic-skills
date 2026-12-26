# Motion Graphic Skills

Baca permintaan pengguna terlebih dahulu. Gunakan bahasa pengguna. Semua jalur di bawah relatif terhadap akar repo.

## Pilih merek sebelum produksi

Sebelum menjalankan `motion`, `/motion`, `$motion` atau workflow produksi dan revisi lain, ikuti [routing merek](brands/README.md) dan [registri](brands/registry.json). Nilai instruksi pengguna, nama proyek, brief, lampiran, logo, aset, repo produk dan identitas visual. Periksa lagi setelah meneliti materi, sebelum desain. Abaikan nama repo studio dan contoh yang tidak diminta. Tentukan merek utama dan mitra dari brief.

- Untuk Trans Jogja, TransJogja, Trans Jogja Yogyakarta atau TJ yang jelas merujuk layanan tersebut, otomatis baca dan terapkan `skills/trans-jogja-brand/SKILL.md` bersama workflow terkait. Jika hanya mitra, batasi pada bagiannya. Untuk revisi kampanye Halte Snapshot baca juga `examples/trans-jogja/SKILL.md`. Jangan terapkan ketentuan kampanye itu ke semua konten Trans Jogja.
- PT AMI, halte, bus, Dishub DIY atau transportasi Yogyakarta saja tidak cukup. “Jangan mewarisi merek Trans Jogja” mencegah kebocoran ke proyek lain. Gunakan identitas masing-masing produk. Panggilan manual `$trans-jogja-brand` membuka pedoman tanpa otomatis memulai render.
- Dahulukan instruksi eksplisit pengguna, lalu pedoman resmi terbaru yang diberikan, skill merek yang sesuai, ketentuan khusus proyek atau kampanye, dan terakhir default universal. Pertahankan workflow dan preset yang dipilih untuk aspek lainnya.

## Alur kerja

- Jika diminta membuat atau merevisi video, baca `skills/motion-studio/SKILL.md` lalu ikuti tahap yang relevan. Selesaikan sampai keluaran yang diminta, termasuk verifikasi jika merender.
- Jika hanya diminta naskah, desain atau pemeriksaan, gunakan modul terkait dan hentikan pekerjaan pada keluaran itu.
- Jika sedang merawat kode atau dokumentasi repo, lihat `CONTRIBUTING.md`. Edit sumber di `skills/`, lalu jalankan `npm run sync` dan `npm run check`. Jangan mengedit salinan otomatis secara terpisah.
- Baca `docs/agent.md` untuk struktur folder dan `docs/mulai.md` untuk perintah. Simpan bahan dan hasil pengguna di `projects/<slug>/` dan `out/<slug>/`. Jangan menimpa contoh atau mengunggah materi tanpa instruksi pengguna.
- Jangan menganggap logo, lokasi, durasi, data layanan atau suara dari Trans Jogja berlaku untuk pekerjaan lain. Bedakan data faktual dari ilustrasi.
- Sampaikan hasil berupa tautan berkas yang benar-benar ada, pengujian yang dilakukan, dan bagian yang masih perlu diverifikasi.

Untuk permintaan motion atau /motion atau $motion, baca skills/motion/SKILL.md dan gunakan preset motion-kit/defaults.json sebelum motion-studio.
