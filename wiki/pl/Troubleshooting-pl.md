<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>Rozwiązywanie problemów

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · [Español](Troubleshooting-es) · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · **Polski** · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](Troubleshooting); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](Translations-pl#documentation-and-wiki).

## <a name="the-bar-does-not-show"></a>Pasek się nie pojawia

- Sprawdź, czy `tokenomics-bar` jest zainstalowany i włączony w menedżerze wtyczek Claude Code.
- Poszukaj na czacie **szarego wiersza** zaczynającego się od `tokenomics-bar`, na przykład `reload failed: …` lub `hooks module did not load: …`. Wskazuje on problem. Wklej go do [zgłoszenia błędu](https://github.com/Rheinwolf/tokenomics/issues/new/choose).
- Pasek ukrywa się, dopóki Claude Code nie poda jeszcze żadnych liczb. Wyślij wiadomość, a się pojawi.
- Jeśli pasek nad promptem jest zwinięty, rozwiń go ponownie.

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>Pasek zniknął po aktualizacji Claude Code

Tokenomics jest zbudowany na interfejsie modów Claude Code, który Claude Code oznacza jako Early Access (wczesny dostęp): może się zmienić między wersjami Claude Code bez zapowiedzi. Jeśli pasek zniknie zaraz po aktualizacji:

- Poszukaj opisanego wyżej **szarego wiersza** i wklej go do [zgłoszenia błędu](https://github.com/Rheinwolf/tokenomics/issues/new/choose), razem ze swoją wersją Claude Code.
- Zaktualizuj Tokenomics (zobacz [[Instalacja|Installation-pl]]); poprawka mogła już wyjść.

## <a name="a-command-is-missing-from-the--list"></a>Brakuje polecenia na liście `/`

Claude Code wczytuje listę poleceń na starcie sesji. Zacznij nową sesję. Do tego czasu te same funkcje działają ze spacją: `/tokenomics setup`, `/tokenomics explain`, `/tokenomics reset`.

## <a name="no-5h--7d-limits"></a>Brak limitów 5h / 7d

Limity istnieją tylko przy subskrypcji i dopiero po pierwszej odpowiedzi w sesji. Przy rozliczeniu API są celowo pomijane.

## <a name="no-project-or-branch"></a>Brak projektu lub gałęzi

Folder nie jest repozytorium git, git nie jest zainstalowany albo w `/tokenomics-setup` odpowiedziałeś *Nie* na projekt + git.

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>Brak gita, git jest wolny albo folder jest nietypowy

Tokenomics nigdy nie czeka na gita i nigdy nie pokazuje przez niego błędu:

- **Git nie jest zainstalowany** albo folder nie jest repozytorium: projekt, gałąź i zmienione linie są po prostu pomijane. Reszta paska działa jak zwykle.
- **Git jest wolny** (bardzo duże repozytoria): każde polecenie git jest zatrzymywane po 5 sekundach. Gałąź i zmienione linie są wtedy pomijane do następnego odświeżenia, które próbuje ponownie.
- **Nietypowy wynik** (obcięte wiersze, dziwne nazwy plików): wiersze, których Tokenomics nie potrafi odczytać, są pomijane, nigdy zgadywane. Nazwy plików z polskimi znakami lub innymi nieangielskimi literami pojawiają się bez zmian.

## <a name="offline-or-the-ecb-is-unreachable"></a>Offline albo EBC jest nieosiągalny

Przy włączonym dziennym kursie EBC Tokenomics pyta EBC najwyżej raz dziennie. Jeśli to pobranie się nie uda, przeliczona kwota zachowuje ostatni kurs, jaki ma; jeśli nie ma żadnego, pokazywane są tylko dolary. Nic nie blokuje paska. Następna próba jest następnego dnia albo od razu, gdy ponownie uruchomisz `/tokenomics-setup`.

EBC podaje około 30 walut. Dla waluty, której nie podaje, konfiguracja powie Ci to na końcu; wybierz wtedy stały kurs.

## <a name="odd-numbers-from-claude-code"></a>Dziwne liczby z Claude Code

Wartości ujemne, brakujące lub nieprawidłowe są ukrywane, nigdy pokazywane jako `NaN` lub `-1%`. Limity powyżej 100 % pozostają czerwone z `▲`.

## <a name="the-cost-looks-different-from-my-invoice"></a>Koszt wygląda inaczej niż na mojej fakturze

Kwota to szacunek po stronie klienta według cennika. Zobacz [[Kwota kosztu|The-cost-figure-pl]].

## <a name="other-chats-still-show-an-old-version"></a>Inne czaty wciąż pokazują starą wersję

Claude Code nie aktualizuje wtyczek z marketplace’ów, które dodano samodzielnie, chyba że włączona jest dla nich automatyczna aktualizacja. Uruchom skrypt aktualizacji, jedną linijkę w PowerShell lub terminalu, z [Instalacja → Aktualizacja](Installation-pl#updating), a potem uruchom ponownie aplikację Claude albo zacznij nową sesję. Pasek zaczyna się od swojej wersji, więc widzisz, która działa.

## <a name="my-setup-was-reset-after-an-update"></a>Moja konfiguracja zresetowała się po aktualizacji

Wersja 0.11.0 zmieniła nazwę instalacji na `tokenomics-bar`, więc zapisane wybory zaczęły się raz od nowa. Uruchom ponownie `/tokenomics-setup`.
