<!-- translation: README.md 909b069a95daf5dc -->
<img src="../../.claude-plugin/icon.png" width="96" alt="Ikona Tokenomics">

# Tokenomics

<!-- languages -->
[English](../../README.md) · [简体中文](../zh-Hans/README.md) · [हिन्दी](../hi/README.md) · [Español](../es/README.md) · [العربية](../ar/README.md) · [Français](../fr/README.md) · [বাংলা](../bn/README.md) · [Português](../pt/README.md) · [Русский](../ru/README.md) · [Bahasa Indonesia](../id/README.md) · [اردو](../ur/README.md) · [Deutsch](../de/README.md) · [日本語](../ja/README.md) · [Italiano](../it/README.md) · **Polski** · [Nederlands](../nl/README.md)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](../../README.md); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](CONTRIBUTING.md#the-documentation).

**Wersja 0.29.0** · Licencja MIT · [Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-pl) · [Lista zmian](../../CHANGELOG.md) · [Bezpieczeństwo](SECURITY.md) · [Współtworzenie](CONTRIBUTING.md) · [Dostępność](ACCESSIBILITY.md)

*Token + economics (token + ekonomia):* spokojny, czytelny pasek nad polem promptu Claude Code (aplikacja desktopowa i terminal), który pokazuje, ile kosztuje bieżąca sesja i jaką część Twoich limitów zużywa:

```
Tokenomics 0.29.0  ·  1h30m  ·  API value this session: $4.37 · covered by subscription  ·  5h limit 41% · resets in 1h59m  ·  7d limit 17% · resets in 3d11h  ·  context 38%  ·  Opus 5.5  ·  LottoLabor · main ✗
```

> **Wczesny dostęp:** Tokenomics jest zbudowany na interfejsie modów Claude Code, który sam Claude Code oznacza jako Early Access (wczesny dostęp): może się zmienić między wersjami Claude Code bez zapowiedzi. Jeśli pasek zniknie po aktualizacji Claude Code, zajrzyj do [Rozwiązywania problemów](https://github.com/Rheinwolf/tokenomics/wiki/Troubleshooting-pl#the-bar-disappeared-after-a-claude-code-update) i [zgłoś to](https://github.com/Rheinwolf/tokenomics/issues/new/choose).

<!-- Screenshot: docs/screenshot.png -->

## <a name="what-it-shows"></a>Co pokazuje

| Segment | Przykład | Źródło |
|---|---|---|
| Koszt / wartość API | `API cost this session: $4.37` | `$.session.usage().cost` |
| Limit 5-godzinny + reset | `5h limit 41% · resets in 1h59m` | `rateLimits` (tylko z subskrypcją) |
| Limit 7-dniowy + reset | `7d limit 17% · resets in 3d11h` | `rateLimits` (tylko z subskrypcją) |
| Zapełnienie kontekstu | `context 38%` | `context.percent` |
| Model | `Opus 5.5` | `$.session.model()` |
| Tygodniowy limit Fable | `Fable 5.2 · 7d limit 42% · resets in 3d11h` | za nazwą modelu, tylko gdy modelem jest Fable; opcjonalny (opt-in), z odpowiedzi Anthropic o użyciu (zob. [Prywatność](#privacy)) |
| Projekt · gałąź · niezatwierdzone | `LottoLabor · main ✗` | katalog główny projektu + git |
| Linie | `+120 / −30 lines` | niezatwierdzony git diff względem `HEAD`; dla każdego pliku w [panelu zmian](#changes-pane) |
| Koszt na linię | `$0.02 / line` | koszt sesji ÷ zmienione linie |
| Dziś | `today $12.40` | ile dodały dziś wszystkie sesje na tym komputerze; pojawia się, gdy różni się od kosztu tej sesji |
| Czas trwania | `1h30m` | czas rozpoczęcia sesji |

Każda wartość, której aplikacja nie dostarcza, jest po prostu pomijana. Nic nie jest zgadywane.

### <a name="traffic-light"></a>Sygnalizacja świetlna
Kolor nigdy nie jest jedynym sygnałem: zawsze dochodzi do niego symbol.

Limity (5h / 7d oraz tygodniowy limit Fable za nazwą modelu) i kontekst używają tej samej sygnalizacji:

- do 50 %: zielony
- do 75 %: żółty + `△`
- powyżej 75 %: czerwony + `▲`

Gdy w `/tokenomics-setup` ustawisz **ostrzeżenie o koszcie**, koszt używa tych samych sygnałów: żółty `△` przy pierwszej kwocie, czerwony `▲` przy drugiej. **Powiadomienie o limicie** pojawia się raz, gdy limit przekroczy 75 %.

## <a name="the-cost-figure"></a>Kwota kosztu

Claude Code zawsze liczy koszt sesji według cennika API, także przy subskrypcji. Tokenomics sam rozpoznaje rodzaj rozliczenia:

- **Subskrypcja** (rozpoznawana po tym, że są dane o limitach 5h/7d):
  `API value this session: $4.37 · covered by subscription`
  Tyle sesja *kosztowałaby* według cen API. Nie jest to fakturowane, cena Twojego planu **nie** jest odejmowana i dotyczy to tylko tej sesji. To więc nie jest „oszczędność”.
- **Rozliczenie API:** `API cost this session: $4.37`
  Szacunek po stronie klienta. Wiążąca jest Twoja faktura.
- Końcowa `*` oznacza, że model bez znanej ceny został policzony według stawek innego modelu.

Wpisz `/tokenomics-explain`, aby zobaczyć to wyjaśnienie w aplikacji.

## <a name="install"></a>Instalacja

### <a name="which-way-is-right-for-you"></a>Która droga jest dla Ciebie?

| Używasz Claude Code … | Zainstaluj tak |
|---|---|
| tylko w **aplikacji desktopowej Claude** (karta Code) | [A: aplikacja desktopowa](#a-desktop-app) |
| w **terminalu** (polecenie `claude`) | [B: terminal](#b-terminal), wybierz zakres **user** |
| w **obu** | B z zakresem **user** obejmuje oba, albo A w aplikacji |
| w **projekcie zespołowym**, żeby mieli go wszyscy w repozytorium | [B](#b-terminal) z zakresem **project** |
| do **pracy nad samym Tokenomics** | [C: rozwój](#c-development) |

### <a name="a-desktop-app"></a>A: Aplikacja desktopowa

Aplikacja desktopowa nie ma polecenia `/plugin` i nie potrzebuje terminala:

1. Kliknij **+** obok pola promptu.
2. Wybierz **Plugins** → **Add marketplace** i wpisz `Rheinwolf/tokenomics`.
3. Kliknij **Install** (lub **Add plugin**) obok `tokenomics-bar`.
4. Wpisz `/tokenomics-setup`, aby wybrać, co pokazuje pasek.

### B: Terminal

Potrzebujesz narzędzia wiersza poleceń Claude Code, czyli polecenia `claude`. Jeśli terminal mówi *"claude" is not recognized* (lub *command not found*), nie jest ono zainstalowane: użyj [A](#a-desktop-app) albo najpierw zainstaluj je według [instrukcji instalacji Anthropic](https://code.claude.com/docs/en/setup).

W sesji Claude Code w terminalu:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

albo bezpośrednio z powłoki (PowerShell, bash, zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

Odpowiedz `y`, aby dodać marketplace, a potem wybierz zakres:

| Zakres | Gdzie działa pasek | Dla kogo |
|---|---|---|
| **User** (zalecany) | w każdej sesji i każdym projekcie na tym komputerze, w terminalu i w karcie Code aplikacji desktopowej | dla Ciebie |
| **Project** | tylko w tym projekcie, dla wszystkich, którzy używają repozytorium (zapisany w ustawieniach projektu) | dla zespołów |
| **Local** | tylko w tym projekcie, tylko dla Ciebie | do wypróbowania w jednym projekcie |

### <a name="c-development"></a>C: Rozwój

Aby uruchamiać Tokenomics z folderu podczas zmieniania go, zobacz [CONTRIBUTING.md](CONTRIBUTING.md):

```
claude --plugin-dir /path/to/tokenomics
```

### <a name="updating"></a>Aktualizacja

Claude Code nie aktualizuje wtyczek z marketplace’ów, które dodano samodzielnie, chyba że dla danego marketplace’u włączona jest automatyczna aktualizacja, więc instalacja może zostać na starej wersji. Skrypt aktualizacji podnosi do najnowszej wersji każdą instalację Tokenomics na komputerze: instalację user oraz instalacje project lub local w ich folderach. Uruchamia tylko własne polecenia wtyczek Claude Code (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) i jasno mówi, gdy czegoś nie udało się zaktualizować, na przykład bez internetu. W Windows znajduje też kopię Claude Code dołączoną do aplikacji desktopowej; w macOS i Linux potrzebuje polecenia `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS i Linux (potrzebne polecenie `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Wolisz najpierw przeczytać? Pobierz [`update.ps1`](../../update.ps1) lub [`update.sh`](../../update.sh), przejrzyj go i uruchom z pełną ścieżką, np. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` lub `sh ~/Downloads/update.sh`. Potem uruchom ponownie aplikację Claude albo zacznij nową sesję; pasek zaczyna się od swojej wersji.

Instalacji sprzed 0.11.0 (wtyczka `tokenomics`, marketplace `tokenomics`) nie da się zaktualizować na miejscu; skrypt ją rozpoznaje i pokazuje trzy polecenia, które ją zastępują.

Aby dostawać przyszłe wersje bez skryptu, włącz automatyczną aktualizację dla marketplace’u `rheinwolf` w menedżerze wtyczek Claude Code (*Turn on auto-update*, w `/plugin` → Marketplaces w sesji terminala), jeśli Twój Claude Code to oferuje.

Bez skryptu: w aplikacji desktopowej przez **+** → **Plugins**; w terminalu przez

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

### <a name="after-installing"></a>Po instalacji

- Twoje wybory z konfiguracji (język, które elementy pokazywać, waluta) są zapisywane raz i obowiązują w każdej sesji i każdym projekcie.
- Tokenomics możesz w każdej chwili wyłączyć w menedżerze wtyczek Claude Code, także dla pojedynczych projektów.
- Aby zaktualizować, zobacz [Aktualizacja](#updating). Pasek zawsze zaczyna się od swojej wersji, `Tokenomics x.y.z`.

Każda wersja jest też publikowana w GitHub Packages jako pakiet npm `@rheinwolf/tokenomics-bar` (zob. *Packages* na stronie repozytorium), jako archiwum tej wersji. Claude Code nie instaluje stamtąd wtyczek, więc użyj jednej z dróg powyżej.

## <a name="setup"></a>Konfiguracja

Po instalacji wpisz:

```
/tokenomics-setup
```

Krótka konfiguracja z przewodnikiem otwiera się we własnym oknie pytań Claude i pyta krok po kroku:

0. **Język**: English jest zawsze proponowany, razem z językiem rozpoznanym w Twoich ostatnich wiadomościach. Możesz też wpisać dowolny język, po angielsku albo w swoim języku („Polish” lub „Polski”). Teksty konfiguracji istnieją w językach English, Deutsch, Français, Español, Italiano, Polski, Nederlands i Português; inne języki wracają do angielskiego.
1. **Jedno pytanie na element, każde z krótkim wyjaśnieniem**, na które odpowiadasz *Tak* lub *Nie*:
   - limity użycia (5h / 7d)
   - czasy resetu (`resets in 1h59m`)
   - zapełnienie kontekstu
   - model
   - projekt + gałąź git
   - zmienione linie (`+120 / −30 lines`), pytanie tylko gdy projekt + git to *Tak*
   - koszt na zmienioną linię (`$0.02 / line`), pytanie tylko gdy zmienione linie to *Tak*
   - suma dnia (`today $12.40`), wszystkie dzisiejsze sesje na tym komputerze
   - czas sesji

   Kwota kosztu jest zawsze widoczna.
2. **Ostrzeżenie o koszcie**: koszt robi się żółty `△` i czerwony `▲` przy dwóch kwotach w USD. Proponowane `$10 / $25`, *Bez ostrzeżenia*, albo wpisz własne (np. `5/20`).
3. **Powiadomienie o limicie**: krótkie powiadomienie, gdy limit 5h, 7d lub tygodniowy limit Fable przekroczy 75 %, raz na limit i okres resetu. Pytanie tylko wtedy, gdy limity są widoczne.
4. **Tygodniowy limit Fable** (opcjonalny): pokazuje `7d limit 42%` za nazwą modelu, gdy używasz Fable. Wymaga jednego małego zapytania do Anthropic, zob. [Prywatność](#privacy). Pytanie tylko wtedy, gdy limity i model są widoczne; włącza go tylko wyraźne *Tak*.
5. **Druga waluta** (opcjonalna): np. EUR, GBP, CHF lub dowolny kod, który wpiszesz
6. **Kurs** dla tej waluty: **stały kurs**, który wpisujesz (np. `0.92`), albo opcjonalnie **dzienny kurs referencyjny Europejskiego Banku Centralnego** (jedno zapytanie dziennie do ecb.europa.eu, zob. [Prywatność](#privacy)). Kurs albo `ECB <date>` pojawia się obok przeliczonej kwoty.

Twoje wybory są zapisywane i obowiązują w każdej sesji. Dopóki nie przeprowadzisz konfiguracji, widać wszystko i pokazywane jest tylko USD.

### <a name="commands"></a>Polecenia

| Polecenie | Co robi |
|---|---|
| `/tokenomics-setup` | konfiguracja z przewodnikiem (także `/tokenomics setup`) |
| `/tokenomics` | szybkie przełączenie: kompaktowy (koszt, limity, kontekst) ↔ Twój wybór |
| `/tokenomics compact` · `full` | przełącza na kompaktowy albo z powrotem na Twój wybór |
| `/tokenomics-explain` | wyjaśnia kwotę kosztu |
| `/tokenomics-changes` | otwiera lub zamyka [panel zmian](#changes-pane) |
| `/tokenomics-reset` | wraca do ustawień domyślnych (zachowuje język konfiguracji) |

### <a name="changes-pane"></a>Panel zmian

`/tokenomics-changes` otwiera obok czatu panel, który wymienia każdy plik zmieniony od ostatniego commita, z liniami dodanymi i usuniętymi dla każdego pliku, nowymi plikami oznaczonymi `new` i sumą na górze. Odświeża się po każdej turze i pamięta, czy był otwarty. Uruchom polecenie ponownie, aby go zamknąć.

## <a name="privacy"></a>Prywatność

**Tokenomics nigdzie nie wysyła niczego o Tobie** i nie ma telemetrii. Domyślnie **nie wykonuje żadnych zapytań sieciowych**; wszystko zostaje na Twoim komputerze.

Są dwa wyjątki, oba **opcjonalne (opt-in)**. Pierwszy: jeśli w `/tokenomics-setup` wybierzesz *Dzienny kurs EBC*, Tokenomics najwyżej raz dziennie pobiera publiczne kursy referencyjne Europejskiego Banku Centralnego z `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. To zwykłe pobranie publicznego pliku: bez konta, bez klucza, bez danych o Tobie w zapytaniu (serwer EBC widzi Twój adres IP, jak każda strona internetowa). Wynik jest przechowywany na ten dzień w lokalnym magazynie wtyczek Claude Code. Także nieudane pobranie (brak internetu albo waluta, której EBC nie podaje) liczy się jako zapytanie tego dnia; następna próba jest następnego dnia albo gdy ponownie uruchomisz `/tokenomics-setup`. Przy stałym kursie albo samym USD nie jest wykonywane żadne zapytanie. Jeśli brakuje wartości albo wywołanie się nie powiedzie, ten segment jest ukrywany, a aplikacja nigdy nie jest zakłócana.

**Drugi wyjątek, również opcjonalny:** jeśli w `/tokenomics-setup` odpowiesz *Tak* na **tygodniowy limit Fable**, Tokenomics pyta o niego Anthropic, bo Claude Code nie przekazuje tego limitu wtyczkom. To to samo zapytanie tylko do odczytu, które Claude Code wykonuje dla `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`. To sam Claude Code dodaje do zapytania Twoje logowanie; Tokenomics trzyma tylko nieprzezroczysty uchwyt (`$.session.authorize()`) i nigdy nie widzi Twojego tokenu. Zapytanie nie zawiera nic o Twojej pracy, a z odpowiedzi zachowywany jest tylko wiersz Fable. Zapytanie jest wykonywane tylko wtedy, gdy modelem jest Fable i model jest widoczny (limity i model włączone, nie w trybie kompaktowym), tylko z subskrypcją Claude (gdzie Claude Code podaje limity 5h/7d) z logowaniem bearer, i tylko po zakończonej turze, na starcie sesji albo gdy kończysz `/tokenomics-setup` odpowiedzią *Tak* (jeśli pozwala na to timer), nigdy w czasie bezczynności. Wszystkie sesje dzielą jeden 5-minutowy timer, więc jest najwyżej około jedno zapytanie na 5 minut; nieudane zapytanie nie jest powtarzane wcześniej. Wyłączenie go w jednej sesji zatrzymuje je we wszystkich, a odpowiedź, która przyjdzie po wyłączeniu, jest odrzucana. Gdy ustawiona jest `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC`, Claude Code odmawia tego zapytania.

### <a name="what-it-reads"></a>Co odczytuje

| Dane | Po co | Jak |
|---|---|---|
| Koszt sesji, limity 5h/7d, zapełnienie kontekstu, czas rozpoczęcia | kwoty na pasku | `$.session.usage()`, lokalnie w Claude Code |
| Nazwa modelu | segment modelu | `$.session.model()` |
| Tygodniowy limit Fable (opcjonalny) | `7d limit 42%` za nazwą modelu | odpowiedź Anthropic o użyciu (`limits`, wiersz `weekly_scoped` Fable), zob. wyżej |
| Folder projektu | jego nazwa dla segmentu projektu | `$.session.root()` |
| Gałąź git i niezatwierdzone zmiany | segment `project · branch ✗` i `+/− lines` | trzy polecenia git tylko do odczytu, uruchamiane lokalnie w folderze projektu, wymienione poniżej |
| Twoje ostatnie wiadomości na czacie (tylko tekst) | **tylko podczas `/tokenomics-setup`**, aby odgadnąć Twój język dla wstępnie wybranej opcji; liczone lokalnie, nigdy nie zapisywane ani nie wysyłane | `$.session.messages()` |

### <a name="programs-it-runs"></a>Programy, które uruchamia

Tokenomics uruchamia dokładnie jeden program: **`git`**, i tylko te trzy polecenia tylko do odczytu, zapisane jako stały tekst w `hooks/register.ts` (funkcja `refreshRepo`):

| Polecenie | Po co |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | nazwa bieżącej gałęzi (np. `main`) |
| `git status --porcelain --untracked-files=all` | czy są niezatwierdzone zmiany (`✗`) i nowe pliki dla panelu zmian |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | ile linii dodano i usunięto, dla każdego pliku (`+120 / −30 lines` i panel zmian) |

Każde zaczyna się od `git -c core.quotePath=false -c core.fsmonitor=false`. Pierwsze ustawienie sprawia, że git wypisuje nazwy plików z polskimi znakami i innymi nieangielskimi literami bez zmian. Drugie, razem z `--no-ext-diff` i `--no-textconv`, nie pozwala gitowi uruchamiać programów pomocniczych, które mogłaby wskazać własna konfiguracja git repozytorium.

- Są uruchamiane w folderze projektu bieżącej sesji, na starcie sesji i po każdej turze, z limitem czasu 5 sekund.
- Tylko odczytują. Niczego nie zmieniają, nie łączą się z żadnym serwerem (bez `fetch`, `pull` ani `push`), a ich wynik służy tylko do narysowania paska.
- Jeśli git nie jest zainstalowany albo folder nie jest repozytorium git, segment projektu pokazuje po prostu nazwę folderu.
- Aby całkowicie ich uniknąć, odpowiedz *Nie* na **projekt + git** w `/tokenomics-setup` i nie otwieraj panelu zmian.

### <a name="what-it-stores"></a>Co zapisuje

Tylko Twoje wybory z konfiguracji (język, które elementy pokazywać, przełącznik kompaktowy, ostrzeżenie o koszcie, powiadomienie o limicie, waluta i kurs, czy panel zmian jest otwarty, tygodniowy limit Fable włączony czy nie), koszty dzisiejszych sesji dla sumy dnia (dwie liczby na sesję: ile dodała dziś i jej dotychczasowa suma; przechowywane do następnego dnia), które okresy limitów zostały już zgłoszone oraz, jeśli to wybrałeś, dzisiejszy kurs EBC dla Twojej waluty i ostatni odczyt tygodniowego limitu Fable (procent i czas resetu); gdy już to wybierzesz, także czas ostatniego zapytania o Fable z losowym identyfikatorem rezerwacji (wspólny 5-minutowy timer), usuwane, gdy to wyłączysz. Wszystko w lokalnym magazynie wtyczek Claude Code (`$.store`).

### <a name="what-each-hook-does"></a>Co robi każdy hook

| Hook | Co robi |
|---|---|
| `session.start` | rejestruje pięć poleceń `/tokenomics…`, wczytuje zapisaną konfigurację, odczytuje informacje git, pobiera dzienny kurs EBC, jeśli go wybrałeś, wczytuje ostatni odczyt tygodniowego limitu Fable i, jeśli go wybrałeś i pora na to, pyta o nowy, ponownie otwiera panel zmian, jeśli był otwarty |
| `command.run` | odpowiada tylko na pięć poleceń `/tokenomics…`; nie dotyka żadnego innego polecenia |
| `session.measure` | rysuje pasek na nowo, gdy zmieni się koszt, limity lub kontekst |
| `turn.complete` | odświeża informacje git (oraz, jeśli to wybrałeś, dzisiejszy kurs EBC i, najwyżej co 5 minut, gdy modelem jest Fable, tygodniowy limit Fable) po każdej turze i rysuje pasek na nowo |
| `ui.render` (`AbovePrompt`) | rysuje pasek nad promptem |
| `ui.render` (`Pane`) | rysuje panel zmian (`/tokenomics-changes`) |

Tokenomics nie używa żadnej innej wtyczki i nie wywołuje niczego poza własnym interfejsem wtyczek Claude Code.

Znalazłeś problem z bezpieczeństwem? Zgłoś go prywatnie, zob. [SECURITY.md](SECURITY.md).

## <a name="development"></a>Rozwój

```
node --test "test/*.test.ts"
```

uruchamia każdy test w `test/` za pomocą wbudowanego narzędzia testowego Node: formatter na przykładowych danych (subskrypcja, rozliczenie API, brakujące wartości, ścieżki Windows), przypadki brzegowe (zepsuty wynik git, wartości NaN i ujemne, limity powyżej 100 %, nazwy Unicode, niepełne dane EBC), tłumaczenia, kontrolę składni i kontrolę wersji. GitHub Actions uruchamia to samo na Ubuntu i Windows przy każdym pushu i pull requeście (zob. `.github/workflows/ci.yml`).

## <a name="contributing"></a>Współtworzenie

Zgłoszenia błędów, pomysły i tłumaczenia są mile widziane: zob. [CONTRIBUTING.md](CONTRIBUTING.md) i [Kodeks postępowania](CODE_OF_CONDUCT.md). Ten README, pozostałe dokumenty i wiki są też dostępne w 15 innych językach (linki na górze); zostały przetłumaczone z pomocą AI, a wersją główną pozostaje angielska. Jak Tokenomics uwzględnia daltonizm i inne potrzeby, opisuje [ACCESSIBILITY.md](ACCESSIBILITY.md).

## <a name="license"></a>Licencja

MIT, zob. [LICENSE](../../LICENSE).
