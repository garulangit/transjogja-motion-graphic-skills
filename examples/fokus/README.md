# Fokus · template video dari JSON

[Beranda](../../README.md) · [Video 12 detik](materi/fokus-9x16.mp4) · [Konfigurasi](brief.json) · [Animasi](motion.cjs)

![Pembuka, daftar target belajar, pengatur waktu, dan adegan istirahat.](../../docs/screenshots/fokus.jpg)

Setiap adegan terdiri dari satu ilustrasi bergerak, label, judul dan satu kalimat pendek. Versi horizontal memindahkan ilustrasi ke kanan. Versi persegi memendekkan jarak antarelemen. Contoh ini senyap dan tidak memakai aset kampanye.

Jalankan dari **akar repo** setelah `npm ci`.

```sh
npm run preview -- --frames
npm run preview
npm run render -- --format 1:1
```

## Properti brief

| Properti | Nilai |
| --- | --- |
| `slug` | Nama folder dan awalan file. Maksimal 64 karakter, huruf kecil, angka dan tanda hubung. Awali dengan huruf atau angka. |
| `series` | Nama program di kiri atas. |
| `format` | `9:16`, `16:9`, atau `1:1`. Opsi terminal `--format` mengesampingkan pilihan JSON. |
| `fps` | 24, 25, 30, 50, atau 60. Pratinjau selalu 24 fps, setengah resolusi final. |
| `colors` | Empat warna `#RRGGBB`. Pakai `ink` dan `primary` gelap serta `paper` dan `accent` terang. |
| `scenes` | Larik berisi 1–32 adegan. Durasi video mengikuti jumlah `seconds`. |

Contoh satu elemen di dalam `scenes` untuk menampilkan satu angka.

```json
{
  "seconds": 3,
  "label": "DATA LATIHAN",
  "title": ["Buku dibaca", "bulan ini"],
  "detail": "Total dari tiga kelas.",
  "art": "number",
  "value": "180",
  "theme": "ink"
}
```

- `seconds` menerima angka 1–60. Transisi masuk dalam durasi adegan.
- `theme` memilih satu nama warna latar. `label` dan `detail` berupa teks satu baris. `title` berisi satu atau dua string, tiap string satu baris. Kalimat panjang akan mengecil otomatis.
- Pilih `eye` untuk perhatian, `list` untuk tugas, `timer` untuk waktu, `flower` untuk jeda atau `number` untuk angka. `timer` dan `number` memerlukan `value` berupa string. Timer menggambarkan durasi, tanpa hitung mundur aktual.
- Untuk ikon baru, salin `motion.cjs` dan folder `fonts` ke folder proyek. Tambahkan fungsi di `art()` beserta nama ikon di pemeriksaan konfigurasi. Jalankan salinan dengan `node projects/nama/motion.cjs --config projects/nama/brief.json`.

Ikuti [tutorial proyek baru](../../docs/mulai.md) untuk alur lengkap. Font [Plus Jakarta Sans](fonts/OFL.txt) memakai lisensi SIL OFL 1.1.
