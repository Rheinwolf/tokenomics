<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>Instalacja

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · **Polski** · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](Installation); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](Translations-pl#documentation-and-wiki).

## <a name="which-way-is-right-for-you"></a>Która droga jest dla Ciebie?

| Używasz Claude Code … | Zainstaluj tak |
|---|---|
| tylko w **aplikacji desktopowej Claude** (karta Code) | [A: aplikacja desktopowa](#a-desktop-app) |
| w **terminalu** (polecenie `claude`) | [B: terminal](#b-terminal), wybierz zakres **user** |
| w **obu** | B z zakresem **user** obejmuje oba, albo A w aplikacji |
| w **projekcie zespołowym**, żeby mieli go wszyscy w repozytorium | [B](#b-terminal) z zakresem **project** |
| do **pracy nad samym Tokenomics** | [C: rozwój](#c-development) |

Nie wiesz? Otwórz PowerShell (Windows) lub Terminal (macOS/Linux) i wpisz `claude --version`. Jeśli pojawi się wersja, masz narzędzie terminalowe i możesz użyć B. Jeśli pojawi się *not recognized* lub *command not found*, użyj A.

## <a name="a-desktop-app"></a>A: Aplikacja desktopowa

Aplikacja desktopowa nie ma polecenia `/plugin` i nie potrzebuje terminala.

1. Kliknij **+** obok pola promptu.
2. Wybierz **Plugins** → **Add marketplace** i wpisz `Rheinwolf/tokenomics`.
3. Kliknij **Install** (lub **Add plugin**) obok `tokenomics-bar`.
4. Wpisz `/tokenomics-setup`, aby wybrać, co pokazuje pasek.

## B: Terminal

Potrzebujesz narzędzia wiersza poleceń Claude Code (`claude`). Aby je zainstalować, skorzystaj z [instrukcji instalacji Anthropic](https://code.claude.com/docs/en/setup).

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

## <a name="c-development"></a>C: Rozwój

Aby uruchamiać Tokenomics z folderu podczas zmieniania go:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Szczegóły w [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/pl/CONTRIBUTING.md).

## <a name="updating"></a>Aktualizacja

Claude Code nie aktualizuje wtyczek z marketplace’ów, które dodano samodzielnie, chyba że dla danego marketplace’u włączona jest automatyczna aktualizacja, więc instalacja może zostać na starej wersji. Skrypt aktualizacji podnosi do najnowszej wersji każdą instalację Tokenomics na komputerze: instalację user oraz instalacje project lub local w ich folderach. Uruchamia tylko własne polecenia wtyczek Claude Code (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) i jasno mówi, gdy czegoś nie udało się zaktualizować, na przykład bez internetu. W Windows znajduje też kopię Claude Code dołączoną do aplikacji desktopowej; w macOS i Linux potrzebuje polecenia `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS i Linux (potrzebne polecenie `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Wolisz najpierw przeczytać? Pobierz [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) lub [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh), przejrzyj go i uruchom z pełną ścieżką, np. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` lub `sh ~/Downloads/update.sh`. Potem uruchom ponownie aplikację Claude albo zacznij nową sesję; pasek zaczyna się od swojej wersji.

Instalacji sprzed 0.11.0 (wtyczka `tokenomics`, marketplace `tokenomics`) nie da się zaktualizować na miejscu; skrypt ją rozpoznaje i pokazuje trzy polecenia, które ją zastępują.

Aby dostawać przyszłe wersje bez skryptu, włącz automatyczną aktualizację dla marketplace’u `rheinwolf` w menedżerze wtyczek Claude Code (*Turn on auto-update*, w `/plugin` → Marketplaces w sesji terminala), jeśli Twój Claude Code to oferuje.

Bez skryptu: w aplikacji desktopowej przez **+** → **Plugins**; w terminalu przez

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>Po instalacji

- Uruchom raz `/tokenomics-setup`. Twoje wybory są zapisywane i obowiązują w każdej sesji i każdym projekcie. Do tego czasu widać wszystko i pokazywane jest tylko USD.
- Tokenomics możesz w każdej chwili wyłączyć w menedżerze wtyczek Claude Code, także dla pojedynczych projektów.
- Aby zaktualizować, zobacz [Aktualizacja](#updating). Pasek zawsze zaczyna się od swojej wersji (`Tokenomics x.y.z`). Wszystkie wersje: [Releases](https://github.com/Rheinwolf/tokenomics/releases).

## <a name="common-problems"></a>Częste problemy

| Problem | Przyczyna i rozwiązanie |
|---|---|
| *"claude" is not recognized* / *command not found* | Narzędzie terminalowe nie jest zainstalowane. Użyj [A](#a-desktop-app) albo zainstaluj je według instrukcji instalacji. |
| `/plugin` nic nie robi albo jest „not available” w aplikacji desktopowej | Aplikacja desktopowa nie ma polecenia `/plugin`. Użyj menu **+** ([A](#a-desktop-app)). |
| Nie pojawiło się pytanie o zakres | Prawdopodobnie zainstalowano w aplikacji desktopowej albo tylko dodano marketplace. Sprawdź, czy `tokenomics-bar` jest zainstalowany w **+** → **Plugins**. |
| Pasek pojawia się tylko w jednym projekcie | Został zainstalowany z zakresem **project** lub **local**. Zainstaluj go ponownie z **user**. |
| Zainstalowany, ale paska nie ma | Zobacz [[Rozwiązywanie problemów|Troubleshooting-pl]]. |

## <a name="uninstalling"></a>Odinstalowanie

Usuń `tokenomics-bar` w menedżerze wtyczek Claude Code. Nic nie zostaje poza Twoimi zapisanymi wyborami z konfiguracji w lokalnym magazynie wtyczek Claude Code.
