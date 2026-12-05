<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>Prywatność i bezpieczeństwo

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · [Español](Privacy-and-security-es) · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · **Polski** · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](Privacy-and-security); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](Translations-pl#documentation-and-wiki).

**Tokenomics nigdzie nie wysyła niczego o Tobie.** Brak telemetrii. Domyślnie brak zapytań sieciowych.

## <a name="the-two-network-requests-both-opt-in"></a>Dwa zapytania sieciowe (oba opcjonalne)

### <a name="daily-ecb-rate"></a>Dzienny kurs EBC

Tylko jeśli w `/tokenomics-setup` wybierzesz *Dzienny kurs EBC*: najwyżej raz dziennie Tokenomics pobiera publiczne kursy referencyjne Europejskiego Banku Centralnego z `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Bez konta, bez klucza, bez danych o Tobie w zapytaniu (serwer EBC widzi Twój adres IP, jak każda strona internetowa). Wynik jest przechowywany na ten dzień. Także nieudane pobranie (brak internetu albo waluta, której EBC nie podaje) liczy się jako zapytanie tego dnia. Przy stałym kursie albo samym USD nie jest wykonywane żadne zapytanie.

### <a name="fable-weekly-limit"></a>Tygodniowy limit Fable

Tylko jeśli w `/tokenomics-setup` odpowiesz *Tak* na tygodniowy limit Fable. Claude Code nie przekazuje tego limitu wtyczkom, więc Tokenomics pyta o niego Anthropic tym samym zapytaniem tylko do odczytu, które Claude Code wykonuje dla `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`.

- To sam Claude Code dodaje do zapytania Twoje logowanie. Tokenomics trzyma tylko nieprzezroczysty uchwyt i nigdy nie widzi Twojego tokenu.
- Zapytanie nie zawiera nic o Twojej pracy. Z odpowiedzi zachowywany jest tylko wiersz Fable (procent i czas resetu).
- Tylko gdy modelem jest Fable i model jest widoczny (limity i model włączone, nie w trybie kompaktowym), tylko z subskrypcją Claude (gdzie Claude Code podaje limity 5h/7d) z logowaniem bearer.
- Tylko po zakończonej turze, na starcie sesji albo gdy kończysz `/tokenomics-setup` odpowiedzią *Tak* (jeśli pozwala na to timer), nigdy w czasie bezczynności. Wszystkie sesje dzielą jeden 5-minutowy timer, więc jest najwyżej około jedno zapytanie na 5 minut. Nieudane zapytanie nie jest powtarzane wcześniej.
- Wyłączenie go w jednej sesji zatrzymuje je we wszystkich; odpowiedź, która przyjdzie później, jest odrzucana.
- Gdy ustawiona jest `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC`, Claude Code odmawia tego zapytania.

## <a name="what-it-reads"></a>Co odczytuje

- Liczby sesji z interfejsu wtyczek Claude Code: koszt, limity, kontekst, czas rozpoczęcia, model, folder projektu
- Twoje ostatnie wiadomości na czacie, **tylko podczas `/tokenomics-setup`**, aby odgadnąć Twój język; liczone lokalnie, nigdy nie zapisywane ani nie wysyłane
- Jeśli wybrałeś tygodniowy limit Fable: odpowiedź Anthropic o użyciu, z której zachowywany jest tylko wiersz Fable

## <a name="the-only-program-it-runs"></a>Jedyny program, który uruchamia

`git`, z trzema stałymi poleceniami tylko do odczytu w folderze Twojego projektu (limit czasu 5 sekund):

| Polecenie | Do czego |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | nazwa gałęzi |
| `git status --porcelain --untracked-files=all` | `✗` dla niezatwierdzonych zmian, nowe pliki dla panelu zmian |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

Każde zaczyna się od `git -c core.quotePath=false -c core.fsmonitor=false`: nazwy plików z nieangielskimi literami są wypisywane bez zmian, a git nie uruchamia żadnego programu pomocniczego, który mogłaby wskazać własna konfiguracja git repozytorium.

Niczego nie zmieniają i nie łączą się z żadnym serwerem. Odpowiedz *Nie* na projekt + git w `/tokenomics-setup` i nie otwieraj panelu zmian, a żadne z nich nie zostanie uruchomione.

## <a name="what-it-stores"></a>Co zapisuje

W lokalnym magazynie wtyczek Claude Code, tylko na Twoim komputerze:

- Twoje wybory z konfiguracji
- koszty dzisiejszych sesji dla sumy dnia: dwie liczby na sesję (ile dodała dziś i jej dotychczasowa suma), według czasu rozpoczęcia, przechowywane do następnego dnia
- które okresy limitów zostały już zgłoszone, żeby powiadomienie o limicie pojawiło się tylko raz
- jeśli to wybrałeś, dzisiejszy kurs EBC dla Twojej waluty
- jeśli to wybrałeś, ostatni odczyt tygodniowego limitu Fable (procent i czas resetu) i czas ostatniego zapytania o Fable (wspólny 5-minutowy timer), usuwane, gdy to wyłączysz

## <a name="reporting-a-security-problem"></a>Zgłoś problem z bezpieczeństwem

Prywatnie, przez [kartę Security](https://github.com/Rheinwolf/tokenomics/security) repozytorium → **Report a vulnerability**. Szczegóły w [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/pl/SECURITY.md).
