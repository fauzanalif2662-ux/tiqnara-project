# TIQNARA Landing Page

Landing page satu halaman untuk TIQNARA Technologies, perusahaan teknologi yang mengembangkan solusi digital untuk ekosistem Muslim, dengan fokus awal pada pesantren, lembaga tahfizh, dan masjid.

- Pengunjung: pimpinan dan pengurus lembaga Islam di Indonesia, banyak yang membuka lewat ponsel.
- Tujuan: pengunjung paham apa yang TIQNARA kerjakan, percaya, lalu menghubungi kami.

## Sumber acuan

- `brand/handbook.pdf`: aturan brand. Baca halaman 3, 4, dan 6-12.
- `brand/referensi.jpg`: acuan tata letak dan suasana visual.
- `brand/logo/`: file logo resmi (SVG).

Jika salah satu tidak ada, berhenti dan beri tahu saya. Jangan membuat penggantinya.

## Cara kerja

- Kerjakan hanya tahap yang saya minta, lalu berhenti dan tunggu persetujuan.
- Jangan mengubah section yang sudah disetujui, kecuali saya minta.
- Setelah setiap perubahan tampilan, jalankan situs, ambil screenshot pada lebar 360px dan 1440px, lihat hasilnya, dan perbaiki masalah sebelum melapor.
- Jika tidak bisa mengambil screenshot, katakan terus terang. Jangan mengaku sudah memeriksa.
- Laporan akhir singkat: apa yang dibuat, apa yang diperbaiki, TODO yang tersisa.

## Teknis

- Astro dan CSS biasa. Hasil statis, tanpa library UI.
- Satu komponen per section di `src/components/`.
- Semua warna, ukuran huruf, dan jarak sebagai CSS variables di `src/styles/tokens.css`. Komponen tidak menulis nilai warna langsung.
- Semua naskah dan kontak di `src/data/site.ts`.
- Font di-host lokal.
- HTML semantik, navigasi keyboard, fokus terlihat, area sentuh minimal 44px, mendukung `prefers-reduced-motion`.
- Responsif pada 360, 768, 1024, dan 1440px tanpa scroll horizontal.
- Sertakan title, meta description, dan Open Graph. Target Lighthouse minimal 95.

## Arah visual

Terasa seperti dokumen brand yang dicetak rapi: tenang, hangat, presisi.

- Lebar konten maksimal 1120px. Tepi halaman 20px di ponsel, 48px di desktop.
- Semua section memakai garis tepi kiri yang sama.
- Skala jarak: 4, 8, 16, 24, 32, 48, 64, 96, 128px. Jangan memakai angka lain.
- Jarak vertikal section: 64px di ponsel, 96-128px di desktop.
- Latar section berselang-seling: Hero Cream, Siapa TIQNARA? Obsidian, Solusi Cream, Filosofi Obsidian, Cara kerja Cream, Kontak Obsidian.
- Pemisah garis 1px, radius 8px.
- Elemen khas: kartu kolom terpisah bergaris tipis tanpa warna latar, dipakai di Siapa TIQNARA?, Solusi, dan Filosofi. Kartu melayang 8px dan berubah Emerald saat ditunjuk atau disentuh.
- Grafis hanya berasal dari potongan diagonal simbol logo, maksimal di dua tempat.

### Warna

| Nama | Nilai | Porsi | Pemakaian |
|---|---|---|---|
| Cream | `#ECE8DE` | 60% | Latar utama |
| Obsidian | `#1A232A` | 30% | Teks, headline, section gelap |
| Emerald | `#0F5C4C` | 10% | Tombol utama, status aktif, aksen kecil |

- Garis dan teks sekunder memakai turunan Obsidian dengan opacity. Di latar gelap, pakai turunan Cream.
- Kontras teks minimal 4.5:1.
- Jangan memakai teks Emerald di atas Obsidian. Jangan menambah warna lain.

### Tipografi

- Space Grotesk untuk headline, Inter untuk body dan UI.
- H1: 44/52px di desktop, 34/40px di ponsel.
- H2: 32/40px di desktop, 26/32px di ponsel.
- H3: 20/28px. Body: 16/24px. Caption: minimal 12/16px.
- Paragraf maksimal 65 karakter per baris. Headline tidak menyisakan satu kata di baris terakhir.

### Logo

- Horizontal di header desktop, compact di ponsel, symbol untuk favicon.
- Pakai file asli. Jangan menggambar ulang, mengetik ulang, atau mengubah warna, proporsi, dan rotasinya.

## Susunan dan naskah

1. **Header**: logo; tautan Solusi, Tentang, Cara Kerja; tombol "Konsultasikan kebutuhan".
2. **Hero**
   - H1: "Teknologi tertata, lembaga bermakna." Dipecah setelah koma.
   - Teks: "TIQNARA mengembangkan solusi digital untuk pesantren, lembaga tahfizh, dan masjid, dimulai dengan memahami cara kerja Anda."
   - Satu tombol di bawah teks: "Hubungi kami", menuju section Kontak. Di ponsel, simbol logo berukuran kecil di kanan H1. Di ponsel dan tablet, navigasi memakai ikon burger yang membuka panel Obsidian dari sisi kanan.
3. **Siapa TIQNARA?** (tujuan tautan Tentang), latar Obsidian; desktop dua kolom, ponsel satu kolom
   - Label kecil Cream redup: "Siapa TIQNARA?"
   - H2: "Teknologi adalah keahlian kami. Manfaat adalah tujuannya." Kalimat kedua mulai di baris baru. Ketebalan 500, lebih ringan dari H2 lain.
   - Paragraf: "TIQNARA adalah perusahaan teknologi yang berkarya dengan amanah dan ketelitian. Kami memulai dari ekosistem Muslim, dan terbuka bagi organisasi serta bisnis yang lebih luas."
   - Dua kartu info, bertumpuk di ponsel dan berdampingan jika ruangnya cukup, dengan efek melayang yang sama seperti Solusi:
     - Fokus awal: "Pesantren, lembaga tahfizh, dan masjid"
     - Layanan: "SaaS, pengembangan software, dan solusi digital sesuai kebutuhan"
4. **Solusi**: kartu kolom terpisah (3 kolom di desktop, 2 di tablet, 1 di ponsel), tanpa ikon.
   - Manajemen Pesantren: "Mendukung kebutuhan administrasi dan operasional pesantren."
   - Manajemen Tahfizh: "Mendukung pengelolaan program tahfizh dan pendidikan Al-Qur'an."
   - Meeting Management: "Mendukung pengelolaan dan koordinasi kegiatan pertemuan."
   - Adzan Cloud: "Untuk kebutuhan digital masjid dan lingkungan Muslim."
   - Toko Online: "Mendukung aktivitas penjualan dan perdagangan daring."
   - Custom Software Development: "Pengembangan perangkat lunak sesuai kebutuhan organisasi Anda."
5. **Filosofi**: H2 "Makna di balik nama TIQNARA", lalu tiga kartu kolom polos.
   - Tiqniyyah (Teknologi): "Teknologi adalah alat untuk menyelesaikan masalah, menghubungkan proses, dan membantu pekerjaan manusia."
   - Itqan (Ketelitian dan kualitas): "Kesungguhan dalam berkarya tercermin pada kualitas produk, desain, dokumentasi, serta pelayanan."
   - Naf’ (Kebermanfaatan): "Setiap inovasi seharusnya memberi manfaat nyata. Kualitas diukur dari relevansi terhadap kebutuhan, bukan kerumitan teknologi."
6. **Cara kerja**, langkah berurutan
   - Pahami kebutuhan: "Kami mulai dengan mendengarkan alur kerja lembaga Anda."
   - Rancang solusi: "Kami menyusun rancangan berdasarkan kebutuhan tersebut."
   - Kembangkan: "Kami membangun solusi sesuai rancangan yang disepakati."
   - Tinjau bersama: "Kami meninjau hasilnya bersama tim Anda."
7. **Kontak**, latar Obsidian: H2 "Pintu kami selalu terbuka.", teks "Ceritakan kebutuhan lembaga Anda atau diskusikan ide kolaborasi bersama kami. Kami menyambut siapa saja yang ingin bertumbuh bersama.", formulir (Nama, Nama lembaga, Nomor WhatsApp, Email opsional, Kebutuhan) langsung di latar Obsidian tanpa kartu Cream, dan satu tombol Cream. Isian tidak disimpan; pesan dibuka di aplikasi email atau WhatsApp pengunjung.
8. **Footer**: logo, navigasi, @tiqnara, tahun.

Kontak belum tersedia. Tandai `TODO` di `src/data/site.ts`; jangan mengarang nomor atau email.

## Bahasa

Bahasa Indonesia yang profesional dan sederhana. "Kami" untuk TIQNARA, "Anda" untuk pengunjung. Kalimat pendek dan konkret. Jangan menambah naskah di luar daftar di atas tanpa bertanya.

## Larangan

- Mengarang testimoni, logo klien, statistik, harga, fitur, atau screenshot produk.
- Kata "terbaik", "nomor satu", "100% aman", "revolusioner", "gratis".
- Menampilkan visi dan misi, karena belum disahkan.
- Gradasi, glow, glassmorphism, blob, emoji, bayangan tebal.
- Grid tiga kartu dengan ikon dalam lingkaran, badge kecil di atas H1, dashboard palsu di hero.
- Semua teks rata tengah, atau animasi muncul di setiap section.
- Foto stok atau gambar AI seolah dokumentasi nyata.
