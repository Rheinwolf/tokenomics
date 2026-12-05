<!-- translation: Setup bc48bf589a2f11d7 -->
# <a name="setup"></a>Penyiapan

<!-- languages -->
[English](Setup) · [简体中文](Setup-zh-Hans) · [हिन्दी](Setup-hi) · [Español](Setup-es) · [العربية](Setup-ar) · [Français](Setup-fr) · [বাংলা](Setup-bn) · [Português](Setup-pt) · [Русский](Setup-ru) · **Bahasa Indonesia** · [اردو](Setup-ur) · [Deutsch](Setup-de) · [日本語](Setup-ja) · [Italiano](Setup-it) · [Polski](Setup-pl) · [Nederlands](Setup-nl)
<!-- /languages -->

> [!NOTE]
> Halaman ini diterjemahkan dari bahasa Inggris dengan bantuan AI. [Versi bahasa Inggris](Setup) yang berlaku; jika terjemahan berbeda, teks bahasa Inggris yang dipakai. Perbaikan sangat diterima: [cara membantu](Translations-id#documentation-and-wiki).

```
/tokenomics-setup
```

Penyiapan berjalan di dialog pertanyaan milik Claude Code sendiri, satu pertanyaan sekali tampil, masing-masing dengan penjelasan singkat. Anda bisa membatalkan di pertanyaan mana pun; tidak ada yang berubah dalam hal itu.

## <a name="language"></a>Bahasa

*Which language do you speak?* English selalu ditawarkan. Opsi kedua adalah bahasa yang dideteksi Tokenomics dari pesan terbaru Anda, misalnya `Deutsch (detected)`. Anda juga bisa mengetik bahasa apa pun di **Other**, dalam bahasa Inggris atau bahasa Anda sendiri: `German`, `Deutsch` dan `I speak German` semuanya bisa.

Teks penyiapan dan penjelasan tersedia dalam English, Deutsch, Français, Español, Italiano, Polski, Nederlands dan Português. Bahasa lain memakai bahasa Inggris. Lihat [[Terjemahan|Translations-id]].

## <a name="one-question-per-item"></a>Satu pertanyaan per item

Setiap item ditanyakan tersendiri, dengan contoh, dan dijawab dengan **Yes** atau **No**:

| Item | Contoh | Catatan |
|---|---|---|
| Batas penggunaan | `5h limit 41%` | batas 5 jam dan 7 hari, hanya langganan, warna [[Lampu lalu lintas|Traffic-light-id]] |
| Waktu reset | `resets in 1h59m` | ditampilkan di belakang setiap batas |
| Konteks | `context 38%` | seberapa penuh jendela konteks |
| Model | `Opus 5.5` | |
| Proyek + git | `my-project · main ✗` | menjalankan tiga perintah git baca-saja secara lokal; *No* tidak menjalankan satu pun |
| Baris yang diubah | `+120 / −30 lines` | hanya ditanyakan jika proyek + git *Yes* |
| Biaya per baris | `$0.02 / line` | hanya ditanyakan jika baris yang diubah *Yes* |
| Total hari ini | `today $12.40` | semua sesi hari ini di komputer ini, disimpan secara lokal |
| Waktu sesi | `1h30m` | |

Angka biaya selalu tampil. Untuk mengubah satu jawaban nanti, cukup jalankan penyiapan lagi.

## <a name="cost-warning"></a>Peringatan biaya

Biaya berubah menjadi kuning `△` pada jumlah pertama dan merah `▲` pada jumlah kedua, dalam USD. Pilih `$10 / $25`, **No warning**, atau ketik jumlah Anda sendiri di **Other**: `5/20`, `$5 - $20` atau satu jumlah seperti `8` (hanya kuning).

## <a name="limit-notice"></a>Pemberitahuan batas

*Yes* menampilkan pemberitahuan singkat saat batas 5h, 7d atau batas mingguan Fable melewati 75 %, sekali per batas dan periode reset. Hanya ditanyakan jika batas penggunaan ditampilkan.

## <a name="fable-weekly-limit"></a>Batas mingguan Fable

*Yes* menampilkan batas mingguan Fable Anda di belakang nama model, misalnya `Fable 5.2 · 7d limit 42%`, hanya selama modelnya Fable. Claude Code tidak meneruskan batas ini ke plugin, jadi Tokenomics menanyakannya kepada Anthropic: permintaan yang sama yang dibuat `/usage`, paling sering sekitar setiap 5 menit, hanya pada langganan Claude dan tidak dalam mode ringkas, dengan login Anda yang ditambahkan oleh Claude Code (Tokenomics tidak pernah melihat tokennya). Lihat [[Privasi dan keamanan|Privacy-and-security-id]]. Hanya ditanyakan jika batas dan model ditampilkan; jawaban apa pun selain *Yes* yang tegas membiarkannya mati.

## <a name="second-currency"></a>Mata uang kedua

Dolar selalu tetap ada. Jika mau, tambahkan EUR, GBP, CHF atau kode mata uang apa pun yang Anda ketik.

## <a name="rate"></a>Kurs

Dua pilihan:

- **Daily ECB rate (internet)**: opsional. Sekali sehari Tokenomics mengunduh kurs referensi publik Bank Sentral Eropa (sekitar 30 mata uang). Bilah menampilkan tanggalnya: `$4.37 (≈ 4.16 EUR · ECB 2026-11-26)`. Lihat [[Privasi dan keamanan|Privacy-and-security-id]].
- **Kurs tetap**: ketik di **Other** berapa nilai 1 USD dalam mata uang Anda, misalnya `0.92`. Sama sekali tanpa internet. Bilah menampilkan kursnya: `$4.37 (≈ 4.02 EUR @ 0.92)`.

Jika ECB tidak punya kurs untuk mata uang Anda, atau Anda sedang offline, nilai yang dikonversi dihilangkan (kurs terakhir yang diketahui pada hari itu tetap dipakai).

## <a name="quick-switch"></a>Beralih cepat

`/tokenomics` beralih antara bilah **ringkas** (biaya, batas dan konteks, tanpa waktu reset) dan **pilihan Anda sendiri** dari penyiapan.

## <a name="saved-for-every-session"></a>Disimpan untuk setiap sesi

Pilihan Anda disimpan di penyimpanan plugin lokal Claude Code dan berlaku untuk setiap sesi. `/tokenomics-reset` kembali ke bawaan (semuanya terlihat, hanya USD, tanpa peringatan biaya, pemberitahuan batas menyala, tanpa batas mingguan Fable) dan mempertahankan bahasa Anda.
