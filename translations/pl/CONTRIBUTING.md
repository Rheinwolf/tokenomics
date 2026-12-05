<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Współtworzenie Tokenomics

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · **Polski** · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](../../CONTRIBUTING.md); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](CONTRIBUTING.md#the-documentation).

Dzięki, że chcesz pomóc! Zgłoszenia błędów, pomysły, tłumaczenia i kod są mile widziane.

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>Zgłoszenie błędu lub prośba o funkcję

Otwórz [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) i wybierz pasujący szablon. Podaj swoją wersję Tokenomics (pasek zaczyna się od `Tokenomics x.y.z`).

Problemy z bezpieczeństwem idą prywatną drogą opisaną w [SECURITY.md](SECURITY.md), a nie przez publiczne issue.

## <a name="translations"></a>Tłumaczenia

Teksty konfiguracji i `/tokenomics-explain` znajdują się w `hooks/lang.ts` i `hooks/explain.ts`. Poprawki od native speakerów są szczególnie mile widziane. Nowy język wymaga:

1. wpisu w `LANGS` w `hooks/lang.ts` (nazwa, pisownie, częste słowa, teksty konfiguracji)
2. wpisu w `TEXTS` w `hooks/explain.ts`

Sam pasek pozostaje po angielsku.

### <a name="the-documentation"></a>Dokumentacja

README, ten plik, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) i wiki są dostępne w 15 innych językach: 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski i Nederlands. Zostały przetłumaczone z pomocą AI, a wersją główną pozostaje angielska. Tłumaczenia dokumentów leżą w [`translations/`](../../translations), jeden folder na język (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`), z tymi samymi nazwami plików co po angielsku. Strony wiki danego języka leżą w `wiki/<code>/` i kończą się jego kodem, na przykład `FAQ-de`.

- Popraw tłumaczenie pull requestem, który zmienia tylko ten plik.
- Pierwszy wiersz (`<!-- translation: … -->`), pasek języków i linki zostaw bez zmian.
- Pierwszy wiersz zawiera sumę kontrolną angielskiego tekstu, z którego zrobiono tłumaczenie. Gdy angielski tekst się zmieni, `test/translations.test.ts` nie przechodzi, dopóki wszystkie tłumaczenia go nie dogonią, więc nie mogą zostać w tyle. Jeśli zmieniasz angielski dokument lub stronę wiki, napisz o tym w pull requeście; nie musisz go tłumaczyć sam.
- Issue, dyskusje i pull requesty możesz pisać w swoim języku.

## <a name="working-on-the-code"></a>Praca nad kodem

### <a name="setup"></a>Przygotowanie

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Do uruchamiania testów potrzebujesz [Node.js](https://nodejs.org/) 22.18 lub nowszego. Nie ma pakietów do zainstalowania.

### <a name="checks"></a>Testy

Uruchom je przed każdym pull requestem:

```
node --test "test/*.test.ts"
```

Aby dostać raport pokrycia, dodaj `--experimental-test-coverage`. Te same testy działają automatycznie na GitHubie (Ubuntu i Windows) przy każdym pushu i pull requeście; zob. `.github/workflows/ci.yml`. Nowe przypadki brzegowe trafiają do `test/edge.test.ts`.

### <a name="rules-that-matter"></a>Zasady, które się liczą

- **Przekazuj `$` tylko do funkcji zadeklarowanych na najwyższym poziomie pliku.** Claude Code odrzuca mod, który przekazuje `$` do zagnieżdżonej funkcji, a stara wersja po cichu działa dalej.
- **Żadnego nowego dostępu do sieci, żadnych nowych programów.** Tokenomics nie wysyła nic o użytkowniku, nie wykonuje zapytań poza opcjonalnym dziennym pobraniem z EBC i opcjonalnym zapytaniem o tygodniowy limit Fable, i uruchamia tylko trzy udokumentowane polecenia git tylko do odczytu. Wszystko inne wymaga bardzo dobrego powodu i aktualizacji sekcji Prywatność w README oraz SECURITY.md.
- **Czysta logika trafia do `hooks/format.ts`**, żeby dało się ją testować zwykłym Node.
- **Brakujące dane ukrywają segment.** Nigdy nie zgaduj ani nie wymyślaj wartości.
- **Angielski** dla kodu, komentarzy i paska.

### <a name="versions"></a>Wersje

Wydania są automatyczne. Gdy nowa wersja trafia do `main`, GitHub Actions uruchamia testy, tworzy tag `vX.Y.Z` i wydanie z sekcją tej wersji z `CHANGELOG.md` jako notatkami; brakująca sekcja powoduje niepowodzenie wydania. Publikuje też wersję jako pakiet npm `@rheinwolf/tokenomics-bar` w GitHub Packages, razem z każdą już wydaną wersją, której tam jeszcze brakuje. Push do `main` bez nowej wersji niczego nie wydaje. Dependabot dba o aktualność GitHub Actions.

Każde wydanie zmienia wersję we wszystkich tych miejscach, a `test/version.test.ts` sprawdza, czy się zgadzają:

- `.claude-plugin/plugin.json` i `.claude-plugin/marketplace.json`
- `VERSION` w `hooks/explain.ts`
- wiersz `**Version x.y.z**` i przykładowy pasek w `README.md`
- przykładowy pasek w `wiki/Home.md` i pierwszy wiersz w `wiki/What-the-bar-shows.md`
- te same miejsca w tłumaczeniach: `translations/*/README.md`, `wiki/*/Home-*.md` i `wiki/*/What-the-bar-shows-*.md`
- nowy wpis na górze `CHANGELOG.md`

### Wiki

Strony [wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-pl) leżą w folderze `wiki/`, ich tłumaczenia w `wiki/<code>/`. Zmieniaj je tam, w pull requeście jak każdą inną zmianę; każdy push do `main` kopiuje folder do wiki i zastępuje to, co tam jest, więc zmiany zrobione w edytorze wiki w przeglądarce nie przetrwają.

W pull requeście możesz zostawić wersję w spokoju; opiekun ustawia ją przy wydaniu.

## <a name="pull-requests"></a>Pull requesty

Utrzymuj je małe i skupione na jednej rzeczy, opisz, co się zmieniło i dlaczego, i wypełnij listę kontrolną z szablonu.

Każda zmiana, także zmiany opiekuna, trafia do `main` przez pull request z dokładnie jednym commitem, a każdy scalony pull request staje się wydaniem z własnym numerem wersji.

Współtworząc projekt, zgadzasz się, że Twoja praca zostanie opublikowana na [licencji MIT](../../LICENSE) projektu, i przestrzegasz [Kodeksu postępowania](CODE_OF_CONDUCT.md).
