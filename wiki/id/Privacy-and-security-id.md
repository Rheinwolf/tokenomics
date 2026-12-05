<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>Privasi dan keamanan

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · **Bahasa Indonesia** · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> Halaman ini diterjemahkan dari bahasa Inggris dengan bantuan AI. [Versi bahasa Inggris](Privacy-and-security) yang berlaku; jika terjemahan berbeda, teks bahasa Inggris yang dipakai. Perbaikan sangat diterima: [cara membantu](Translations-id#documentation-and-wiki).

**Tokenomics tidak mengirim apa pun tentang Anda ke mana pun.** Tanpa telemetri. Secara bawaan sama sekali tidak ada permintaan jaringan.

## <a name="the-two-network-requests-both-opt-in"></a>Dua permintaan jaringan (keduanya opsional)

### <a name="daily-ecb-rate"></a>Kurs ECB harian

Hanya jika Anda memilih *Daily ECB rate* di `/tokenomics-setup`: paling banyak sekali sehari Tokenomics mengunduh kurs referensi publik Bank Sentral Eropa dari `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Tanpa akun, tanpa kunci, tanpa data tentang Anda dalam permintaannya (server ECB melihat alamat IP Anda, seperti situs web mana pun). Hasilnya disimpan di cache selama hari itu. Unduhan yang gagal (tidak ada internet, atau mata uang yang tidak dicantumkan ECB) juga dihitung sebagai permintaan hari itu. Dengan kurs tetap atau hanya USD, tidak ada permintaan.

### <a name="fable-weekly-limit"></a>Batas mingguan Fable

Hanya jika Anda menjawab *Yes* untuk batas mingguan Fable di `/tokenomics-setup`. Claude Code tidak meneruskan batas ini ke plugin, jadi Tokenomics menanyakannya kepada Anthropic dengan permintaan baca-saja yang sama yang dibuat Claude Code untuk `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`.

- Claude Code sendiri yang menambahkan login Anda ke permintaan itu. Tokenomics hanya memegang handle buram dan tidak pernah melihat token Anda.
- Permintaan itu tidak membawa apa pun tentang pekerjaan Anda. Dari jawabannya, hanya baris Fable (persen dan waktu reset) yang disimpan.
- Hanya selama modelnya Fable dan model ditampilkan (batas dan model dinyalakan, bukan mode ringkas), hanya pada langganan Claude (tempat Claude Code melaporkan batas 5h/7d) dengan login bearer.
- Hanya setelah giliran selesai, saat sesi dimulai atau saat Anda menyelesaikan `/tokenomics-setup` dengan *Yes* (jika pewaktunya mengizinkan), tidak pernah saat Anda diam. Semua sesi berbagi satu pewaktu 5 menit, jadi paling banyak sekitar satu permintaan setiap 5 menit. Permintaan yang gagal tidak diulang lebih cepat.
- Mematikannya di satu sesi menghentikannya di semua sesi; jawaban yang datang setelah itu dibuang.
- Jika `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` diatur, Claude Code menolak permintaan itu.

## <a name="what-it-reads"></a>Apa yang dibaca

- Angka sesi dari antarmuka plugin Claude Code: biaya, batas, konteks, waktu mulai, model, folder proyek
- Pesan obrolan terbaru Anda, **hanya selama `/tokenomics-setup`**, untuk menebak bahasa Anda; dihitung secara lokal, tidak pernah disimpan atau dikirim
- Jika Anda memilih batas mingguan Fable: jawaban penggunaan Anthropic, yang hanya baris Fable-nya disimpan

## <a name="the-only-program-it-runs"></a>Satu-satunya program yang dijalankan

`git`, dengan tiga perintah baca-saja yang tetap di folder proyek Anda (batas waktu 5 detik):

| Perintah | Untuk |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | nama branch |
| `git status --porcelain --untracked-files=all` | tanda `✗` untuk perubahan yang belum di-commit, file baru untuk panel perubahan |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

Masing-masing diawali dengan `git -c core.quotePath=false -c core.fsmonitor=false`: nama file dengan huruf non-Inggris ditampilkan apa adanya, dan git tidak menjalankan program pembantu yang bisa ditentukan oleh konfigurasi git milik sebuah repositori.

Perintah-perintah itu tidak mengubah apa pun dan tidak menghubungi server mana pun. Jawab *No* untuk proyek + git di `/tokenomics-setup` dan biarkan panel perubahan tertutup, maka tidak ada satu pun yang berjalan.

## <a name="what-it-stores"></a>Apa yang disimpan

Di penyimpanan plugin lokal Claude Code, hanya di komputer Anda:

- pilihan penyiapan Anda
- biaya sesi hari ini untuk total harian: dua angka per sesi (yang ditambahkannya hari ini dan totalnya sejauh ini), dengan kunci waktu mulainya, disimpan sampai keesokan harinya
- periode batas mana yang sudah diberitahukan, agar pemberitahuan batas hanya muncul sekali
- jika Anda memilihnya, kurs ECB hari itu untuk mata uang Anda
- jika Anda memilihnya, pembacaan mingguan Fable terakhir (persen dan waktu reset), dan waktu permintaan Fable terakhir (pewaktu 5 menit bersama), dihapus saat Anda mematikannya

## <a name="reporting-a-security-problem"></a>Melaporkan masalah keamanan

Secara pribadi, melalui [tab Security](https://github.com/Rheinwolf/tokenomics/security) repositori → **Report a vulnerability**. Rinciannya di [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/id/SECURITY.md).
