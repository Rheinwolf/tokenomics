<!-- translation: ACCESSIBILITY.md 94e2661802b7affc -->
# <a name="accessibility"></a>Aksesibilitas

<!-- languages -->
[English](../../ACCESSIBILITY.md) · [简体中文](../zh-Hans/ACCESSIBILITY.md) · [हिन्दी](../hi/ACCESSIBILITY.md) · [Español](../es/ACCESSIBILITY.md) · [العربية](../ar/ACCESSIBILITY.md) · [Français](../fr/ACCESSIBILITY.md) · [বাংলা](../bn/ACCESSIBILITY.md) · [Português](../pt/ACCESSIBILITY.md) · [Русский](../ru/ACCESSIBILITY.md) · **Bahasa Indonesia** · [اردو](../ur/ACCESSIBILITY.md) · [Deutsch](../de/ACCESSIBILITY.md) · [日本語](../ja/ACCESSIBILITY.md) · [Italiano](../it/ACCESSIBILITY.md) · [Polski](../pl/ACCESSIBILITY.md) · [Nederlands](../nl/ACCESSIBILITY.md)
<!-- /languages -->

> [!NOTE]
> Halaman ini diterjemahkan dari bahasa Inggris dengan bantuan AI. [Versi bahasa Inggris](../../ACCESSIBILITY.md) yang berlaku; jika terjemahan berbeda, teks bahasa Inggris yang dipakai. Perbaikan sangat diterima: [cara membantu](CONTRIBUTING.md#the-documentation).

Tokenomics harus bisa dibaca semua orang, termasuk orang dengan buta warna atau penglihatan lemah.

## <a name="what-we-do"></a>Apa yang kami lakukan

- **Warna tidak pernah menjadi satu-satunya tanda.** Kuning selalu disertai `△`, merah dengan `▲`, dan setiap nilai juga ditulis sebagai angka (`context 82%`). Lampu lalu lintas tetap berfungsi bagi penderita buta warna merah-hijau.
- **Hanya teks.** Bilah adalah teks biasa yang digambar oleh Claude Code sendiri, jadi mengikuti tema Claude Code Anda (terang atau gelap), ukuran font, dan zoom apa pun yang Anda pakai.
- **Tenang secara bawaan.** Hanya nilai yang bisa habis yang diberi warna; selebihnya tetap redup. Tidak ada yang berkedip atau bergerak.
- **Jumlah informasi bisa diatur.** `/tokenomics-setup` menanyakan setiap item satu per satu, dengan penjelasan, dan `/tokenomics` beralih ke bilah ringkas dan kembali lagi.
- **Bahasa Anda untuk penyiapan dan bantuan.** `/tokenomics-setup` dan `/tokenomics-explain` tersedia dalam 8 bahasa; penyiapan bertanya lebih dulu dan menerima ejaan nama bahasa apa pun. Dokumentasi dan wiki tersedia dalam 16 bahasa, dengan bilah bahasa di bagian atas setiap halaman.
- **Hanya papan ketik.** Semuanya berjalan melalui perintah garis miring dan dialog pertanyaan milik Claude Code; tidak perlu tetikus.

## <a name="supported-environments"></a>Lingkungan yang didukung

- Aplikasi desktop Claude Code (tab Code) di Windows dan macOS
- Claude Code di terminal

Diuji oleh pengelola di Windows 11 dengan aplikasi desktop, tema gelap.

## <a name="known-limitations"></a>Keterbatasan yang diketahui

- **Pembaca layar:** bilah adalah teks biasa, tetapi cara pengumumannya bergantung pada Claude Code dan pembaca layar Anda. Ini belum diuji.
- **Bilah itu sendiri berbahasa Inggris** (label seperti `context`, `limit`, `resets in`). Hanya teks penyiapan dan penjelasan yang diterjemahkan.
- **Terjemahan** selain bahasa Inggris dan Jerman belum ditinjau oleh penutur asli. Dokumen dan halaman wiki terjemahan dibuat dengan bantuan AI; jika ada perbedaan, teks bahasa Inggris yang berlaku.
- **Warna** adalah warna tema Claude Code untuk berhasil, peringatan, dan galat; Tokenomics tidak bisa mengubahnya.

## <a name="reporting-a-barrier"></a>Melaporkan hambatan

Jika ada yang sulit dibaca atau dipakai, mohon buka sebuah [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) dan jelaskan apa yang Anda pakai (misalnya pembaca layar, kontras tinggi, zoom). Masalah aksesibilitas diperlakukan sebagai bug.
