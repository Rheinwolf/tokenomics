<!-- translation: README.md 909b069a95daf5dc -->
<img src="../../.claude-plugin/icon.png" width="96" alt="Ikon Tokenomics">

# Tokenomics

<!-- languages -->
[English](../../README.md) · [简体中文](../zh-Hans/README.md) · [हिन्दी](../hi/README.md) · [Español](../es/README.md) · [العربية](../ar/README.md) · [Français](../fr/README.md) · [বাংলা](../bn/README.md) · [Português](../pt/README.md) · [Русский](../ru/README.md) · **Bahasa Indonesia** · [اردو](../ur/README.md) · [Deutsch](../de/README.md) · [日本語](../ja/README.md) · [Italiano](../it/README.md) · [Polski](../pl/README.md) · [Nederlands](../nl/README.md)
<!-- /languages -->

> [!NOTE]
> Halaman ini diterjemahkan dari bahasa Inggris dengan bantuan AI. [Versi bahasa Inggris](../../README.md) yang berlaku; jika terjemahan berbeda, teks bahasa Inggris yang dipakai. Perbaikan sangat diterima: [cara membantu](CONTRIBUTING.md#the-documentation).

**Versi 0.29.0** · Lisensi MIT · [Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-id) · [Catatan perubahan](../../CHANGELOG.md) · [Keamanan](SECURITY.md) · [Berkontribusi](CONTRIBUTING.md) · [Aksesibilitas](ACCESSIBILITY.md)

*Token + economics (token + ekonomi):* bilah yang tenang dan mudah dibaca di atas kolom prompt Claude Code (aplikasi desktop dan terminal) yang menunjukkan berapa biaya sesi saat ini dan seberapa banyak batas Anda yang dipakainya:

```
Tokenomics 0.29.0  ·  1h30m  ·  API value this session: $4.37 · covered by subscription  ·  5h limit 41% · resets in 1h59m  ·  7d limit 17% · resets in 3d11h  ·  context 38%  ·  Opus 5.5  ·  LottoLabor · main ✗
```

> **Akses Awal:** Tokenomics dibangun di atas antarmuka mod Claude Code, yang oleh Claude Code sendiri ditandai sebagai Early Access (akses awal): antarmuka ini bisa berubah antarversi Claude Code tanpa pemberitahuan. Jika bilah hilang setelah pembaruan Claude Code, lihat [Pemecahan masalah](https://github.com/Rheinwolf/tokenomics/wiki/Troubleshooting-id#the-bar-disappeared-after-a-claude-code-update) dan mohon [laporkan](https://github.com/Rheinwolf/tokenomics/issues/new/choose).

<!-- Screenshot: docs/screenshot.png -->

## <a name="what-it-shows"></a>Apa yang ditampilkan

| Segmen | Contoh | Sumber |
|---|---|---|
| Biaya / nilai API | `API cost this session: $4.37` | `$.session.usage().cost` |
| Batas 5 jam + reset | `5h limit 41% · resets in 1h59m` | `rateLimits` (hanya langganan) |
| Batas 7 hari + reset | `7d limit 17% · resets in 3d11h` | `rateLimits` (hanya langganan) |
| Isi konteks | `context 38%` | `context.percent` |
| Model | `Opus 5.5` | `$.session.model()` |
| Batas mingguan Fable | `Fable 5.2 · 7d limit 42% · resets in 3d11h` | di belakang nama model, hanya selama modelnya Fable; opsional (opt-in), dari jawaban penggunaan Anthropic (lihat [Privasi](#privacy)) |
| Proyek · branch · belum di-commit | `LottoLabor · main ✗` | root proyek + git |
| Baris | `+120 / −30 lines` | git diff yang belum di-commit terhadap `HEAD`; per file di [panel perubahan](#changes-pane) |
| Biaya per baris | `$0.02 / line` | biaya sesi ÷ baris yang diubah |
| Hari ini | `today $12.40` | yang ditambahkan semua sesi di komputer ini hari ini; ditampilkan jika berbeda dari biaya sesi ini |
| Durasi | `1h30m` | waktu mulai sesi |

Nilai apa pun yang tidak diberikan aplikasi akan dihilangkan begitu saja. Tidak ada yang ditebak.

### <a name="traffic-light"></a>Lampu lalu lintas
Warna tidak pernah menjadi satu-satunya tanda: sebuah simbol juga ditambahkan.

Batas (5h / 7d, dan batas mingguan Fable di belakang nama model) serta konteks memakai lampu lalu lintas yang sama:

- sampai 50 %: hijau
- sampai 75 %: kuning + `△`
- di atas 75 %: merah + `▲`

Dengan **peringatan biaya** yang diatur di `/tokenomics-setup`, biaya memakai tanda yang sama: kuning `△` pada jumlah pertama, merah `▲` pada jumlah kedua. **Pemberitahuan batas** muncul sekali saat sebuah batas melewati 75 %.

## <a name="the-cost-figure"></a>Angka biaya

Claude Code selalu menghitung biaya sesi dengan harga daftar API, bahkan pada langganan. Tokenomics mendeteksi sendiri jenis tagihannya:

- **Langganan** (terdeteksi karena ada data batas 5h/7d):
  `API value this session: $4.37 · covered by subscription`
  Ini adalah biaya yang *akan* dikeluarkan sesi tersebut dengan harga API. Ini tidak ditagihkan, harga paket Anda **tidak** dikurangkan, dan hanya mencakup sesi ini. Jadi ini bukan "penghematan".
- **Tagihan API:** `API cost this session: $4.37`
  Perkiraan di sisi klien. Tagihan Anda adalah acuan akhirnya.
- Tanda `*` di akhir berarti model tanpa harga yang diketahui dihitung dengan tarif model lain.

Ketik `/tokenomics-explain` untuk penjelasan ini di dalam aplikasi.

## <a name="install"></a>Instalasi

### <a name="which-way-is-right-for-you"></a>Cara mana yang tepat untuk Anda?

| Anda memakai Claude Code … | Pasang dengan cara ini |
|---|---|
| hanya di **aplikasi desktop Claude** (tab Code) | [A: aplikasi desktop](#a-desktop-app) |
| di **terminal** (perintah `claude`) | [B: terminal](#b-terminal), pilih cakupan **user** |
| di **keduanya** | B dengan cakupan **user** mencakup keduanya, atau A di aplikasi |
| untuk **proyek tim**, agar semua orang di repositori mendapatkannya | [B](#b-terminal) dengan cakupan **project** |
| untuk **mengerjakan Tokenomics itu sendiri** | [C: pengembangan](#c-development) |

### <a name="a-desktop-app"></a>A: Aplikasi desktop

Aplikasi desktop tidak punya perintah `/plugin` dan tidak memerlukan terminal:

1. Klik **+** di samping kotak prompt.
2. Pilih **Plugins** → **Add marketplace** lalu masukkan `Rheinwolf/tokenomics`.
3. Klik **Install** (atau **Add plugin**) di samping `tokenomics-bar`.
4. Ketik `/tokenomics-setup` untuk memilih apa yang ditampilkan bilah.

### B: Terminal

Cara ini memerlukan alat baris perintah Claude Code, yaitu perintah `claude`. Jika terminal Anda menampilkan *"claude" is not recognized* (atau *command not found*), alat itu belum terpasang: gunakan [A](#a-desktop-app), atau pasang dulu dengan mengikuti [panduan penyiapan Anthropic](https://code.claude.com/docs/en/setup).

Di dalam sesi Claude Code di terminal:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

atau langsung dari shell (PowerShell, bash, zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

Jawab `y` untuk menambahkan marketplace, lalu pilih cakupan:

| Cakupan | Di mana bilah aktif | Cocok untuk |
|---|---|---|
| **User** (disarankan) | setiap sesi dan setiap proyek di komputer ini, di terminal dan di tab Code aplikasi desktop | Anda sendiri |
| **Project** | hanya di proyek ini, untuk semua orang yang memakai repositori (disimpan di pengaturan proyek) | tim |
| **Local** | hanya di proyek ini, hanya untuk Anda | mencoba di satu proyek |

### <a name="c-development"></a>C: Pengembangan

Untuk menjalankan Tokenomics dari sebuah folder sambil Anda mengubahnya, lihat [CONTRIBUTING.md](CONTRIBUTING.md):

```
claude --plugin-dir /path/to/tokenomics
```

### <a name="updating"></a>Memperbarui

Claude Code tidak memperbarui plugin dari marketplace yang Anda tambahkan sendiri kecuali pembaruan otomatis aktif untuk marketplace itu, jadi sebuah instalasi bisa tertinggal di versi lama. Skrip pembaruan membawa setiap instalasi Tokenomics di komputer ke versi terbaru: instalasi user, serta instalasi project atau local di foldernya masing-masing. Skrip ini hanya menjalankan perintah plugin milik Claude Code sendiri (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) dan memberi tahu dengan jelas jika ada yang tidak bisa diperbarui, misalnya saat offline. Di Windows skrip ini juga menemukan salinan Claude Code yang disertakan dalam aplikasi desktop; di macOS dan Linux skrip ini memerlukan perintah `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS dan Linux (memerlukan perintah `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Ingin membacanya dulu? Unduh [`update.ps1`](../../update.ps1) atau [`update.sh`](../../update.sh), periksa isinya, lalu jalankan dengan path lengkapnya, misalnya `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` atau `sh ~/Downloads/update.sh`. Lalu mulai ulang aplikasi Claude atau mulai sesi baru; bilah diawali dengan versinya.

Instalasi dari sebelum 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) tidak bisa diperbarui di tempat; skrip mengenalinya dan menampilkan tiga perintah yang menggantikannya.

Untuk mendapatkan versi berikutnya tanpa skrip, aktifkan pembaruan otomatis untuk marketplace `rheinwolf` di pengelola plugin Claude Code (*Turn on auto-update*, di bawah `/plugin` → Marketplaces dalam sesi terminal), jika Claude Code Anda menawarkannya.

Tanpa skrip: di aplikasi desktop lewat **+** → **Plugins**; di terminal dengan

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

### <a name="after-installing"></a>Setelah memasang

- Pilihan penyiapan Anda (bahasa, item mana yang tampil, mata uang) disimpan sekali dan berlaku di setiap sesi dan proyek.
- Anda bisa mematikan Tokenomics kapan saja di pengelolaan plugin Claude Code, juga untuk proyek tertentu saja.
- Untuk memperbarui, lihat [Memperbarui](#updating). Bilah selalu diawali dengan versinya, `Tokenomics x.y.z`.

Setiap rilis juga diterbitkan di GitHub Packages sebagai paket npm `@rheinwolf/tokenomics-bar` (lihat *Packages* di halaman repositori), sebagai arsip versi tersebut. Claude Code tidak memasang plugin dari sana, jadi gunakan salah satu cara di atas.

## <a name="setup"></a>Penyiapan

Setelah memasang, ketik:

```
/tokenomics-setup
```

Penyiapan terpandu yang singkat terbuka di dialog pertanyaan milik Claude sendiri dan bertanya, satu langkah demi satu langkah:

0. **Bahasa**: English selalu ditawarkan, ditambah bahasa yang terdeteksi dari pesan terbaru Anda. Anda juga bisa mengetik bahasa apa pun, dalam bahasa Inggris atau bahasa Anda sendiri ("Indonesian" atau "Bahasa Indonesia"). Teks penyiapan tersedia dalam English, Deutsch, Français, Español, Italiano, Polski, Nederlands dan Português; bahasa lain memakai bahasa Inggris.
1. **Satu pertanyaan per item, masing-masing dengan penjelasan singkat**, dijawab dengan *Yes* atau *No*:
   - batas penggunaan (5h / 7d)
   - waktu reset (`resets in 1h59m`)
   - isi konteks
   - model
   - proyek + branch git
   - baris yang diubah (`+120 / −30 lines`), hanya ditanyakan jika proyek + git *Yes*
   - biaya per baris yang diubah (`$0.02 / line`), hanya ditanyakan jika baris yang diubah *Yes*
   - total hari ini (`today $12.40`), semua sesi hari ini di komputer ini
   - waktu sesi

   Angka biaya selalu tampil.
2. **Peringatan biaya**: biaya berubah menjadi kuning `△` dan merah `▲` pada dua jumlah dalam USD. Saran `$10 / $25`, *No warning*, atau ketik jumlah Anda sendiri (misalnya `5/20`).
3. **Pemberitahuan batas**: pemberitahuan singkat saat batas 5h, 7d atau batas mingguan Fable melewati 75 %, sekali per batas dan periode reset. Hanya ditanyakan jika batas ditampilkan.
4. **Batas mingguan Fable** (opsional): menampilkan `7d limit 42%` di belakang nama model selama Anda memakai Fable. Memerlukan permintaan kecil ke Anthropic, lihat [Privasi](#privacy). Hanya ditanyakan jika batas dan model ditampilkan; hanya *Yes* yang tegas yang menyalakannya.
5. **Mata uang kedua** (opsional): misalnya EUR, GBP, CHF atau kode apa pun yang Anda ketik
6. **Kurs** untuk mata uang itu: **kurs tetap** yang Anda ketik (misalnya `0.92`), atau, secara opsional, **kurs referensi harian Bank Sentral Eropa** (satu permintaan per hari ke ecb.europa.eu, lihat [Privasi](#privacy)). Kurs atau `ECB <date>` ditampilkan di samping nilai yang dikonversi.

Pilihan Anda disimpan dan berlaku untuk setiap sesi. Sampai Anda menjalankan penyiapan, semuanya terlihat dan hanya USD yang ditampilkan.

### <a name="commands"></a>Perintah

| Perintah | Fungsinya |
|---|---|
| `/tokenomics-setup` | penyiapan terpandu (juga `/tokenomics setup`) |
| `/tokenomics` | beralih cepat: ringkas (biaya, batas, konteks) ↔ pilihan Anda sendiri |
| `/tokenomics compact` · `full` | lompat ke ringkas atau kembali ke pilihan Anda |
| `/tokenomics-explain` | menjelaskan angka biaya |
| `/tokenomics-changes` | membuka atau menutup [panel perubahan](#changes-pane) |
| `/tokenomics-reset` | kembali ke bawaan (bahasa penyiapan Anda tetap) |

### <a name="changes-pane"></a>Panel perubahan

`/tokenomics-changes` membuka panel di samping obrolan yang mencantumkan setiap file yang berubah sejak commit terakhir, dengan baris yang ditambahkan dan dihapus per file, file baru ditandai `new`, dan totalnya di bagian atas. Panel ini diperbarui setelah setiap giliran dan ingat apakah sedang terbuka. Jalankan perintah itu lagi untuk menutupnya.

## <a name="privacy"></a>Privasi

**Tokenomics tidak mengirim apa pun tentang Anda ke mana pun** dan tidak punya telemetri. Secara bawaan ia **sama sekali tidak membuat permintaan jaringan**; semuanya tetap di komputer Anda.

Ada dua pengecualian, keduanya **opsional (opt-in)**. Yang pertama: jika Anda memilih *Daily ECB rate* di `/tokenomics-setup`, Tokenomics mengunduh kurs referensi publik Bank Sentral Eropa paling banyak sekali sehari dari `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Ini hanya unduhan biasa sebuah file publik: tanpa akun, tanpa kunci, tanpa data tentang Anda dalam permintaannya (server ECB melihat alamat IP Anda, seperti situs web mana pun). Hasilnya disimpan di cache selama hari itu di penyimpanan plugin lokal Claude Code. Unduhan yang gagal (tidak ada internet, atau mata uang yang tidak dicantumkan ECB) juga dihitung sebagai permintaan hari itu; percobaan berikutnya adalah keesokan harinya, atau saat Anda menjalankan `/tokenomics-setup` lagi. Dengan kurs tetap atau hanya USD, tidak pernah ada permintaan. Jika suatu nilai tidak ada atau sebuah panggilan gagal, segmen itu disembunyikan dan aplikasi tidak pernah terganggu.

**Pengecualian kedua, juga opsional:** jika Anda memilih *Yes* untuk **batas mingguan Fable** di `/tokenomics-setup`, Tokenomics menanyakannya kepada Anthropic, karena Claude Code tidak meneruskan batas ini ke plugin. Ini adalah permintaan baca-saja yang sama yang dibuat Claude Code untuk `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`. Claude Code sendiri yang menambahkan login Anda ke permintaan itu; Tokenomics hanya memegang handle buram (`$.session.authorize()`) dan tidak pernah melihat token Anda. Permintaan itu tidak membawa apa pun tentang pekerjaan Anda, dan hanya baris Fable dari jawabannya yang disimpan. Permintaan hanya dibuat selama modelnya Fable dan model ditampilkan (batas dan model dinyalakan, bukan mode ringkas), hanya pada langganan Claude (tempat Claude Code melaporkan batas 5h/7d) dengan login bearer, dan hanya setelah giliran selesai, saat sesi dimulai atau saat Anda menyelesaikan `/tokenomics-setup` dengan *Yes* (jika pewaktunya mengizinkan), tidak pernah saat Anda diam. Semua sesi berbagi satu pewaktu 5 menit, jadi paling banyak sekitar satu permintaan setiap 5 menit; permintaan yang gagal tidak diulang lebih cepat. Mematikannya di satu sesi menghentikannya di semua sesi, dan jawaban yang datang setelah Anda mematikannya dibuang. Jika `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` diatur, Claude Code menolak permintaan itu.

### <a name="what-it-reads"></a>Apa yang dibaca

| Data | Untuk apa | Bagaimana |
|---|---|---|
| Biaya sesi, batas 5h/7d, isi konteks, waktu mulai | angka-angka pada bilah | `$.session.usage()`, lokal di Claude Code |
| Nama model | segmen model | `$.session.model()` |
| Batas mingguan Fable (opsional) | `7d limit 42%` di belakang nama model | jawaban penggunaan Anthropic (`limits`, baris `weekly_scoped` untuk Fable), lihat di atas |
| Folder proyek | namanya untuk segmen proyek | `$.session.root()` |
| Branch git dan perubahan yang belum di-commit | segmen `project · branch ✗` dan `+/− lines` | tiga perintah git baca-saja yang dijalankan secara lokal di folder proyek, tercantum di bawah |
| Pesan obrolan terakhir Anda (hanya teks) | **hanya selama `/tokenomics-setup`**, untuk menebak bahasa Anda bagi opsi yang dipilih sebelumnya; dihitung secara lokal, tidak pernah disimpan atau dikirim | `$.session.messages()` |

### <a name="programs-it-runs"></a>Program yang dijalankan

Tokenomics menjalankan tepat satu program: **`git`**, dan hanya tiga perintah baca-saja ini, yang ditulis sebagai teks tetap di `hooks/register.ts` (fungsi `refreshRepo`):

| Perintah | Untuk apa |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | nama branch saat ini (misalnya `main`) |
| `git status --porcelain --untracked-files=all` | apakah ada perubahan yang belum di-commit (`✗`), dan file baru untuk panel perubahan |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | berapa baris yang ditambahkan dan dihapus, per file (`+120 / −30 lines` dan panel perubahan) |

Masing-masing diawali dengan `git -c core.quotePath=false -c core.fsmonitor=false`. Pengaturan pertama membuat git menampilkan nama file dengan umlaut dan huruf non-Inggris lainnya apa adanya. Pengaturan kedua, bersama `--no-ext-diff` dan `--no-textconv`, mencegah git menjalankan program pembantu yang bisa ditentukan oleh konfigurasi git milik sebuah repositori.

- Perintah-perintah ini berjalan di folder proyek sesi saat ini, saat sesi dimulai dan setelah setiap giliran, dengan batas waktu 5 detik.
- Perintah-perintah ini hanya membaca. Tidak mengubah apa pun, tidak menghubungi server mana pun (tidak ada `fetch`, `pull` atau `push`) dan keluarannya hanya dipakai untuk menggambar bilah.
- Jika git tidak terpasang atau folder itu bukan repositori git, segmen proyek hanya menampilkan nama folder.
- Untuk menghindarinya sama sekali, jawab *No* untuk **proyek + git** di `/tokenomics-setup` dan biarkan panel perubahan tertutup.

### <a name="what-it-stores"></a>Apa yang disimpan

Hanya pilihan penyiapan Anda (bahasa, item mana yang tampil, sakelar ringkas, peringatan biaya, pemberitahuan batas, mata uang dan kurs, apakah panel perubahan terbuka, batas mingguan Fable nyala atau mati), biaya sesi hari ini untuk total harian (dua angka per sesi: yang ditambahkannya hari ini dan totalnya sejauh ini; disimpan sampai keesokan harinya), periode batas mana yang sudah diberitahukan, dan, jika Anda memilihnya, kurs ECB hari itu untuk mata uang Anda serta pembacaan mingguan Fable terakhir (persen dan waktu reset); setelah Anda memilihnya, juga waktu permintaan Fable terakhir dengan id klaim acak (pewaktu 5 menit bersama), yang dihapus saat Anda mematikannya. Semuanya di penyimpanan plugin lokal Claude Code (`$.store`).

### <a name="what-each-hook-does"></a>Apa yang dilakukan setiap hook

| Hook | Fungsinya |
|---|---|
| `session.start` | mendaftarkan lima perintah `/tokenomics…`, memuat penyiapan yang tersimpan, membaca info git, mengambil kurs ECB harian jika Anda memilihnya, memuat pembacaan mingguan Fable terakhir dan, jika Anda memilihnya dan sudah waktunya, meminta yang baru, membuka kembali panel perubahan jika sebelumnya terbuka |
| `command.run` | hanya menjawab lima perintah `/tokenomics…`; tidak menyentuh perintah lain |
| `session.measure` | menggambar ulang bilah saat biaya, batas atau konteks berubah |
| `turn.complete` | menyegarkan info git (dan, jika Anda memilihnya, kurs ECB hari itu dan, paling sering setiap 5 menit selama modelnya Fable, batas mingguan Fable) setelah setiap giliran dan menggambar ulang bilah |
| `ui.render` (`AbovePrompt`) | menggambar bilah di atas prompt |
| `ui.render` (`Pane`) | menggambar panel perubahan (`/tokenomics-changes`) |

Tokenomics tidak memakai plugin lain dan tidak memanggil apa pun di luar antarmuka plugin milik Claude Code sendiri.

Menemukan masalah keamanan? Mohon laporkan secara pribadi, lihat [SECURITY.md](SECURITY.md).

## <a name="development"></a>Pengembangan

```
node --test "test/*.test.ts"
```

menjalankan setiap pemeriksaan di `test/` dengan test runner bawaan Node: pemformat terhadap data contoh (langganan, tagihan API, nilai yang hilang, path Windows), kasus tepi (keluaran git yang rusak, nilai NaN dan negatif, batas di atas 100 %, nama Unicode, data ECB yang tidak lengkap), terjemahan, pemeriksaan sintaks dan pemeriksaan versi. GitHub Actions menjalankan hal yang sama di Ubuntu dan Windows untuk setiap push dan pull request (lihat `.github/workflows/ci.yml`).

## <a name="contributing"></a>Berkontribusi

Laporan bug, ide, dan terjemahan sangat diterima: lihat [CONTRIBUTING.md](CONTRIBUTING.md) dan [Kode Etik](CODE_OF_CONDUCT.md). README ini, dokumen lainnya, dan wiki juga tersedia dalam 15 bahasa lain (tautan di bagian atas); semuanya diterjemahkan dengan bantuan AI, dan bahasa Inggris tetap menjadi versi utama. Cara Tokenomics menangani buta warna dan kebutuhan lain dijelaskan di [ACCESSIBILITY.md](ACCESSIBILITY.md).

## <a name="license"></a>Lisensi

MIT, lihat [LICENSE](../../LICENSE).
