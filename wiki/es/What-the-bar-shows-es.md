<!-- translation: What-the-bar-shows 9a8490d078ffbcbe -->
# <a name="what-the-bar-shows"></a>Qué muestra la barra

<!-- languages -->
[English](What-the-bar-shows) · [简体中文](What-the-bar-shows-zh-Hans) · [हिन्दी](What-the-bar-shows-hi) · **Español** · [العربية](What-the-bar-shows-ar) · [Français](What-the-bar-shows-fr) · [বাংলা](What-the-bar-shows-bn) · [Português](What-the-bar-shows-pt) · [Русский](What-the-bar-shows-ru) · [Bahasa Indonesia](What-the-bar-shows-id) · [اردو](What-the-bar-shows-ur) · [Deutsch](What-the-bar-shows-de) · [日本語](What-the-bar-shows-ja) · [Italiano](What-the-bar-shows-it) · [Polski](What-the-bar-shows-pl) · [Nederlands](What-the-bar-shows-nl)
<!-- /languages -->

> [!NOTE]
> Esta página se tradujo del inglés con ayuda de IA. La [versión en inglés](What-the-bar-shows) es la que vale; si la traducción difiere, se aplica el texto en inglés. Las mejoras son muy bienvenidas: [cómo ayudar](Translations-es#documentation-and-wiki).

De izquierda a derecha:

| Segmento | Ejemplo | Notas |
|---|---|---|
| Nombre y versión | `Tokenomics 0.29.0` | siempre lo primero |
| Duración de la sesión | `1h30m` | desde que empezó la sesión (una sesión reanudada cuenta desde su primer inicio) |
| Coste o valor | `API value this session: $4.37` | ver [[La cifra de coste|The-cost-figure-es]] |
| Límite de 5 horas | `5h limit 41% · resets in 1h59m` | solo con suscripción |
| Límite de 7 días | `7d limit 17% · resets in 3d11h` | solo con suscripción |
| Contexto | `context 38%` | lo lleno que está la ventana de contexto del modelo |
| Modelo | `Opus 5.5` | con el **límite semanal de Fable** activado y Fable como modelo: `Fable 5.2 · 7d limit 42% · resets in 3d11h`, con los colores del [[semáforo|Traffic-light-es]]; cualquier otro modelo solo muestra su nombre |
| Proyecto y git | `my-project · main ✗` | nombre de la carpeta, rama, `✗` = cambios sin commit |
| Líneas | `+120 / −30 lines` | líneas sin commit frente al último commit; por archivo en el panel de cambios (`/tokenomics-changes`) |
| Coste por línea | `$0.02 / line` | coste de la sesión dividido entre las líneas cambiadas; por diversión, no mide la calidad |
| Hoy | `today $12.40` | lo que han sumado hoy todas las sesiones de este ordenador (coste o valor API); se muestra cuando difiere del coste de esta sesión. Una sesión que pasa la medianoche solo suma lo que viene después |

Los límites y el contexto usan el [[semáforo|Traffic-light-es]]. Con un aviso de coste configurado en la [[configuración|Setup-es]], el coste también: `△` en el primer importe, `▲` en el segundo.

Con el **aviso de límite** activado, un breve aviso como `Tokenomics: ▲ 5h limit 78% · resets in 1h20m` aparece una vez cuando un límite supera el 75 %, y otra vez solo después de que ese límite se haya reiniciado. Con el límite semanal de Fable activado, dice `▲ Fable 7d limit 78%`.

**No se adivina nada.** Si Claude Code no proporciona un valor (por ejemplo los límites con facturación por API, o el contexto antes de la primera respuesta), ese segmento simplemente se omite.
