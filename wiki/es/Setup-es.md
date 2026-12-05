<!-- translation: Setup bc48bf589a2f11d7 -->
# <a name="setup"></a>Configuración

<!-- languages -->
[English](Setup) · [简体中文](Setup-zh-Hans) · [हिन्दी](Setup-hi) · **Español** · [العربية](Setup-ar) · [Français](Setup-fr) · [বাংলা](Setup-bn) · [Português](Setup-pt) · [Русский](Setup-ru) · [Bahasa Indonesia](Setup-id) · [اردو](Setup-ur) · [Deutsch](Setup-de) · [日本語](Setup-ja) · [Italiano](Setup-it) · [Polski](Setup-pl) · [Nederlands](Setup-nl)
<!-- /languages -->

> [!NOTE]
> Esta página se tradujo del inglés con ayuda de IA. La [versión en inglés](Setup) es la que vale; si la traducción difiere, se aplica el texto en inglés. Las mejoras son muy bienvenidas: [cómo ayudar](Translations-es#documentation-and-wiki).

```
/tokenomics-setup
```

La configuración se ejecuta en el propio diálogo de preguntas de Claude Code, una pregunta cada vez, cada una con una breve explicación. Puedes cancelar en cualquier pregunta; entonces no cambia nada.

## <a name="language"></a>Idioma

*Which language do you speak?* Siempre se ofrece English. La segunda opción es el idioma que Tokenomics detecta en tus mensajes recientes, p. ej. `Español (detected)`. También puedes escribir cualquier idioma en **Other**, en inglés o en tu propio idioma: `Spanish`, `Español` y `I speak Spanish` funcionan.

Los textos de configuración y de explicación existen en English, Deutsch, Français, Español, Italiano, Polski, Nederlands y Português. Los demás idiomas usan el inglés. Consulta [[Traducciones|Translations-es]].

## <a name="one-question-per-item"></a>Una pregunta por elemento

Cada elemento se pregunta por separado, con un ejemplo, y se responde con **Sí** o **No**:

| Elemento | Ejemplo | Nota |
|---|---|---|
| Límites de uso | `5h limit 41%` | límites de 5 horas y de 7 días, solo con suscripción, colores del [[semáforo|Traffic-light-es]] |
| Horas de reinicio | `resets in 1h59m` | se muestra detrás de cada límite |
| Contexto | `context 38%` | lo lleno que está la ventana de contexto |
| Modelo | `Opus 5.5` | |
| Proyecto + git | `my-project · main ✗` | ejecuta localmente tres comandos git de solo lectura; con *No*, ninguno |
| Líneas cambiadas | `+120 / −30 lines` | solo si proyecto + git es *Sí* |
| Coste por línea | `$0.02 / line` | solo si líneas cambiadas es *Sí* |
| Total del día | `today $12.40` | todas las sesiones de hoy en este ordenador, guardado localmente |
| Duración de la sesión | `1h30m` | |

La cifra de coste siempre se muestra. Para cambiar una sola respuesta más tarde, simplemente vuelve a ejecutar la configuración.

## <a name="cost-warning"></a>Aviso de coste

El coste se vuelve amarillo `△` en el primer importe y rojo `▲` en el segundo, en USD. Elige `$10 / $25`, **Sin aviso**, o escribe los tuyos en **Other**: `5/20`, `$5 - $20` o un solo importe como `8` (solo amarillo).

## <a name="limit-notice"></a>Aviso de límite

*Sí* muestra un breve aviso cuando un límite de 5h, de 7d o el semanal de Fable supera el 75 %, una vez por límite y periodo de reinicio. Solo se pregunta si se muestran los límites de uso.

## <a name="fable-weekly-limit"></a>Límite semanal de Fable

*Sí* muestra tu límite semanal de Fable detrás del nombre del modelo, p. ej. `Fable 5.2 · 7d limit 42%`, solo mientras Fable es el modelo. Claude Code no pasa este límite a los plugins, así que Tokenomics se lo pregunta a Anthropic: la misma petición que hace `/usage`, como mucho aproximadamente cada 5 minutos, solo con una suscripción de Claude y no en modo compacto, con tu inicio de sesión añadido por Claude Code (Tokenomics nunca ve el token). Consulta [[Privacidad y seguridad|Privacy-and-security-es]]. Solo se pregunta si se muestran los límites y el modelo; cualquier respuesta que no sea un *Sí* explícito lo deja desactivado.

## <a name="second-currency"></a>Segunda moneda

Los dólares siempre se quedan. Opcionalmente añade EUR, GBP, CHF o cualquier código de moneda que escribas.

## <a name="rate"></a>Tipo de cambio

Dos opciones:

- **Tipo diario del BCE (Internet)**: opcional. Una vez al día Tokenomics descarga los tipos de referencia públicos del Banco Central Europeo (unas 30 monedas). La barra muestra la fecha: `$4.37 (≈ 4.16 EUR · ECB 2026-11-26)`. Consulta [[Privacidad y seguridad|Privacy-and-security-es]].
- **Tipo fijo**: escribe en **Other** cuánto vale 1 USD en tu moneda, p. ej. `0.92`. Nada de Internet. La barra muestra el tipo: `$4.37 (≈ 4.02 EUR @ 0.92)`.

Si el BCE no tiene tipo para tu moneda, o estás sin conexión, el valor convertido se omite (se conserva el último tipo conocido del día).

## <a name="quick-switch"></a>Cambio rápido

`/tokenomics` alterna entre una barra **compacta** (coste, límites y contexto, sin horas de reinicio) y **tu propia selección** de la configuración.

## <a name="saved-for-every-session"></a>Guardado para cada sesión

Tus elecciones se guardan en el almacén local de plugins de Claude Code y se aplican a cada sesión. `/tokenomics-reset` vuelve a los valores predeterminados (todo visible, solo USD, sin aviso de coste, aviso de límite activado, sin límite semanal de Fable) y mantiene tu idioma.
