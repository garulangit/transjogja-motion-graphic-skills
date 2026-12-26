---
name: trans-jogja-brand
description: Terapkan identitas Trans Jogja pada produksi atau revisi tentang layanan Trans Jogja, TransJogja atau TJ yang terkonfirmasi di Yogyakarta. Gunakan bersama motion untuk bagian merek yang relevan. Penyebutan pembanding, nama repo studio atau bus saja tidak cukup.
---

# Identitas Trans Jogja

Bekerja dari akar repo studio. Ikuti `brands/README.md` untuk identifikasi dan peran merek. Jika dipanggil manual hanya untuk konsultasi, jawab sebatas kebutuhan. Untuk produksi, teruskan keputusan ke workflow yang sedang dipakai, tanpa memanggil ulang `motion`. Catat sumber, peran merek, ketentuan dan pengecualian di brief proyek. Jika Trans Jogja hanya mitra, batasi pedoman pada representasi dan asetnya.

Urutan keputusan per aspek adalah instruksi eksplisit pengguna, pedoman resmi terbaru yang diberikan, skill merek ini, ketentuan proyek atau kampanye, lalu default workflow. Terapkan hanya bagian yang sesuai cakupan. Rekomendasi dan pola contoh mengisi kekosongan. Pertahankan arahan spesifik yang sudah disetujui untuk revisi. Referensi visual khusus dari pengguna didahulukan. Jangan menyatakan hasil menyandang persetujuan resmi tanpa bukti.

## 1. Identitas yang terverifikasi dari materi

Repo mendokumentasikan satu contoh kampanye. Tidak ditemukan buku standar resmi lintas kampanye. Verifikasi di bawah berlaku untuk berkas yang tersedia. Utamakan master dan pedoman resmi terbaru dari pemilik. Semua jalur `assets/`, `fonts/`, `materi/` dan nama fungsi di bawah relatif ke `examples/trans-jogja/`.

- Tulis **Trans Jogja** di naskah. Logo lengkap `assets/transjogja.png` berukuran 1046 × 220 piksel, memuat simbol, tulisan bergaya “transjogja” dan baris “penghubung setiap cerita”. Pertahankan susunannya. Teks di gambar tidak menetapkan slogan wajib untuk naskah.
- Simbol terpisah `assets/ikon-transjogja.png` berukuran 220 × 220. `motion.cjs → symbol` mengambil bidang kiri atas logo asli. Jangan mengetik ulang tulisan logo atau menyusun ulang bentuknya.
- Dua warna piksel opak paling sering pada kedua PNG adalah hijau `#0F4933` dan kuning `#FDC421`. Ini hasil pengukuran aset. Gunakan file asli agar detail warna tetap utuh. Tidak ada spesifikasi resmi Pantone, CMYK, ukuran minimum atau rumus ruang bebas di repo.
- `assets/bus.png` dan logo berasal dari presentasi kampanye menurut `README.md → Penggantian materi`. `assets/pt-ami.svg` dan `assets/ngi.svg` ditelusuri ulang dari referensi. Konfirmasi hak pakai dan versi master sebelum publikasi. Pertahankan warna, rasio dan bentuk setiap mitra. Keberadaan file tidak menjadikan PT AMI atau NGI sponsor wajib.
- Data izin dan atribusi ada di `docs/aset.md` dari akar studio, `fonts/OFL.txt` dan `assets/ATRIBUSI-PETA.txt`. Verifikasi ulang klaim layanan, data dan izin untuk setiap proyek baru.

## 2. Pola yang diamati pada contoh

Gunakan sebagai titik awal bila sesuai brief. Angka berikut dapat ditelusuri ke `motion.cjs` dan `storyboard.py`. Jangan mengubah preset global.

| Elemen | Pola dan bukti |
| --- | --- |
| Warna utama video | `pine #003F33` untuk bidang gelap dan CTA, `ink #062921` untuk teks, `grass #008759` untuk penekanan, `leaf #00AC6B` untuk aksen gerak. |
| Warna pendukung | `lime #FFCA20` untuk garis, lingkaran dan tombol, `sun #FFCB45` untuk detail ilustrasi, `grey #587268` untuk keterangan, `white #FFFFFF` untuk kartu dan teks kontras. |
| Latar dan ornamen | `base` memakai gradasi `#ECFAF2 → #FCFDF9 → #E2F8E8` dan cahaya lembut. `feature` memakai `#00523E → #008455 → #006252`. `motif` mengulang kawung empat kelopak beropasitas rendah di tepi. |
| Dokumen | Storyboard menggunakan antara lain `#073F32`, `#00835B`, `#FFC522` dan `#F8FAF5`. Bedakan dari warna PNG dan video. |
| Tipografi | Plus Jakarta Sans lokal berlisensi SIL OFL. `type` menggunakan varian 800 untuk judul dan nilai, 700 untuk informasi pendukung, 550 untuk catatan seperti “Contoh estimasi”. Nama file mengikuti `fonts/PlusJakartaSans-<bobot>.ttf`. |
| Hierarki dan bentuk | Satu aksi utama, kartu putih bersudut bulat dengan bayangan ringan, judul tebal, kata kunci berwarna dan label pendek. Ikon bus, pin, pencarian, panah dan kamera berupa bentuk vektor sederhana dengan ujung membulat. |
| Ilustrasi | `tugu` dan `station` menyederhanakan bentuk arsitektur dengan siluet, detail terpilih dan bayangan. `phoneMap` dan `route` memakai satu sumber geometri. Warna kode jalur dalam `chips` khusus data contoh. |
| Gerak | `at` dan `group` mengatur waktu serta transformasi tiap objek. `out` memperlambat kedatangan, `back` memberi sedikit gerak melewati posisi akhir, `ease` memperhalus perubahan fokus. `intro` menggerakkan tiga bagian teks selama sekitar 0,38 detik per bagian. Kartu `arrivals` berselang 0,39 detik. |
| Transisi | `frame` membuka ponsel dengan mask lingkaran, memakai sapuan lengkung antartampilan dan memperluas titik tujuan peta menjadi layar kedatangan. `search` memperbesar pilihan sesudah interaksi. |
| Komposisi | Bidang kerja 720 × 1280 atau 1280 × 720. Pada `feature` judul berada di atas kartu dalam potret, di kiri kartu dalam lanskap. `phone` membagi teks di kedua sisi ponsel saat lebar. |
| Suara dan bahasa | `materi/Storyboard-Trans-Jogja.pdf` hlm. 2–3, `CAPTION.txt` dan `VO.txt` menunjukkan pertanyaan penumpang, kata kerja “cek”, “cari”, “pantau”, serta pop, ketikan, ketukan, bunyi kartu dan rana mengikuti aksi. |

## 3. Rekomendasi kreatif untuk produksi baru

- **Logo dan ruang bebas.** Pilih logo lengkap pada area identifikasi yang jelas, misalnya di atas ajakan penutup. Beri bidang tenang tanpa teks, ornamen atau logo yang menyentuh batasnya. Periksa baris kecil pada ukuran ponsel. Perbesar logo atau pilih varian yang disetujui bila sulit dibaca. Jangan menetapkan jarak minimum resmi dari ukuran gambar contoh.
- **Watermark dan kolaborasi.** Pastikan dahulu kebutuhan, mitra, urutan dan durasinya. Jika diperlukan, cari area yang tidak menutup informasi, beri kontras stabil dan hindari logo ganda saat penutup. Tanpa bukti kolaborasi, jangan menambahkan logo mitra.
- **Tata letak.** Tempatkan informasi pokok di area aman platform. Susun ulang tiap rasio, uji nama halte terpanjang, kontras angka dan legenda. Utamakan teks gelap di latar terang atau putih di hijau gelap. Pakai kuning sebagai penunjuk, sertai warna status dengan teks atau ikon.
- **Naskah.** Gunakan bahasa Indonesia ringkas, akrab dan membantu. Untuk perubahan layanan, buka dengan perubahan dan waktu berlaku, lalu dampak, alternatif dan tindakan yang terbukti. Untuk survei, buka dengan temuan yang sah, tunjukkan periode, sampel, unit dan sumber. Untuk tutorial, tampilkan aksi dan hasil. Tutup dengan satu langkah relevan atau kesimpulan. Hindari CTA, tautan, angka dan janji tanpa sumber.
- **Animasi dan SFX.** Gerakkan elemen yang menjelaskan perubahan. Hubungkan adegan lewat objek yang tetap dikenali. Beri waktu baca setelah kamera berhenti. Sinkronkan suara singkat dengan aksi yang terlihat dan sisakan jeda. Ikuti audio, durasi dan format proyek. Jangan memakai campuran suara, peta atau penutup kampanye secara otomatis.

## 4. Hanya untuk revisi atau adaptasi kampanye Halte Snapshot

Baca juga `examples/trans-jogja/SKILL.md`, `README.md → Logo dan penempatan`, `PROMPT.txt` dan storyboard hlm. 5 dari contoh. Ikuti `trans-jogja-motion` pada salinan proyek. Materi baru yang hanya membahas fitur tersebut tidak otomatis mengulang kampanye.

- Acuan 22 detik, 60 fps, 9:16 dan 16:9. Buka dengan “Turun di Stasiun Yogyakarta?” lalu aplikasi, pencarian, peta, estimasi, pertanyaan kepadatan dan foto halte. Penutup menampilkan “Cek Halte Snapshot di aplikasi Trans Jogja”.
- Tanpa watermark sampai detik 3. `makeBrandRow` dan `watermark` menampilkan PT AMI, simbol Trans Jogja tanpa tulisan, lalu NGI dari kiri ke kanan di tengah atas. Masuk 3,00–3,28 detik, hilang 19,10–19,32. Logo lengkap di layar ponsel dan di atas CTA penutup. `partnerCredits` menampilkan hanya PT AMI dan NGI di tengah bawah mulai 20,03–20,37 hingga akhir.
- `sfx.wav` adalah mix stereo PCM 48 kHz sepanjang 22 detik tanpa musik atau VO. Pertahankan hanya bila hak dan waktu sesuai. Periksa kembali ketikan, klik, kartu dan rana sekitar detik 16 saat menyunting.
- Kampanye memperlihatkan foto berkala setiap 10 detik di Shelter Intermoda Stasiun Yogyakarta. Jangan menyebut siaran langsung. Tandai ilustrasi AI dengan “ILUSTRASI”, lindungi identitas orang pada foto, verifikasi indikator, lokasi, jalur dan estimasi. Jaga arah utara di atas dan kredit © OpenStreetMap contributors pada visual serta caption bila peta itu dipakai.

## Pemeriksaan merek sebelum serah terima

- [ ] Sumber dan versi pedoman tercatat, arahan pengguna dipenuhi, peran utama dan pendukung tepat.
- [ ] Logo asli proporsional, ruang bebas dan kontras teruji, mitra dan watermark sesuai izin.
- [ ] Palet, tipografi, ikon, hierarki, ritme dan transisi konsisten di semua rasio yang diminta.
- [ ] Nama, angka, label simulasi, atribusi, hak aset, privasi, waktu baca dan CTA diperiksa.
- [ ] Cerita terbaca tanpa audio, SFX mengikuti aksi, bingkai awal, transisi dan akhir ditinjau bersama `motion-check`.
- [ ] Aturan Halte Snapshot hanya diterapkan pada pekerjaan yang sesuai. Tidak ada aset atau identitas kampanye yang terbawa ke produk lain.
