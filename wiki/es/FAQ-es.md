<!-- translation: FAQ 32a4ad001c5b3d21 -->
# <a name="faq"></a>Preguntas frecuentes

<!-- languages -->
[English](FAQ) · [简体中文](FAQ-zh-Hans) · [हिन्दी](FAQ-hi) · **Español** · [العربية](FAQ-ar) · [Français](FAQ-fr) · [বাংলা](FAQ-bn) · [Português](FAQ-pt) · [Русский](FAQ-ru) · [Bahasa Indonesia](FAQ-id) · [اردو](FAQ-ur) · [Deutsch](FAQ-de) · [日本語](FAQ-ja) · [Italiano](FAQ-it) · [Polski](FAQ-pl) · [Nederlands](FAQ-nl)
<!-- /languages -->

> [!NOTE]
> Esta página se tradujo del inglés con ayuda de IA. La [versión en inglés](FAQ) es la que vale; si la traducción difiere, se aplica el texto en inglés. Las mejoras son muy bienvenidas: [cómo ayudar](Translations-es#documentation-and-wiki).

**¿Tokenomics cuesta algo?**
No. Es gratuito y de código abierto bajo la licencia MIT, y no hace llamadas a modelos por su cuenta.

**¿El "API value" es dinero que he ahorrado?**
No. Es lo que la sesión costaría a precios de lista de la API; el precio de tu plan no se resta. Consulta [[La cifra de coste|The-cost-figure-es]].

**¿Por qué la barra está en inglés?**
Para que se lea igual para todo el mundo y siga siendo corta. La configuración, `/tokenomics-explain`, la documentación y esta wiki están traducidas; consulta [[Traducciones|Translations-es]].

**¿Está Tokenomics en el directorio oficial de plugins de Anthropic?**
Todavía no. Por ahora el directorio solo acepta plugins con código propio (mods) de organizaciones verificadas. Tokenomics se instala desde su propio marketplace de GitHub, ver [[Instalación|Installation-es]].

**¿Podría Tokenomics ser simplemente una skill?**
No. Una skill son instrucciones en texto para Claude. No puede dibujar una barra permanente, y el propio Claude no puede ver el coste ni los límites de la sesión. Solo puede hacerlo código que se ejecute dentro de Claude Code.

**¿Hace más lento Claude Code?**
Sin efecto apreciable. Lee cifras que Claude Code ya tiene y ejecuta tres comandos git cortos al iniciar la sesión y después de cada turno.

**¿Por qué el nombre tokenomics-bar?**
El nombre `tokenomics` ya lo usaba otro plugin. La barra y los comandos se siguen llamando Tokenomics.
