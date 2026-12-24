---
name: motion-check
description: Validasi MP4, keterbacaan, sinkronisasi dan paket hasil.
---

Jalankan ffprobe -v error -show_streams -of json untuk setiap MP4 dan periksa resolusi, fps, durasi serta audio bila diminta. Dekode dengan ffmpeg -v error -xerror -i FILE -f null -. Ambil dan lihat bingkai pembuka, setiap judul, transisi dan penutup dari MP4. Periksa logo, teks, kontras dan contoh data. Dengarkan audio jika alat tersedia. Perbaiki masalah lalu render ulang. Sertakan sumber, pratinjau, caption, VO dan catatan cek. Pisahkan aset rahasia dan node_modules dari paket.
