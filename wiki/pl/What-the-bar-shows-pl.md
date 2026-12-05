<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>Co pokazuje pasek

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · [Español](What-the-bar-shows-es) · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · **Polski** · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](What-the-bar-shows); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](Translations-pl#documentation-and-wiki).

Od lewej do prawej:

| Segment | Przykład | Uwagi |
|---|---|---|
| Nazwa i wersja | `Tokenomics 0.29.0` | zawsze pierwsza |
| Czas sesji | `1h30m` | od startu sesji (wznowiona sesja liczy od swojego pierwszego startu) |
| Koszt lub wartość | `API value this session: $4.37` | zobacz [[Kwota kosztu|The-cost-figure-pl]] |
| Limit 5-godzinny | `5h limit 41% · resets in 1h59m` | tylko z subskrypcją |
| Limit 7-dniowy | `7d limit 17% · resets in 3d11h` | tylko z subskrypcją |
| Kontekst | `context 38%` | jak pełne jest okno kontekstu modelu |
| Model | `Opus 5.5` | z włączonym **tygodniowym limitem Fable** i Fable jako modelem: `Fable 5.2 · 7d limit 42% · resets in 3d11h`, w kolorach [[sygnalizacji|Traffic-light-pl]]; każdy inny model pokazuje tylko nazwę |
| Projekt i git | `my-project · main ✗` | nazwa folderu, gałąź, `✗` = niezatwierdzone zmiany |
| Linie | `+120 / −30 lines` | niezatwierdzone linie względem ostatniego commita; dla każdego pliku w panelu zmian (`/tokenomics-changes`) |
| Koszt na linię | `$0.02 / line` | koszt sesji podzielony przez zmienione linie; tylko dla zabawy, nie mierzy jakości |
| Dziś | `today $12.40` | ile dodały dziś wszystkie sesje na tym komputerze (koszt lub wartość API); pojawia się, gdy różni się od kosztu tej sesji. Sesja trwająca po północy dolicza tylko to, co przyszło po niej |

Limity i kontekst używają [[sygnalizacji świetlnej|Traffic-light-pl]]. Gdy w [[konfiguracji|Setup-pl]] ustawiono ostrzeżenie o koszcie, koszt też: `△` przy pierwszej kwocie, `▲` przy drugiej.

Z włączonym **powiadomieniem o limicie** krótkie powiadomienie, np. `Tokenomics: ▲ 5h limit 78% · resets in 1h20m`, pojawia się raz, gdy limit przekroczy 75 %, i ponownie dopiero po resecie tego limitu. Z włączonym tygodniowym limitem Fable brzmi ono `▲ Fable 7d limit 78%`.

**Nic nie jest zgadywane.** Jeśli Claude Code nie dostarcza wartości (na przykład limitów przy rozliczeniu API albo kontekstu przed pierwszą odpowiedzią), ten segment jest po prostu pomijany.
