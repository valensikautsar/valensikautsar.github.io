# Panduan pemasangan — Earth & Forest v2.2

Paket ini dibuat dari backup `valensikautsar.github.io-main.zip`, commit e6101678a6f948a03f85f8b54f067f330b7e2093. **Jangan unggah jika ada edit CMS baru setelah backup tanpa menggabungkan edit tersebut terlebih dahulu.** Website aktif belum diubah oleh paket ini.

## A. Sebelum pemasangan
1. Simpan ZIP backup awal. Pastikan deployment terakhir pada GitHub → Actions berhasil.
2. Ekstrak ZIP source v2.2. Di dalam folder `Earth_Forest_v2` terdapat `_config.yml`, `.pages.yml`, `index.html`, folder `assets` dan folder lain. Jangan mengunggah ZIP mentah ke repository.
3. Pratinjau offline berada pada paket ZIP lain. Ekstrak paket preview dan buka `index.html` di browser. Jangan unggah file preview ke repository karena bukan source Jekyll.

## B. Metode aman (GitHub Desktop, Windows)
1. Instal GitHub Desktop dari situs resmi desktop.github.com, buka aplikasi, pilih File → Options → Accounts dan masuk menggunakan akun GitHub. Jangan bagikan kata sandi/token.
2. File → Clone repository → GitHub.com → pilih `valensikautsar/valensikautsar.github.io`. Pilih lokasi penyimpanan lokal. Klik Clone.
3. Pastikan Current Branch = main. Klik Fetch origin; bila ada Pull origin, klik agar salinan terbaru. Bila ada perubahan yang lebih baru dari backup, berhenti dan gabungkan kontennya dahulu.
4. Klik Current Branch → New Branch. Nama: `earth-forest-v2.2`. Buat dari main. Jangan mengedit main langsung.
5. Repository → Show in Explorer. Salin **isi** folder source `Earth_Forest_v2` yang sudah diekstrak ke folder repository lokal. Pilih replace untuk file yang sama. Jangan hapus folder `.git`; jangan salin folder induk sebagai subfolder baru. Pastikan `.pages.yml` ikut tersalin.
6. Di GitHub Desktop tab Changes, tinjau daftar perubahan. Pastikan artikel `_articles/understanding-soil-fertility.md` dan foto tidak dihapus. Isi Summary `Upgrade Earth and Forest website v2.2`. Klik Commit to earth-forest-v2.2. Klik Publish branch (atau Push origin).
7. Di GitHub browser, tab Pull requests → New pull request. Base = main; compare = earth-forest-v2.2. Tinjau Files changed; lalu Create pull request. Jangan merge sebelum peninjauan selesai. GitHub Pages yang bersumber dari main tidak otomatis menerbitkan branch baru.
8. Jika sudah siap menerbitkan, klik Merge pull request → Confirm merge. GitHub → Actions → pages build and deployment; pastikan run untuk main terbaru berhasil. Jika gagal, buka log build dan kirimkan pesan error. Tidak perlu mengubah DNS atau Custom domain.
9. Pada website, periksa semua menu, artikel lama, foto, dan halaman Scientific Tools & Data. Ctrl+F5 bila perlu. Pada Pages CMS, buka proyek branch main dan refresh. Admin → Configuration untuk memeriksa validasi. Coba edit judul/teks atau tambah entry uji yang tidak rahasia, simpan dan cek hasil deployment. Hapus entry uji melalui CMS bila tidak diperlukan.

## C. Mengelola konten melalui CMS
- Home: nama, tagline, foto profil, intro dan daftar bidang penelitian.
- About Me, Research page, Publications page, Teaching page, Articles page, Scientific Tools & Data page, Scholarships page, Contact: edit judul, deskripsi, konten dan optional layout sections. Jangan menghapus file halaman utama.
- Research projects, Publications, Teaching resources, Articles, Tools, datasets & code, Scholarship resources: pilih New Entry, isi judul dan kolom yang tersedia, Save. Halaman detail dibuat otomatis oleh Jekyll; daftar mengikuti collection.
- Publications: tahun berupa angka, isi judul, penulis, jurnal/penerbit dan URL resmi DOI bila tersedia. Jangan membuat rujukan palsu.
- Additional pages: buat entry Markdown baru, isi judul dan konten; aktifkan Show in navigation bila ingin tampil di menu. Link halaman dibentuk dari nama file. Jangan ubah nama file lama kecuali siap menangani perubahan URL.
- Optional layout sections: tambah blok Text section, Two columns, Image left, Image right atau Card gallery. Isi field yang muncul, urutkan blok di editor. Semua blok ditampilkan di bawah isi utama; bukan editor bebas drag-and-drop seperti Google Sites. Pada layar kecil kolom akan bertumpuk.
- Media: gambar publik; file besar dan data penelitian sebaiknya ditautkan melalui penyimpanan eksternal yang sesuai. Jangan unggah data rahasia, credential atau informasi mahasiswa.
- Header, footer & site identity: ubah nama header, logo, favicon, nama/footer tagline, afiliasi, lokasi, email publik, judul/deskripsi SEO serta tautan akademik HTTPS (Google Scholar, ORCID, Scopus, dan lainnya). Favicon bawaan sudah bulat dengan sudut transparan; jika mengganti file, gunakan PNG transparan berbentuk lingkaran agar tetap bulat. Foto hero dikelola terpisah dari ikon header.
- Navigation manager: ubah label, urutan, tambah/hapus tautan menuju halaman yang ada. Gunakan alamat internal seperti `/research.html`; periksa tautannya setelah menyimpan. Additional pages dapat muncul otomatis melalui Show in navigation (hindari duplikasi).
- Appearance settings: pilih palet, warna header/footer/aksen, font, ukuran judul, density compact/comfortable, header inline/stacked dan footer split/centered. Pilihan terbatas pada preset yang sudah disiapkan; tidak ada editor CSS bebas atau preview desain langsung di CMS. Simpan lalu periksa hasil deployment.
- Teaching tetap mempertahankan isi lama; nama bidang Sensors & IoT diterapkan pada Home, About Me, dan Research. Materi kuliah dapat diubah sendiri sesuai kebutuhan.
- Save di main memicu publikasi. Draft lokal di CMS bukan mekanisme penyimpanan rahasia di GitHub publik.

## D. Jika bermasalah
- Actions: lihat detail build; bedakan kegagalan dengan pembatalan build yang digantikan commit baru.
- CMS: cek Configuration dan pesan validasi, periksa branch main.
- Bila perlu rollback, pulihkan dengan revert pull request di GitHub (bila opsi tersedia) atau commit pemulihan melalui GitHub Desktop. Jangan force push atau menghapus repo. Backup ZIP awal tetap disimpan.

## E. Batas pengujian
Sumber Jekyll dan YAML telah diperiksa; pratinjau HTML lokal dihasilkan dengan renderer pengganti terbatas, bukan build Jekyll asli. Browser Chromium digunakan untuk menguji tampilan desktop dan HP, daftar artikel, filter kategori/pencarian dan tombol menu. Tautan lokal diperiksa. Build Jekyll asli dan semua penyimpanan CMS harus diuji pada GitHub karena instalasi Jekyll tidak dapat diakses dari lingkungan pengujian. CMS block mengikuti dokumentasi Pages CMS tetapi belum diuji di akun pengguna. Publikasi, proyek, dataset, kontak, dan materi lama dari Google Sites belum dimigrasikan; tidak ada rujukan atau dataset fiktif yang ditambahkan. URL domain tetap github.io. 


## v4.23 — Activities dan FertiLab

### Activities
- Di Pages CMS, buka **Activity Tags** untuk menambah, mengedit, atau menghapus tag. Nama EN dan ID dapat diedit tanpa mengubah nama file tag. Atur angka Display order (angka kecil tampil dahulu). Jangan mengganti nama file tag yang telah dipakai karena referensi disimpan berdasarkan path file. Tag baru langsung tersedia pada daftar filter setelah deployment, termasuk jika belum digunakan. Referensi tag terhapus diabaikan di website.
- Buka **Activities** dan buat entri baru. Isi judul, tanggal, caption ID/EN, jenis media, dan satu atau beberapa tag. Untuk album foto, tambahkan gambar melalui Album photos, dengan caption per foto opsional. Cover dan thumbnail opsional; jika cover kosong, gambar pertama menjadi cover. Untuk satu foto, cukup isi Cover image; untuk video, isi cover dan URL https. Foto akan terbuka di lightbox; video dibuka di tab baru. Aktifkan Published untuk tampil di website, dan Include in Recent Activities on Home bila ingin disertakan pada Home. Home menampilkan kegiatan terpilih terbaru sesuai batas jumlah di pengaturan.
- Buka **Activities Settings** untuk menentukan kolom desktop (3–6), tablet (2–4), mobile (1–2), rasio thumbnail, dan batas kegiatan pada Home (3–6). Home tetap memakai tiga kolom desktop agar konsisten dengan bagian lain.
- Foto disimpan di `assets/activities-media/`. Kompres menjadi WebP sebelum upload (disarankan 1.200–1.600 px untuk foto besar, 480–640 px untuk thumbnail; ukuran 80–200 KB dan 20–50 KB merupakan target, bukan batas otomatis). CMS tidak otomatis mengompres file. Gunakan foto yang diizinkan untuk dipublikasikan dan hapus metadata lokasi jika perlu.
- Galeri awal kosong, tanpa foto atau kegiatan fiktif. Perubahan CMS muncul setelah GitHub Pages menyelesaikan build/deployment; lakukan refresh.

### FertiLab
- Aplikasi asli v2.0 dipertahankan byte-for-byte di `OilPalmFertilizationSimulator/index.html`. Detail bilingual di `_tools/fertilab.md`; urutan Featured Tools diatur pada Home - Featured Tools.
- Pengujian lokal: konfigurasi YAML/front matter, integritas aplikasi, simulasi default FertiLab di Chromium, serta CSS dan JS Activities dengan fixture DOM (filter multi-tag OR, arsip tahun, lazy loading, lightbox, keyboard, fokus, dan breakpoint). Build Jekyll penuh dan penyimpanan CMS nyata perlu diverifikasi setelah push.
