<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>Instalasi

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · **Bahasa Indonesia** · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> Halaman ini diterjemahkan dari bahasa Inggris dengan bantuan AI. [Versi bahasa Inggris](Installation) yang berlaku; jika terjemahan berbeda, teks bahasa Inggris yang dipakai. Perbaikan sangat diterima: [cara membantu](Translations-id#documentation-and-wiki).

## <a name="which-way-is-right-for-you"></a>Cara mana yang tepat untuk Anda?

| Anda memakai Claude Code … | Pasang dengan cara ini |
|---|---|
| hanya di **aplikasi desktop Claude** (tab Code) | [A: aplikasi desktop](#a-desktop-app) |
| di **terminal** (perintah `claude`) | [B: terminal](#b-terminal), pilih cakupan **user** |
| di **keduanya** | B dengan cakupan **user** mencakup keduanya, atau A di aplikasi |
| untuk **proyek tim**, agar semua orang di repositori mendapatkannya | [B](#b-terminal) dengan cakupan **project** |
| untuk **mengerjakan Tokenomics itu sendiri** | [C: pengembangan](#c-development) |

Tidak yakin? Buka PowerShell (Windows) atau Terminal (macOS/Linux) dan ketik `claude --version`. Jika muncul sebuah versi, Anda punya alat terminal dan bisa memakai B. Jika muncul *not recognized* atau *command not found*, gunakan A.

## <a name="a-desktop-app"></a>A: Aplikasi desktop

Aplikasi desktop tidak punya perintah `/plugin` dan tidak memerlukan terminal.

1. Klik **+** di samping kotak prompt.
2. Pilih **Plugins** → **Add marketplace** lalu masukkan `Rheinwolf/tokenomics`.
3. Klik **Install** (atau **Add plugin**) di samping `tokenomics-bar`.
4. Ketik `/tokenomics-setup` untuk memilih apa yang ditampilkan bilah.

## B: Terminal

Cara ini memerlukan alat baris perintah Claude Code (`claude`). Untuk memasangnya, ikuti [panduan penyiapan Anthropic](https://code.claude.com/docs/en/setup).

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

## <a name="c-development"></a>C: Pengembangan

Untuk menjalankan Tokenomics dari sebuah folder sambil Anda mengubahnya:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Rinciannya di [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/id/CONTRIBUTING.md).

## <a name="updating"></a>Memperbarui

Claude Code tidak memperbarui plugin dari marketplace yang Anda tambahkan sendiri kecuali pembaruan otomatis aktif untuk marketplace itu, jadi sebuah instalasi bisa tertinggal di versi lama. Skrip pembaruan membawa setiap instalasi Tokenomics di komputer ke versi terbaru: instalasi user, serta instalasi project atau local di foldernya masing-masing. Skrip ini hanya menjalankan perintah plugin milik Claude Code sendiri (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) dan memberi tahu dengan jelas jika ada yang tidak bisa diperbarui, misalnya saat offline. Di Windows skrip ini juga menemukan salinan Claude Code yang disertakan dalam aplikasi desktop; di macOS dan Linux skrip ini memerlukan perintah `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS dan Linux (memerlukan perintah `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Ingin membacanya dulu? Unduh [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) atau [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh), periksa isinya, lalu jalankan dengan path lengkapnya, misalnya `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` atau `sh ~/Downloads/update.sh`. Lalu mulai ulang aplikasi Claude atau mulai sesi baru; bilah diawali dengan versinya.

Instalasi dari sebelum 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) tidak bisa diperbarui di tempat; skrip mengenalinya dan menampilkan tiga perintah yang menggantikannya.

Untuk mendapatkan versi berikutnya tanpa skrip, aktifkan pembaruan otomatis untuk marketplace `rheinwolf` di pengelola plugin Claude Code (*Turn on auto-update*, di bawah `/plugin` → Marketplaces dalam sesi terminal), jika Claude Code Anda menawarkannya.

Tanpa skrip: di aplikasi desktop lewat **+** → **Plugins**; di terminal dengan

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>Setelah memasang

- Jalankan `/tokenomics-setup` sekali. Pilihan Anda disimpan dan berlaku di setiap sesi dan proyek. Sampai saat itu semuanya terlihat dan hanya USD yang ditampilkan.
- Anda bisa mematikan Tokenomics kapan saja di pengelolaan plugin Claude Code, juga untuk proyek tertentu saja.
- Untuk memperbarui, lihat [Memperbarui](#updating). Bilah selalu diawali dengan versinya (`Tokenomics x.y.z`). Semua versi: [Releases](https://github.com/Rheinwolf/tokenomics/releases).

## <a name="common-problems"></a>Masalah umum

| Masalah | Penyebab dan solusi |
|---|---|
| *"claude" is not recognized* / *command not found* | Alat terminal belum terpasang. Gunakan [A](#a-desktop-app), atau pasang lewat panduan penyiapan. |
| `/plugin` tidak melakukan apa-apa atau "not available" di aplikasi desktop | Aplikasi desktop tidak punya perintah `/plugin`. Gunakan menu **+** ([A](#a-desktop-app)). |
| Pertanyaan cakupan tidak muncul | Mungkin Anda memasang di aplikasi desktop, atau hanya menambahkan marketplace. Periksa apakah `tokenomics-bar` tercantum sebagai terpasang di **+** → **Plugins**. |
| Bilah hanya muncul di satu proyek | Bilah dipasang dengan cakupan **project** atau **local**. Pasang lagi dengan **user**. |
| Sudah terpasang, tetapi bilah tidak ada | Lihat [[Pemecahan masalah|Troubleshooting-id]]. |

## <a name="uninstalling"></a>Mencopot

Hapus `tokenomics-bar` di pengelolaan plugin Claude Code. Tidak ada yang tertinggal kecuali pilihan penyiapan Anda yang tersimpan di penyimpanan plugin lokal Claude Code.
