<!-- translation: FAQ 32a4ad001c5b3d21 -->
# <a name="faq"></a>Częste pytania

<!-- languages -->
[English](FAQ) · [简体中文](FAQ-zh-Hans) · [हिन्दी](FAQ-hi) · [Español](FAQ-es) · [العربية](FAQ-ar) · [Français](FAQ-fr) · [বাংলা](FAQ-bn) · [Português](FAQ-pt) · [Русский](FAQ-ru) · [Bahasa Indonesia](FAQ-id) · [اردو](FAQ-ur) · [Deutsch](FAQ-de) · [日本語](FAQ-ja) · [Italiano](FAQ-it) · **Polski** · [Nederlands](FAQ-nl)
<!-- /languages -->

> [!NOTE]
> Ta strona została przetłumaczona z angielskiego z pomocą AI. Wiążąca jest [wersja angielska](FAQ); jeśli tłumaczenie się różni, obowiązuje tekst angielski. Poprawki są bardzo mile widziane: [jak pomóc](Translations-pl#documentation-and-wiki).

**Czy Tokenomics coś kosztuje?**
Nie. Jest darmowy i open source na licencji MIT i sam nie wywołuje żadnych modeli.

**Czy „API value” to pieniądze, które zaoszczędziłem?**
Nie. To tyle, ile sesja kosztowałaby według cennika API; cena Twojego planu nie jest odejmowana. Zobacz [[Kwota kosztu|The-cost-figure-pl]].

**Dlaczego pasek jest po angielsku?**
Żeby czytał się tak samo dla każdego i był krótki. Konfiguracja, `/tokenomics-explain`, dokumentacja i ta wiki są przetłumaczone; zobacz [[Tłumaczenia|Translations-pl]].

**Czy Tokenomics jest w oficjalnym katalogu wtyczek Anthropic?**
Jeszcze nie. Katalog przyjmuje obecnie wtyczki z własnym kodem (mody) tylko od zweryfikowanych organizacji. Tokenomics instaluje się zamiast tego z własnego marketplace’u na GitHubie, zobacz [[Instalacja|Installation-pl]].

**Czy Tokenomics mógłby być zwykłym skillem?**
Nie. Skill to zestaw tekstowych instrukcji dla Claude. Nie potrafi narysować stałego paska, a sam Claude nie widzi kosztu ani limitów sesji. Potrafi to tylko kod działający wewnątrz Claude Code.

**Czy spowalnia Claude Code?**
Bez zauważalnego wpływu. Odczytuje liczby, które Claude Code już ma, i uruchamia trzy krótkie polecenia git na starcie sesji i po każdej turze.

**Skąd nazwa tokenomics-bar?**
Nazwa `tokenomics` była już zajęta przez inną wtyczkę. Pasek i polecenia nadal nazywają się Tokenomics.
