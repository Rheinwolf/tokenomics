<!-- translation: Privacy-and-security 917fc3208a2d0121 -->
# <a name="privacy-and-security"></a>Privacidad y seguridad

<!-- languages -->
[English](Privacy-and-security) · [简体中文](Privacy-and-security-zh-Hans) · [हिन्दी](Privacy-and-security-hi) · **Español** · [العربية](Privacy-and-security-ar) · [Français](Privacy-and-security-fr) · [বাংলা](Privacy-and-security-bn) · [Português](Privacy-and-security-pt) · [Русский](Privacy-and-security-ru) · [Bahasa Indonesia](Privacy-and-security-id) · [اردو](Privacy-and-security-ur) · [Deutsch](Privacy-and-security-de) · [日本語](Privacy-and-security-ja) · [Italiano](Privacy-and-security-it) · [Polski](Privacy-and-security-pl) · [Nederlands](Privacy-and-security-nl)
<!-- /languages -->

> [!NOTE]
> Esta página se tradujo del inglés con ayuda de IA. La [versión en inglés](Privacy-and-security) es la que vale; si la traducción difiere, se aplica el texto en inglés. Las mejoras son muy bienvenidas: [cómo ayudar](Translations-es#documentation-and-wiki).

**Tokenomics no envía nada sobre ti a ningún sitio.** Sin telemetría. Por defecto, ninguna petición de red.

## <a name="the-two-network-requests-both-opt-in"></a>Las dos peticiones de red (ambas opcionales)

### <a name="daily-ecb-rate"></a>Tipo diario del BCE

Solo si eliges *Tipo diario del BCE* en `/tokenomics-setup`: como mucho una vez al día Tokenomics descarga los tipos de referencia públicos del Banco Central Europeo desde `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Sin cuenta, sin clave, sin datos sobre ti en la petición (el servidor del BCE ve tu dirección IP, como cualquier sitio web). El resultado se guarda para ese día. Una descarga que falla (sin Internet o una moneda que el BCE no publica) también cuenta como la petición de ese día. Con un tipo fijo o solo USD no se hace ninguna petición.

### <a name="fable-weekly-limit"></a>Límite semanal de Fable

Solo si respondes *Sí* al límite semanal de Fable en `/tokenomics-setup`. Claude Code no pasa este límite a los plugins, así que Tokenomics se lo pregunta a Anthropic con la misma petición de solo lectura que hace Claude Code para `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`.

- Claude Code añade tu inicio de sesión a la petición por sí mismo. Tokenomics solo tiene un identificador opaco y nunca ve tu token.
- La petición no lleva nada sobre tu trabajo. De la respuesta solo se conserva la fila de Fable (porcentaje y hora de reinicio).
- Solo mientras Fable es el modelo y el modelo se muestra (límites y modelo activados, no en modo compacto), solo con una suscripción de Claude (donde Claude Code informa de los límites de 5h/7d) con inicio de sesión bearer.
- Solo después de un turno terminado, al iniciar la sesión o cuando terminas `/tokenomics-setup` con *Sí* (si el temporizador lo permite), nunca mientras estás inactivo. Todas las sesiones comparten un temporizador de 5 minutos, así que hay como mucho una petición cada 5 minutos aproximadamente. Una petición fallida no se repite antes.
- Desactivarlo en una sesión lo detiene en todas; una respuesta que llega después se descarta.
- Con `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` definido, Claude Code rechaza la petición.

## <a name="what-it-reads"></a>Qué lee

- Las cifras de la sesión desde la interfaz de plugins de Claude Code: coste, límites, contexto, hora de inicio, modelo, carpeta del proyecto
- Tus mensajes recientes del chat, **solo durante `/tokenomics-setup`**, para adivinar tu idioma; se cuentan localmente, nunca se guardan ni se envían
- Si activaste el límite semanal de Fable: la respuesta de uso de Anthropic, de la que solo se conserva la fila de Fable

## <a name="the-only-program-it-runs"></a>El único programa que ejecuta

`git`, con tres comandos fijos de solo lectura en la carpeta de tu proyecto (tiempo límite de 5 segundos):

| Comando | Para |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | el nombre de la rama |
| `git status --porcelain --untracked-files=all` | la `✗` de los cambios sin commit, los archivos nuevos para el panel de cambios |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | `+/− lines` |

Cada uno empieza con `git -c core.quotePath=false -c core.fsmonitor=false`: los nombres de archivo con letras no inglesas se muestran tal cual, y git no inicia ningún programa auxiliar que la propia configuración git de un repositorio pudiera indicar.

No cambian nada y no contactan con ningún servidor. Responde *No* a proyecto + git en `/tokenomics-setup` y mantén cerrado el panel de cambios, y no se ejecuta ninguno.

## <a name="what-it-stores"></a>Qué guarda

En el almacén local de plugins de Claude Code, solo en tu ordenador:

- tus elecciones de configuración
- los costes de las sesiones de hoy para el total diario: dos números por sesión (lo que ha sumado hoy y su total hasta ahora), con su hora de inicio como clave, guardados hasta el día siguiente
- qué periodos de límite ya se avisaron, para que el aviso de límite solo aparezca una vez
- si lo activaste, el tipo del BCE del día para tu moneda
- si lo activaste, la última lectura semanal de Fable (porcentaje y hora de reinicio) y la hora de la última petición de Fable (el temporizador compartido de 5 minutos), que se borran al desactivarlo

## <a name="reporting-a-security-problem"></a>Informar de un problema de seguridad

De forma privada, mediante la [pestaña Security](https://github.com/Rheinwolf/tokenomics/security) del repositorio → **Report a vulnerability**. Detalles en [SECURITY.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/es/SECURITY.md).
