<!-- translation: Setup bc48bf589a2f11d7 -->
# <a name="setup"></a>Konfiguracja

<!-- languages -->
[English](Setup) · [简体中文](Setup-zh-Hans) · [हिन्दी](Setup-hi) · [Español](Setup-es) · [العربية](Setup-ar) · [Français](Setup-fr) · [বাংলা](Setup-bn) · [Português](Setup-pt) · [Русский](Setup-ru) · [Bahasa Indonesia](Setup-id) · [اردو](Setup-ur) · [Deutsch](Setup-de) · [日本語](Setup-ja) · [Italiano](Setup-it) · **Polski** · [Nederlands](Setup-nl)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](Setup); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](Translations-pl#documentation-and-wiki).

```
/tokenomics-setup
```

Konfiguracja odbywa się we własnym oknie pytań Claude Code, jedno pytanie naraz, każde z krótkim wyjaśnieniem. Możesz przerwać przy każdym pytaniu; wtedy nic się nie zmienia.

## <a name="language"></a>Język

*Which language do you speak?* English jest zawsze proponowany. Druga opcja to język, który Tokenomics rozpoznaje w Twoich ostatnich wiadomościach, np. `Polski (detected)`. Możesz też wpisać dowolny język w **Other**, po angielsku albo w swoim języku: `Polish`, `Polski` i `I speak Polish` działają wszystkie.

Teksty konfiguracji i wyjaśnienia istnieją w językach English, Deutsch, Français, Español, Italiano, Polski, Nederlands i Português. Inne języki wracają do angielskiego. Zobacz [[Tłumaczenia|Translations-pl]].

## <a name="one-question-per-item"></a>Jedno pytanie na element

O każdy element pada osobne pytanie z przykładem, a odpowiada się **Tak** lub **Nie**:

| Element | Przykład | Uwaga |
|---|---|---|
| Limity użycia | `5h limit 41%` | limity 5-godzinny i 7-dniowy, tylko z subskrypcją, kolory [[sygnalizacji|Traffic-light-pl]] |
| Czasy resetu | `resets in 1h59m` | pokazywane za każdym limitem |
| Kontekst | `context 38%` | jak pełne jest okno kontekstu |
| Model | `Opus 5.5` | |
| Projekt + git | `my-project · main ✗` | uruchamia lokalnie trzy polecenia git tylko do odczytu; przy *Nie* żadnego |
| Zmienione linie | `+120 / −30 lines` | pytanie tylko gdy projekt + git to *Tak* |
| Koszt na linię | `$0.02 / line` | pytanie tylko gdy zmienione linie to *Tak* |
| Suma dnia | `today $12.40` | wszystkie dzisiejsze sesje na tym komputerze, zapisywane lokalnie |
| Czas sesji | `1h30m` | |

Kwota kosztu jest zawsze widoczna. Aby później zmienić pojedynczą odpowiedź, po prostu uruchom konfigurację ponownie.

## <a name="cost-warning"></a>Ostrzeżenie o koszcie

Koszt robi się żółty `△` przy pierwszej kwocie i czerwony `▲` przy drugiej, w USD. Wybierz `$10 / $25`, **Bez ostrzeżenia** albo wpisz własne w **Other**: `5/20`, `$5 - $20` lub jedną kwotę, np. `8` (tylko żółty).

## <a name="limit-notice"></a>Powiadomienie o limicie

*Tak* pokazuje krótkie powiadomienie, gdy limit 5h, 7d lub tygodniowy limit Fable przekroczy 75 %, raz na limit i okres resetu. Pytanie tylko wtedy, gdy limity użycia są widoczne.

## <a name="fable-weekly-limit"></a>Tygodniowy limit Fable

*Tak* pokazuje Twój tygodniowy limit Fable za nazwą modelu, np. `Fable 5.2 · 7d limit 42%`, tylko gdy modelem jest Fable. Claude Code nie przekazuje tego limitu wtyczkom, więc Tokenomics pyta o niego Anthropic: to samo zapytanie, które wykonuje `/usage`, najwyżej mniej więcej co 5 minut, tylko z subskrypcją Claude i nie w trybie kompaktowym, z Twoim logowaniem dodanym przez Claude Code (Tokenomics nigdy nie widzi tokenu). Zobacz [[Prywatność i bezpieczeństwo|Privacy-and-security-pl]]. Pytanie tylko wtedy, gdy limity i model są widoczne; każda odpowiedź inna niż wyraźne *Tak* pozostawia go wyłączonym.

## <a name="second-currency"></a>Druga waluta

Dolar zostaje zawsze. Jeśli chcesz, dodaj EUR, GBP, CHF lub dowolny kod waluty, który wpiszesz.

## <a name="rate"></a>Kurs

Dwie możliwości:

- **Dzienny kurs EBC (internet)**: opcjonalny. Raz dziennie Tokenomics pobiera publiczne kursy referencyjne Europejskiego Banku Centralnego (około 30 walut). Pasek pokazuje datę: `$4.37 (≈ 4.16 EUR · ECB 2026-11-26)`. Zobacz [[Prywatność i bezpieczeństwo|Privacy-and-security-pl]].
- **Stały kurs**: wpisz w **Other**, ile w Twojej walucie jest wart 1 USD, np. `0.92`. Bez internetu. Pasek pokazuje kurs: `$4.37 (≈ 4.02 EUR @ 0.92)`.

Jeśli EBC nie ma kursu dla Twojej waluty albo jesteś offline, przeliczona kwota jest pomijana (zachowywany jest ostatni znany kurs z tego dnia).

## <a name="quick-switch"></a>Szybkie przełączenie

`/tokenomics` przełącza między **kompaktowym** paskiem (koszt, limity i kontekst, bez czasów resetu) a **Twoim wyborem** z konfiguracji, i z powrotem.

## <a name="saved-for-every-session"></a>Zapisane dla każdej sesji

Twoje wybory są zapisywane w lokalnym magazynie wtyczek Claude Code i obowiązują w każdej sesji. `/tokenomics-reset` wraca do ustawień domyślnych (wszystko widoczne, tylko USD, bez ostrzeżenia o koszcie, powiadomienie o limicie włączone, bez tygodniowego limitu Fable) i zachowuje Twój język.
