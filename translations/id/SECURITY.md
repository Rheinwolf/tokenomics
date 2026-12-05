<!-- translation: SECURITY.md 6b5bfc62915a7507 -->
# <a name="security-policy"></a>Kebijakan Keamanan

<!-- languages -->
[English](../../SECURITY.md) · [简体中文](../zh-Hans/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Español](../es/SECURITY.md) · [العربية](../ar/SECURITY.md) · [Français](../fr/SECURITY.md) · [বাংলা](../bn/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · **Bahasa Indonesia** · [اردو](../ur/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [日本語](../ja/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Nederlands](../nl/SECURITY.md)
<!-- /languages -->

> [!NOTE]
> Halaman ini diterjemahkan dari bahasa Inggris dengan bantuan AI. [Versi bahasa Inggris](../../SECURITY.md) yang berlaku; jika terjemahan berbeda, teks bahasa Inggris yang dipakai. Perbaikan sangat diterima: [cara membantu](CONTRIBUTING.md#the-documentation).

## <a name="supported-versions"></a>Versi yang didukung

Hanya rilis terbaru yang mendapat perbaikan keamanan. Mohon perbarui sebelum melapor (lihat *Memperbarui* di README).

| Versi | Didukung |
|---|---|
| rilis terbaru | ✅ |
| yang lebih lama | ❌ |

## <a name="reporting-a-vulnerability"></a>Melaporkan kerentanan

**Mohon jangan membuka issue publik untuk masalah keamanan.**

Sebagai gantinya, laporkan secara pribadi melalui GitHub:

1. Buka [tab Security](https://github.com/Rheinwolf/tokenomics/security) repositori ini.
2. Klik **Report a vulnerability**.
3. Jelaskan apa yang Anda temukan, cara mereproduksinya, dan versi mana yang Anda pakai.

Hanya Anda dan pengelola yang bisa melihat laporan itu. Tokenomics adalah proyek hobi yang dikelola satu orang, jadi balasan diberikan sebisanya: biasanya dalam seminggu. Setelah perbaikan dirilis, nama Anda akan dicantumkan di catatan rilis kecuali Anda tidak menginginkannya.

## <a name="what-counts-as-a-security-issue"></a>Apa yang dianggap masalah keamanan

Misalnya:

- Tokenomics mengirim data apa pun tentang Anda ke mana pun (ia dirancang untuk tidak mengirim apa pun)
- Tokenomics membuat permintaan jaringan apa pun selain unduhan ECB harian yang opsional dan permintaan batas mingguan Fable yang opsional, atau membuatnya saat Anda tidak memilihnya
- Tokenomics menjalankan apa pun selain tiga perintah git baca-saja yang terdokumentasi
- Tokenomics membaca data di luar yang dicantumkan README, atau menyimpannya
- Cara untuk membuat Tokenomics menjalankan kode atau perintah yang diberikan orang lain

Gangguan tampilan, angka yang salah, atau kesalahan terjemahan adalah bug biasa: untuk itu, mohon buka issue biasa.

## <a name="security-design"></a>Rancangan keamanan

Apa yang dilakukan dan tidak dilakukan Tokenomics, agar Anda bisa memeriksanya sendiri di `hooks/`:

- **Tanpa akses jaringan secara bawaan.** Tanpa telemetri. Ada dua permintaan, keduanya opsional: kurs referensi harian publik ECB (`ecb.europa.eu`), paling banyak sekali sehari (unduhan yang gagal juga dihitung), tanpa data apa pun tentang Anda; dan batas mingguan Fable dari endpoint penggunaan Anthropic (`api.anthropic.com/api/oauth/usage`), paling sering sekitar setiap 5 menit, hanya selama modelnya Fable pada langganan Claude. Untuk yang itu, Claude Code sendiri yang menambahkan login Anda; Tokenomics hanya memegang handle buram, tidak pernah tokennya, dan tidak mengirim apa pun tentang pekerjaan Anda.
- **Satu program, baca-saja.** Ia hanya menjalankan `git`, dengan tiga perintah baca-saja yang tetap (`rev-parse`, `status`, `diff --numstat`), secara lokal di folder proyek, dengan batas waktu 5 detik. Perintah-perintah itu mematikan pemantau sistem file git, program diff eksternal, dan pengonversi teks, sehingga konfigurasi git milik sebuah repositori tidak bisa membuatnya menjalankan program lain. Dengan *No* untuk proyek + git di `/tokenomics-setup` dan panel perubahan tertutup, tidak ada yang dijalankan.
- **Pembacaan minimal.** Angka sesi dari antarmuka plugin Claude Code; pesan obrolan terbaru Anda hanya selama `/tokenomics-setup`, untuk menebak bahasa Anda, tidak pernah disimpan atau dikirim; jika Anda memilihnya, baris Fable dari jawaban penggunaan Anthropic.
- **Penyimpanan minimal.** Hanya pilihan penyiapan Anda, biaya sesi hari ini (dua angka per sesi, disimpan sampai keesokan harinya) dan periode batas mana yang sudah diberitahukan, dan, jika Anda memilihnya, kurs ECB terakhir, pembacaan mingguan Fable terakhir, dan waktu permintaan Fable terakhir (dihapus saat Anda mematikannya), di penyimpanan plugin lokal Claude Code.
- **Tanpa dependensi.** Tidak ada paket dari npm atau dari mana pun; semua kode ada di repositori ini.

Lihat bagian **Privasi** di [README](README.md) untuk daftar lengkapnya.
