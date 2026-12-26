# Uji dari akar workspace
Gunakan Python 3.10+ dalam venv. Contoh Linux atau macOS

    python3 -m venv .venv
    source .venv/bin/activate

Windows PowerShell

    py -m venv .venv
    .venv/Scripts/Activate.ps1

Sediakan FFmpeg dengan libx264, AAC dan ffprobe di PATH serta font DejaVu Sans Bold atau Arial Bold. Bootstrap memasang Pillow lewat pip jika belum ada dan memeriksa alat sistem. Jika font tidak ditemukan tambahkan kunci font berisi jalur TTF di JSON.

    python motion-kit/bootstrap.py
    python motion-kit/render.py motion-kit/demo.json out/test/demo.mp4
    python motion-kit/verify.py out/test/demo.mp4 motion-kit/demo.json

Demo sengaja pendek, 540×960, 3 detik. Gunakan nama keluaran baru tiap tes. Untuk produksi tipografi salin defaults.json ke projects/<slug>/brief.json lalu isi scenes mengikuti demo.json. Setiap adegan memerlukan label, title, value berupa string pendek dan minimal 1 detik. Durasi terbagi rata. Warna bisa diubah melalui accent berupa kode hex. Jalankan perintah render dan verify dengan jalur baru. Untuk preview nonfinal turunkan resolusi di salinan brief.

Renderer contoh mendukung kartu tipografi dengan tiga efek sintetis. Untuk animasi produk, durasi per adegan berbeda, logo, grafik atau audio khusus, agent harus mengembangkan renderer proyek. Fungsi sound(path, duration, cues) di render.py menerima waktu detik dan jenis efek. Verifier ditujukan untuk MP4 H.264 dengan AAC stereo, bukan keluaran bisu. Verifikasi teknis tidak menilai estetika atau kebenaran data.
