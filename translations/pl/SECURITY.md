<!-- translation: SECURITY.md 6b5bfc62915a7507 -->
# <a name="security-policy"></a>Polityka bezpieczeństwa

<!-- languages -->
[English](../../SECURITY.md) · [简体中文](../zh-Hans/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · [Español](../es/SECURITY.md) · [العربية](../ar/SECURITY.md) · [Français](../fr/SECURITY.md) · [বাংলা](../bn/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [اردو](../ur/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [日本語](../ja/SECURITY.md) · [Italiano](../it/SECURITY.md) · **Polski** · [Nederlands](../nl/SECURITY.md)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](../../SECURITY.md); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](CONTRIBUTING.md#the-documentation).

## <a name="supported-versions"></a>Wspierane wersje

Poprawki bezpieczeństwa dostaje tylko najnowsze wydanie. Zaktualizuj przed zgłoszeniem (zob. *Aktualizacja* w README).

| Wersja | Wspierana |
|---|---|
| najnowsze wydanie | ✅ |
| starsze | ❌ |

## <a name="reporting-a-vulnerability"></a>Zgłaszanie podatności

**Nie otwieraj publicznego issue w sprawie problemów z bezpieczeństwem.**

Zamiast tego zgłoś je prywatnie przez GitHub:

1. Otwórz [kartę Security](https://github.com/Rheinwolf/tokenomics/security) tego repozytorium.
2. Kliknij **Report a vulnerability**.
3. Opisz, co znalazłeś, jak to odtworzyć i jakiej wersji używałeś.

Zgłoszenie widzisz tylko Ty i opiekun. Tokenomics to hobbystyczny projekt prowadzony przez jedną osobę, więc odpowiedzi przychodzą w miarę możliwości: zwykle w ciągu tygodnia. Gdy poprawka zostanie wydana, zostaniesz wymieniony w notatkach do wydania, chyba że wolisz, żeby tak nie było.

## <a name="what-counts-as-a-security-issue"></a>Co liczy się jako problem z bezpieczeństwem

Na przykład:

- Tokenomics wysyła gdziekolwiek jakiekolwiek dane o Tobie (z założenia nie wysyła niczego)
- Tokenomics wykonuje zapytanie sieciowe inne niż opcjonalne dzienne pobranie z EBC i opcjonalne zapytanie o tygodniowy limit Fable, albo wykonuje je, gdy go nie wybrałeś
- Tokenomics uruchamia coś innego niż trzy udokumentowane polecenia git tylko do odczytu
- Tokenomics odczytuje dane wykraczające poza te wymienione w README albo je zapisuje
- Sposób, by Tokenomics uruchomił kod lub polecenia dostarczone przez kogoś innego

Problemy z wyświetlaniem, złe liczby czy błędy w tłumaczeniu to zwykłe błędy: dla nich otwórz zwykłe issue.

## <a name="security-design"></a>Projekt bezpieczeństwa

Co Tokenomics robi, a czego nie, żebyś mógł to sam sprawdzić w `hooks/`:

- **Domyślnie brak dostępu do sieci.** Brak telemetrii. Istnieją dwa zapytania, oba opcjonalne: publiczne dzienne kursy referencyjne EBC (`ecb.europa.eu`), najwyżej raz dziennie (nieudane pobranie też się liczy), bez żadnych danych o Tobie; oraz tygodniowy limit Fable z endpointu użycia Anthropic (`api.anthropic.com/api/oauth/usage`), najwyżej mniej więcej co 5 minut, tylko gdy modelem jest Fable z subskrypcją Claude. Dla tego zapytania to sam Claude Code dodaje Twoje logowanie; Tokenomics trzyma tylko nieprzezroczysty uchwyt, nigdy token, i nie wysyła nic o Twojej pracy.
- **Jeden program, tylko do odczytu.** Uruchamia tylko `git`, z trzema stałymi poleceniami tylko do odczytu (`rev-parse`, `status`, `diff --numstat`), lokalnie w folderze projektu, z limitem czasu 5 sekund. Wyłączają one monitor systemu plików gita, zewnętrzne programy diff i konwertery tekstu, więc własna konfiguracja git repozytorium nie może sprawić, że uruchomi inny program. Przy *Nie* dla projekt + git w `/tokenomics-setup` i zamkniętym panelu zmian nie uruchamia żadnego.
- **Minimalny odczyt.** Liczby sesji z interfejsu wtyczek Claude Code; Twoje ostatnie wiadomości na czacie tylko podczas `/tokenomics-setup`, aby odgadnąć Twój język, nigdy nie zapisywane ani nie wysyłane; jeśli to wybrałeś, wiersz Fable z odpowiedzi Anthropic o użyciu.
- **Minimalne przechowywanie.** Tylko Twoje wybory z konfiguracji, koszty dzisiejszych sesji (dwie liczby na sesję, przechowywane do następnego dnia) i które okresy limitów zostały już zgłoszone oraz, jeśli to wybrałeś, ostatni kurs EBC, ostatni odczyt tygodniowego limitu Fable i czas ostatniego zapytania o Fable (usuwane, gdy to wyłączysz), w lokalnym magazynie wtyczek Claude Code.
- **Brak zależności.** Żadnych pakietów z npm ani skądinąd; cały kod jest w tym repozytorium.

Pełną listę znajdziesz w sekcji **Prywatność** w [README](README.md).
