<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>Angka biaya

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · **Bahasa Indonesia** · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> Halaman ini diterjemahkan dari bahasa Inggris dengan bantuan AI. [Versi bahasa Inggris](The-cost-figure) yang berlaku; jika terjemahan berbeda, teks bahasa Inggris yang dipakai. Perbaikan sangat diterima: [cara membantu](Translations-id#documentation-and-wiki).

Claude Code selalu menghitung biaya sebuah sesi dengan harga daftar API, bahkan pada langganan. Tokenomics menampilkan angka itu dan memberinya label sesuai cara Anda membayar.

## <a name="on-a-subscription"></a>Pada langganan

```
API value this session: $4.37 · covered by subscription
```

Tokenomics tahu Anda berlangganan karena Claude Code melaporkan batas 5 jam atau 7 hari.

Angka itu adalah biaya yang **akan** dikeluarkan sesi ini dengan harga daftar API. Angka itu **tidak** ditagihkan. Harga paket Anda tidak dikurangkan, dan angka itu hanya mencakup sesi ini, jadi **bukan penghematan**.

## <a name="on-api-billing"></a>Pada tagihan API

```
API cost this session: $4.37
```

Perkiraan di sisi klien dengan harga daftar. Tagihan Anda adalah acuan akhirnya.

## <a name="a-trailing-"></a>Tanda `*` di akhir

`$4.37*` berarti model tanpa harga yang diketahui dihitung dengan tarif model lain.

## <a name="second-currency"></a>Mata uang kedua

Jika Anda mengaturnya di [[Penyiapan|Setup-id]], nilai yang dikonversi memakai kurs tetap Anda, atau, jika Anda memilihnya, kurs referensi harian Bank Sentral Eropa.

Ketik `/tokenomics-explain` untuk penjelasan ini di dalam Claude Code, dalam bahasa penyiapan Anda.
