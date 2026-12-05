<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Berkontribusi pada Tokenomics

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · **Bahasa Indonesia** · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> Halaman ini diterjemahkan dari bahasa Inggris dengan bantuan AI. [Versi bahasa Inggris](../../CONTRIBUTING.md) yang berlaku; jika terjemahan berbeda, teks bahasa Inggris yang dipakai. Perbaikan sangat diterima: [cara membantu](CONTRIBUTING.md#the-documentation).

Terima kasih sudah ingin membantu! Laporan bug, ide, terjemahan, dan kode semuanya diterima.

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>Melaporkan bug atau meminta fitur

Buka sebuah [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) dan pilih templat yang sesuai. Mohon sertakan versi Tokenomics Anda (bilah diawali dengan `Tokenomics x.y.z`).

Masalah keamanan melalui jalur pribadi di [SECURITY.md](SECURITY.md), bukan issue publik.

## <a name="translations"></a>Terjemahan

Teks penyiapan dan `/tokenomics-explain` ada di `hooks/lang.ts` dan `hooks/explain.ts`. Koreksi dari penutur asli sangat diharapkan. Bahasa baru memerlukan:

1. sebuah entri di `LANGS` dalam `hooks/lang.ts` (nama, ejaan, kata yang sering dipakai, teks penyiapan)
2. sebuah entri di `TEXTS` dalam `hooks/explain.ts`

Bilah itu sendiri tetap dalam bahasa Inggris.

### <a name="the-documentation"></a>Dokumentasi

README, file ini, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) dan wiki tersedia dalam 15 bahasa lain: 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski dan Nederlands. Semuanya diterjemahkan dengan bantuan AI, dan bahasa Inggris tetap menjadi versi utama. Terjemahan dokumen ada di [`translations/`](../../translations), satu folder per bahasa (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`) dengan nama file yang sama seperti dalam bahasa Inggris. Halaman wiki suatu bahasa ada di `wiki/<code>/` dan diakhiri dengan kodenya, misalnya `FAQ-de`.

- Perbaiki terjemahan dengan pull request yang hanya mengubah file itu.
- Biarkan baris pertama (`<!-- translation: … -->`), bilah bahasa, dan tautan apa adanya.
- Baris pertama memuat checksum teks bahasa Inggris yang menjadi dasar terjemahan. Saat teks bahasa Inggris berubah, `test/translations.test.ts` gagal sampai setiap terjemahan menyusul, sehingga terjemahan tidak bisa tertinggal. Jika Anda mengubah dokumen atau halaman wiki bahasa Inggris, sebutkan di pull request Anda; Anda tidak harus menerjemahkannya sendiri.
- Issue, diskusi, dan pull request boleh ditulis dalam bahasa Anda sendiri.

## <a name="working-on-the-code"></a>Mengerjakan kode

### <a name="setup"></a>Penyiapan

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Anda memerlukan [Node.js](https://nodejs.org/) 22.18 atau lebih baru untuk menjalankan pemeriksaan. Tidak ada paket yang perlu dipasang.

### <a name="checks"></a>Pemeriksaan

Jalankan sebelum setiap pull request:

```
node --test "test/*.test.ts"
```

Untuk laporan cakupan, tambahkan `--experimental-test-coverage`. Pemeriksaan yang sama berjalan otomatis di GitHub (Ubuntu dan Windows) untuk setiap push dan pull request; lihat `.github/workflows/ci.yml`. Kasus tepi baru dimasukkan ke `test/edge.test.ts`.

### <a name="rules-that-matter"></a>Aturan penting

- **Berikan `$` hanya ke fungsi yang dideklarasikan di bagian atas file.** Claude Code menolak mod yang meneruskan `$` ke fungsi bersarang, dan versi lama tetap berjalan diam-diam.
- **Tanpa akses jaringan baru, tanpa program baru.** Tokenomics tidak mengirim apa pun tentang pengguna, tidak membuat permintaan apa pun selain unduhan ECB harian yang opsional dan permintaan batas mingguan Fable yang opsional, dan hanya menjalankan tiga perintah git baca-saja yang terdokumentasi. Hal lain apa pun memerlukan alasan yang sangat kuat dan pembaruan bagian Privasi di README serta SECURITY.md.
- **Logika murni masuk ke `hooks/format.ts`**, agar bisa diuji dengan Node biasa.
- **Data yang hilang menyembunyikan segmen.** Jangan pernah menebak atau mengarang nilai.
- **Bahasa Inggris** untuk kode, komentar, dan bilah.

### <a name="versions"></a>Versi

Rilis berjalan otomatis. Saat versi baru sampai di `main`, GitHub Actions menjalankan pemeriksaan, membuat tag `vX.Y.Z` dan rilis dengan bagian versi itu dari `CHANGELOG.md` sebagai catatan; bagian yang tidak ada membuat rilis gagal. GitHub Actions juga menerbitkan versi itu sebagai paket npm `@rheinwolf/tokenomics-bar` di GitHub Packages, bersama versi rilis mana pun yang masih belum ada di sana. Push ke `main` tanpa versi baru tidak merilis apa pun. Dependabot menjaga GitHub Actions tetap mutakhir.

Setiap rilis mengubah versi di semua tempat ini, dan `test/version.test.ts` memastikan semuanya cocok:

- `.claude-plugin/plugin.json` dan `.claude-plugin/marketplace.json`
- `VERSION` di `hooks/explain.ts`
- baris `**Version x.y.z**` dan contoh bilah di `README.md`
- contoh bilah di `wiki/Home.md` dan baris pertama di `wiki/What-the-bar-shows.md`
- tempat-tempat yang sama di terjemahan: `translations/*/README.md`, `wiki/*/Home-*.md` dan `wiki/*/What-the-bar-shows-*.md`
- entri baru di bagian atas `CHANGELOG.md`

### Wiki

Halaman [wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-id) ada di folder `wiki/`, terjemahannya di `wiki/<code>/`. Sunting di sana, dalam pull request seperti perubahan lainnya; setiap push ke `main` menyalin folder itu ke wiki dan menggantikan isinya, jadi perubahan yang dibuat di editor web wiki tidak bertahan.

Dalam pull request Anda boleh membiarkan versinya; pengelola mengaturnya saat merilis.

## <a name="pull-requests"></a>Pull request

Buat kecil dan fokus pada satu hal, jelaskan apa yang berubah dan mengapa, dan isi daftar periksa di templat.

Setiap perubahan, termasuk milik pengelola, masuk ke `main` melalui pull request sebagai tepat satu commit, dan setiap pull request yang digabungkan menjadi rilis dengan nomor versinya sendiri.

Dengan berkontribusi, Anda setuju bahwa karya Anda diterbitkan di bawah [lisensi MIT](../../LICENSE) proyek ini, dan Anda mengikuti [Kode Etik](CODE_OF_CONDUCT.md).
