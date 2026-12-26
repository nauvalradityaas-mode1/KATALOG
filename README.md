Katalog Entrepreneurship HIMATHRIK

Katalog digital yang dikelola Departemen Entrepreneurship HIMATHRIK (Himpunan Mahasiswa Teknologi Hasil Perikanan, FPIK Universitas Brawijaya).

Situs ini hanya katalog. Tidak ada transaksi di situs. Pemesanan dan penyewaan berjalan lewat Google Form per kategori dan tombol WhatsApp contact person.

Kategori

PDH
Jas Lab
Merchandise
Aksesoris Himpunan
Inventarisasi (sewa)
Sponsor (informasi)

Cara kerja

Admin mengedit Google Sheet. Apps Script mengubah isi Sheet menjadi data JSON. Cloudflare Worker menyimpan data itu sementara agar cepat. Situs membaca data tersebut dan menyegarkan diri tiap 30 detik, tanpa perlu unggah ulang.

Berkas di repositori ini

index.html: seluruh tampilan situs
logo.png: logo HIMATHRIK
manifest.json dan sw.js: agar situs bisa dipasang di HP
icon-192.png, icon-512.png, icon-maskable-512.png: ikon aplikasi

Mengubah isi katalog

Edit Google Sheet. Tidak perlu mengubah berkas di repositori ini. Ubah index.html hanya untuk mengganti tampilan atau teks.

Kontak

Instagram: instagram.com/himathrik
TikTok: tiktok.com/@himathrikfpikub
Email: himathrikofficial@gmail.com
