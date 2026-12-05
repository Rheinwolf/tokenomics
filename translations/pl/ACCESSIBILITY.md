<!-- translation: ACCESSIBILITY.md 94e2661802b7affc -->
# <a name="accessibility"></a>Dostępność

<!-- languages -->
[English](../../ACCESSIBILITY.md) · [简体中文](../zh-Hans/ACCESSIBILITY.md) · [हिन्दी](../hi/ACCESSIBILITY.md) · [Español](../es/ACCESSIBILITY.md) · [العربية](../ar/ACCESSIBILITY.md) · [Français](../fr/ACCESSIBILITY.md) · [বাংলা](../bn/ACCESSIBILITY.md) · [Português](../pt/ACCESSIBILITY.md) · [Русский](../ru/ACCESSIBILITY.md) · [Bahasa Indonesia](../id/ACCESSIBILITY.md) · [اردو](../ur/ACCESSIBILITY.md) · [Deutsch](../de/ACCESSIBILITY.md) · [日本語](../ja/ACCESSIBILITY.md) · [Italiano](../it/ACCESSIBILITY.md) · **Polski** · [Nederlands](../nl/ACCESSIBILITY.md)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](../../ACCESSIBILITY.md); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](CONTRIBUTING.md#the-documentation).

Tokenomics powinien być czytelny dla każdego, także dla osób z daltonizmem lub słabym wzrokiem.

## <a name="what-we-do"></a>Co robimy

- **Kolor nigdy nie jest jedynym sygnałem.** Żółtemu zawsze towarzyszy `△`, czerwonemu `▲`, a każda wartość jest też zapisana liczbą (`context 82%`). Sygnalizacja działa także przy daltonizmie czerwono-zielonym.
- **Tylko tekst.** Pasek to zwykły tekst rysowany przez sam Claude Code, więc podąża za Twoim motywem Claude Code (jasnym lub ciemnym), rozmiarem czcionki i powiększeniem, którego używasz.
- **Domyślnie spokojnie.** Kolor dostają tylko wartości, które mogą się wyczerpać; wszystko inne pozostaje stonowane. Nic nie miga ani się nie rusza.
- **Regulowana ilość informacji.** `/tokenomics-setup` pyta o każdy element osobno, z wyjaśnieniem, a `/tokenomics` przełącza na kompaktowy pasek i z powrotem.
- **Twój język w konfiguracji i pomocy.** `/tokenomics-setup` i `/tokenomics-explain` są dostępne w 8 językach; konfiguracja najpierw pyta o język i przyjmuje dowolną pisownię jego nazwy. Dokumentacja i wiki są dostępne w 16 językach, z paskiem języków na górze każdej strony.
- **Tylko klawiatura.** Wszystko działa przez polecenia z ukośnikiem i własne okno pytań Claude Code; mysz nie jest potrzebna.

## <a name="supported-environments"></a>Wspierane środowiska

- Aplikacja desktopowa Claude Code (karta Code) w Windows i macOS
- Claude Code w terminalu

Testowane przez opiekuna w Windows 11 z aplikacją desktopową, motyw ciemny.

## <a name="known-limitations"></a>Znane ograniczenia

- **Czytniki ekranu:** pasek to zwykły tekst, ale to, jak jest odczytywany, zależy od Claude Code i Twojego czytnika ekranu. To nie zostało jeszcze przetestowane.
- **Sam pasek jest po angielsku** (etykiety jak `context`, `limit`, `resets in`). Przetłumaczone są tylko teksty konfiguracji i wyjaśnienia.
- **Tłumaczenia** inne niż angielskie i niemieckie nie zostały jeszcze sprawdzone przez native speakerów. Przetłumaczone dokumenty i strony wiki powstały z pomocą AI; w razie różnic obowiązuje tekst angielski.
- **Kolory** to kolory motywu Claude Code dla sukcesu, ostrzeżenia i błędu; Tokenomics nie może ich zmienić.

## <a name="reporting-a-barrier"></a>Zgłoś barierę

Jeśli coś jest dla Ciebie trudne do przeczytania lub użycia, otwórz [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) i opisz, czego używasz (np. czytnik ekranu, wysoki kontrast, powiększenie). Problemy z dostępnością są traktowane jak błędy.
