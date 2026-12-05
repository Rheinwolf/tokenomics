<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>Pemecahan masalah

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · **Bahasa Indonesia** · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> Halaman ini diterjemahkan dari bahasa Inggris dengan bantuan AI. [Versi bahasa Inggris](Troubleshooting) yang berlaku; jika terjemahan berbeda, teks bahasa Inggris yang dipakai. Perbaikan sangat diterima: [cara membantu](Translations-id#documentation-and-wiki).

## <a name="the-bar-does-not-show"></a>Bilah tidak muncul

- Periksa apakah `tokenomics-bar` terpasang dan aktif di pengelolaan plugin Claude Code.
- Cari **baris abu-abu** di obrolan yang diawali dengan `tokenomics-bar`, misalnya `reload failed: …` atau `hooks module did not load: …`. Baris itu menyebutkan masalahnya. Mohon tempelkan ke [laporan bug](https://github.com/Rheinwolf/tokenomics/issues/new/choose).
- Bilah menyembunyikan dirinya selama Claude Code belum melaporkan angka apa pun. Kirim satu pesan dan bilah akan muncul.
- Jika pita di atas prompt sedang diciutkan, bentangkan lagi.

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>Bilah hilang setelah pembaruan Claude Code

Tokenomics dibangun di atas antarmuka mod Claude Code, yang ditandai Claude Code sebagai Early Access (akses awal): antarmuka ini bisa berubah antarversi Claude Code tanpa pemberitahuan. Jika bilah hilang tepat setelah pembaruan:

- Cari **baris abu-abu** yang dijelaskan di atas dan tempelkan ke [laporan bug](https://github.com/Rheinwolf/tokenomics/issues/new/choose), bersama versi Claude Code Anda.
- Perbarui Tokenomics (lihat [[Instalasi|Installation-id]]); mungkin perbaikannya sudah keluar.

## <a name="a-command-is-missing-from-the--list"></a>Sebuah perintah tidak ada di daftar `/`

Claude Code membaca daftar perintah saat sesi dimulai. Mulai sesi baru. Sampai saat itu, fungsi yang sama berjalan dengan spasi: `/tokenomics setup`, `/tokenomics explain`, `/tokenomics reset`.

## <a name="no-5h--7d-limits"></a>Tidak ada batas 5h / 7d

Batas hanya ada pada langganan, dan hanya setelah jawaban pertama dalam sesi. Pada tagihan API, batas sengaja dihilangkan.

## <a name="no-project-or-branch"></a>Tidak ada proyek atau branch

Folder itu bukan repositori git, git tidak terpasang, atau Anda menjawab *No* untuk proyek + git di `/tokenomics-setup`.

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>Git tidak ada, lambat, atau foldernya tidak biasa

Tokenomics tidak pernah menunggu git dan tidak pernah menampilkan galat karenanya:

- **Git tidak terpasang** atau folder itu bukan repositori: proyek, branch, dan baris yang diubah dihilangkan begitu saja. Bagian lain dari bilah berjalan seperti biasa.
- **Git lambat** (repositori sangat besar): setiap perintah git dihentikan setelah 5 detik. Branch dan baris yang diubah lalu dihilangkan sampai penyegaran berikutnya, yang mencoba lagi.
- **Keluaran tidak biasa** (baris terpotong, nama file aneh): baris yang tidak bisa dibaca Tokenomics dilewati, tidak pernah ditebak. Nama file dengan umlaut atau huruf non-Inggris lainnya ditampilkan apa adanya.

## <a name="offline-or-the-ecb-is-unreachable"></a>Offline atau ECB tidak bisa dijangkau

Dengan kurs ECB harian menyala, Tokenomics menghubungi ECB paling banyak sekali sehari. Jika unduhan itu gagal, nilai yang dikonversi tetap memakai kurs terakhir yang dimilikinya; jika tidak ada, hanya dolar yang ditampilkan. Tidak ada yang menghalangi bilah. Percobaan berikutnya adalah keesokan harinya, atau langsung saat Anda menjalankan `/tokenomics-setup` lagi.

ECB mencantumkan sekitar 30 mata uang. Untuk mata uang yang tidak dicantumkannya, penyiapan memberi tahu di akhir; pilih kurs tetap sebagai gantinya.

## <a name="odd-numbers-from-claude-code"></a>Angka aneh dari Claude Code

Nilai negatif, hilang, atau tidak valid disembunyikan, tidak pernah ditampilkan sebagai `NaN` atau `-1%`. Batas di atas 100 % tetap merah dengan `▲`.

## <a name="the-cost-looks-different-from-my-invoice"></a>Biaya terlihat berbeda dari tagihan saya

Angka itu adalah perkiraan di sisi klien dengan harga daftar. Lihat [[Angka biaya|The-cost-figure-id]].

## <a name="other-chats-still-show-an-old-version"></a>Obrolan lain masih menampilkan versi lama

Claude Code tidak memperbarui plugin dari marketplace yang Anda tambahkan kecuali pembaruan otomatis aktif untuknya. Jalankan skrip pembaruan, satu baris di PowerShell atau terminal, dari [Instalasi → Memperbarui](Installation-id#updating), lalu mulai ulang aplikasi Claude atau mulai sesi baru. Bilah diawali dengan versinya, jadi Anda bisa melihat versi mana yang berjalan.

## <a name="my-setup-was-reset-after-an-update"></a>Penyiapan saya direset setelah pembaruan

Versi 0.11.0 mengubah nama instalasi menjadi `tokenomics-bar`, jadi pilihan yang tersimpan dimulai dari awal sekali. Jalankan `/tokenomics-setup` lagi.
