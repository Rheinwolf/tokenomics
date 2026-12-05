<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>Apa yang ditampilkan bilah

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · **Bahasa Indonesia** · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> Halaman ini diterjemahkan dari bahasa Inggris dengan bantuan AI. [Versi bahasa Inggris](What-the-bar-shows) yang berlaku; jika terjemahan berbeda, teks bahasa Inggris yang dipakai. Perbaikan sangat diterima: [cara membantu](Translations-id#documentation-and-wiki).

Dari kiri ke kanan:

| Segmen | Contoh | Catatan |
|---|---|---|
| Nama dan versi | `Tokenomics 0.29.0` | selalu pertama |
| Waktu sesi | `1h30m` | sejak sesi dimulai (sesi yang dilanjutkan dihitung dari awal pertamanya) |
| Biaya atau nilai | `API value this session: $4.37` | lihat [[Angka biaya|The-cost-figure-id]] |
| Batas 5 jam | `5h limit 41% · resets in 1h59m` | hanya langganan |
| Batas 7 hari | `7d limit 17% · resets in 3d11h` | hanya langganan |
| Konteks | `context 38%` | seberapa penuh jendela konteks model |
| Model | `Opus 5.5` | dengan **batas mingguan Fable** menyala dan Fable sebagai model: `Fable 5.2 · 7d limit 42% · resets in 3d11h`, dalam warna [[Lampu lalu lintas|Traffic-light-id]]; model lain hanya menampilkan namanya |
| Proyek dan git | `my-project · main ✗` | nama folder, branch, `✗` = perubahan yang belum di-commit |
| Baris | `+120 / −30 lines` | baris yang belum di-commit dibandingkan commit terakhir; per file di panel perubahan (`/tokenomics-changes`) |
| Biaya per baris | `$0.02 / line` | biaya sesi dibagi baris yang diubah; sekadar iseng, bukan ukuran kualitas |
| Hari ini | `today $12.40` | yang ditambahkan semua sesi di komputer ini hari ini (biaya atau nilai API); ditampilkan jika berbeda dari biaya sesi ini. Sesi yang berjalan melewati tengah malam hanya menambahkan bagian setelahnya |

Batas dan konteks memakai [[Lampu lalu lintas|Traffic-light-id]]. Dengan peringatan biaya yang diatur di [[Penyiapan|Setup-id]], biaya juga: `△` pada jumlah pertama, `▲` pada jumlah kedua.

Dengan **pemberitahuan batas** menyala, pemberitahuan singkat seperti `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` muncul sekali saat sebuah batas melewati 75 %, dan baru muncul lagi setelah batas itu direset. Dengan batas mingguan Fable menyala, bunyinya `▲ Fable 7d limit 78%`.

**Tidak ada yang ditebak.** Jika Claude Code tidak memberikan suatu nilai (misalnya batas pada tagihan API, atau konteks sebelum jawaban pertama), segmen itu dihilangkan begitu saja.
