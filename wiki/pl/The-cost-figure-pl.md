<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>Kwota kosztu

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · [Español](The-cost-figure-es) · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · **Polski** · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](The-cost-figure); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](Translations-pl#documentation-and-wiki).

Claude Code zawsze liczy, ile kosztuje sesja według cennika API, także przy subskrypcji. Tokenomics pokazuje tę liczbę i opisuje ją według tego, jak płacisz.

## <a name="on-a-subscription"></a>Z subskrypcją

```
API value this session: $4.37 · covered by subscription
```

Tokenomics wie, że masz subskrypcję, bo Claude Code podaje limity 5-godzinne lub 7-dniowe.

Kwota to tyle, ile ta sesja **kosztowałaby** według cennika API. **Nie** jest fakturowana. Cena Twojego planu nie jest odejmowana, a kwota dotyczy tylko tej sesji, więc **to nie jest oszczędność**.

## <a name="on-api-billing"></a>Z rozliczeniem API

```
API cost this session: $4.37
```

Szacunek po stronie klienta według cennika. Wiążąca jest Twoja faktura.

## <a name="a-trailing-"></a>Końcowa `*`

`$4.37*` oznacza, że model bez znanej ceny został policzony według stawek innego modelu.

## <a name="second-currency"></a>Druga waluta

Jeśli ustawiono ją w [[konfiguracji|Setup-pl]], przeliczona kwota używa Twojego stałego kursu albo, jeśli go wybrałeś, dziennego kursu referencyjnego Europejskiego Banku Centralnego.

Wpisz `/tokenomics-explain`, aby zobaczyć to wyjaśnienie w Claude Code, w języku Twojej konfiguracji.
