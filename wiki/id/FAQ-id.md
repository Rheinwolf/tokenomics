<!-- translation: FAQ 32a4ad001c5b3d21 -->
# <a name="faq"></a>Pertanyaan umum

<!-- languages -->
[English](FAQ) · [简体中文](FAQ-zh-Hans) · [हिन्दी](FAQ-hi) · [Español](FAQ-es) · [العربية](FAQ-ar) · [Français](FAQ-fr) · [বাংলা](FAQ-bn) · [Português](FAQ-pt) · [Русский](FAQ-ru) · **Bahasa Indonesia** · [اردو](FAQ-ur) · [Deutsch](FAQ-de) · [日本語](FAQ-ja) · [Italiano](FAQ-it) · [Polski](FAQ-pl) · [Nederlands](FAQ-nl)
<!-- /languages -->

> [!NOTE]
> Halaman ini diterjemahkan dari bahasa Inggris dengan bantuan AI. [Versi bahasa Inggris](FAQ) yang berlaku; jika terjemahan berbeda, teks bahasa Inggris yang dipakai. Perbaikan sangat diterima: [cara membantu](Translations-id#documentation-and-wiki).

**Apakah Tokenomics berbayar?**
Tidak. Tokenomics gratis dan sumber terbuka di bawah lisensi MIT, dan tidak membuat panggilan model sendiri.

**Apakah "API value" uang yang saya hemat?**
Tidak. Itu adalah biaya sesi dengan harga daftar API; harga paket Anda tidak dikurangkan. Lihat [[Angka biaya|The-cost-figure-id]].

**Mengapa bilahnya berbahasa Inggris?**
Agar terbaca sama bagi semua orang dan tetap pendek. Penyiapan, `/tokenomics-explain`, dokumentasi, dan wiki ini diterjemahkan; lihat [[Terjemahan|Translations-id]].

**Apakah Tokenomics ada di direktori plugin resmi Anthropic?**
Belum. Saat ini direktori itu hanya menerima plugin dengan kode sendiri (mod) dari organisasi terverifikasi. Sebagai gantinya, Tokenomics dipasang dari marketplace GitHub miliknya sendiri, lihat [[Instalasi|Installation-id]].

**Bisakah Tokenomics dibuat sebagai skill biasa?**
Tidak. Skill adalah instruksi teks untuk Claude. Skill tidak bisa menggambar bilah permanen, dan Claude sendiri tidak bisa melihat biaya atau batas sesi. Hanya kode yang berjalan di dalam Claude Code yang bisa.

**Apakah ini memperlambat Claude Code?**
Tidak ada efek yang terasa. Ia membaca angka yang sudah dimiliki Claude Code, dan menjalankan tiga perintah git singkat saat sesi dimulai dan setelah setiap giliran.

**Mengapa namanya tokenomics-bar?**
Nama `tokenomics` sudah dipakai plugin lain. Bilah dan perintahnya tetap bernama Tokenomics.
