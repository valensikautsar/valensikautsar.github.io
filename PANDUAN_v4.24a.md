# Academic v4.24a — Scientific Tools Maintenance

Patch tambahan untuk website v4.23. Pull Origin dahulu, ekstrak ZIP, salin isinya ke root repository, replace file yang sama, lalu commit dan push. Jangan menghapus folder repository.

- `soiltexture/`: HTML v7 yang diberikan, tanpa perubahan algoritma; favicon Academic Blue.
- `OilPalmFertilizationSimulator/`: HTML v2.0 tanpa sitasi aplikasi yang diberikan; kredit pengembang bilingual (Tim Riset Nutrisi dan Pemupukan Kelapa Sawit / Oil Palm Nutrition and Fertilization Research Team), metadata dua ekspor XLSX, JSON-LD versi 2.0 dan favicon Botanical Green. Referensi ilmiah dipertahankan.
- `_tools/fertilab.md`: halaman detail dari patch v4.23, pengembang dan deskripsi fitur sitasi diselaraskan. Jika sudah mengedit halaman ini melalui CMS setelah v4.23, tinjau diff sebelum commit agar perubahan CMS tidak tertimpa.

Uji lokal Chromium dengan HTML dimuat ke halaman: klasifikasi 40% pasir + 40% debu = 20% lempung (loam), peralihan ID/EN, ekspor XLSX; FertiLab simulasi default, footer ID/EN, ekspor simulasi dan ekspor perbandingan strategi. Tidak ada page error selama uji. YAML dan JSON-LD valid, file favicon tersedia. Navigasi file:// dibatasi lingkungan; favicon tab dan deployment GitHub Pages belum diuji langsung.

Pembaruan lain (galeri, dokumentasi lama, album lintas tahun, empat favicon lain) ditunda. Tidak ada perubahan pada CMS global, Home, SEO global atau Analytics.
