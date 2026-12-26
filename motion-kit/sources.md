# Analisis materi
Gunakan alat yang tersedia di workspace. Instal dependensi tambahan dalam lingkungan proyek bila perlu dan diizinkan.

- GitHub privat atau publik. Uji akses baca. Periksa README, AGENT.md, AGENTS.md, manifest dan route yang relevan. Tinjau skrip sebelum menjalankan. Gunakan salinan terisolasi tanpa secret. Untuk dikabari-pos-next cek kembali README, Node 24 non-root, npm ci, npm run demo dan npm run dev:web di proses terpisah, health lokal port 8787 dan UI 5173. Gunakan data fiktif. Rekam interaksi Playwright dan catat state sebelum/sesudah. Hindari layar login dan log dengan password.
- PDF. Periksa jumlah halaman dengan pdfinfo, ekstrak pdftotext -layout, render bagian penting menggunakan pdftoppm -png. Untuk scan gunakan OCR bahasa sesuai sumber dan cocokkan angka secara visual. Simpan nomor halaman tiap klaim.
- DOCX/PPTX. Render salinan ke PDF melalui LibreOffice headless bila tersedia. Baca tabel dan catatan dengan python-docx atau python-pptx. Jangan jalankan makro. Pastikan urutan isi dan periode.
- CSV/XLSX. Periksa delimiter, pemisah desimal, filter dan duplikat. Gunakan csv atau openpyxl. Bandingkan formula dan hasil cache, hitung ulang agregat, tulis unit, denominator dan periode. Jangan campur target dengan realisasi.
- Situs. Buka halaman yang diizinkan dengan browser, ambil warna dan UI. Jangan kirim formulir nyata. Untuk gambar dan logo pertahankan aspek, bentuk dan warna. Untuk video gunakan ffprobe dan ekstrak cuplikan representatif. Pelajari ritme tanpa menyalin aset atau musik.
- Teks. Pisahkan klaim faktual dan ide kreatif. Jika input campuran konflik, utamakan koreksi eksplisit dan data final yang terverifikasi. Hindari angka atau CTA yang belum pasti.
