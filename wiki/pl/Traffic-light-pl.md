<!-- translation: Traffic-light 06abfbdc59dbbdee -->
# <a name="traffic-light"></a>Sygnalizacja świetlna

<!-- languages -->
[English](Traffic-light) · [简体中文](Traffic-light-zh-Hans) · [हिन्दी](Traffic-light-hi) · [Español](Traffic-light-es) · [العربية](Traffic-light-ar) · [Français](Traffic-light-fr) · [বাংলা](Traffic-light-bn) · [Português](Traffic-light-pt) · [Русский](Traffic-light-ru) · [Bahasa Indonesia](Traffic-light-id) · [اردو](Traffic-light-ur) · [Deutsch](Traffic-light-de) · [日本語](Traffic-light-ja) · [Italiano](Traffic-light-it) · **Polski** · [Nederlands](Traffic-light-nl)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](Traffic-light); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](Translations-pl#documentation-and-wiki).

Limit 5-godzinny, limit 7-dniowy, tygodniowy limit Fable (za nazwą modelu, jeśli włączony) i zapełnienie kontekstu używają tych samych progów:

| Zużyte | Kolor | Symbol |
|---|---|---|
| do 50 % | zielony | brak |
| 50 – 75 % | żółty | `△` |
| powyżej 75 % | czerwony | `▲` |

Kolor nigdy nie jest jedynym sygnałem: żółty i czerwony zawsze mają symbol, a każda wartość jest zapisana liczbą. Działa to także przy daltonizmie czerwono-zielonym. Wszystko, co nie może się wyczerpać (koszt, model, projekt, czas), pozostaje stonowane; model dostaje kolor tygodniowego limitu Fable tylko wtedy, gdy go pokazuje.

Kolory to kolory własnego motywu Claude Code dla sukcesu, ostrzeżenia i błędu, więc podążają za Twoim jasnym lub ciemnym motywem. Więcej w [ACCESSIBILITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/pl/ACCESSIBILITY.md).
