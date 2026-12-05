<!-- translation: README.md 909b069a95daf5dc -->
<img src="../../.claude-plugin/icon.png" width="96" alt="Icono de Tokenomics">

# Tokenomics

<!-- languages -->
[English](../../README.md) · [简体中文](../zh-Hans/README.md) · [हिन्दी](../hi/README.md) · **Español** · [العربية](../ar/README.md) · [Français](../fr/README.md) · [বাংলা](../bn/README.md) · [Português](../pt/README.md) · [Русский](../ru/README.md) · [Bahasa Indonesia](../id/README.md) · [اردو](../ur/README.md) · [Deutsch](../de/README.md) · [日本語](../ja/README.md) · [Italiano](../it/README.md) · [Polski](../pl/README.md) · [Nederlands](../nl/README.md)
<!-- /languages -->

> [!NOTE]
> Esta página se tradujo del inglés con ayuda de IA. La [versión en inglés](../../README.md) es la que vale; si la traducción difiere, se aplica el texto en inglés. Las mejoras son muy bienvenidas: [cómo ayudar](CONTRIBUTING.md#the-documentation).

**Versión 0.29.0** · Licencia MIT · [Wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-es) · [Registro de cambios](../../CHANGELOG.md) · [Seguridad](SECURITY.md) · [Contribuir](CONTRIBUTING.md) · [Accesibilidad](ACCESSIBILITY.md)

*Token + economics (tokens + economía):* una barra tranquila y legible encima del campo de entrada de Claude Code (aplicación de escritorio y terminal) que muestra cuánto cuesta la sesión actual y cuánto de tus límites consume:

```
Tokenomics 0.29.0  ·  1h30m  ·  API value this session: $4.37 · covered by subscription  ·  5h limit 41% · resets in 1h59m  ·  7d limit 17% · resets in 3d11h  ·  context 38%  ·  Opus 5.5  ·  LottoLabor · main ✗
```

> **Acceso anticipado:** Tokenomics se basa en la interfaz de mods de Claude Code, que el propio Claude Code marca como acceso anticipado (Early Access): puede cambiar entre versiones de Claude Code sin previo aviso. Si la barra desaparece después de una actualización de Claude Code, consulta [Solución de problemas](https://github.com/Rheinwolf/tokenomics/wiki/Troubleshooting-es#the-bar-disappeared-after-a-claude-code-update) y, por favor, [infórmalo](https://github.com/Rheinwolf/tokenomics/issues/new/choose).

<!-- Screenshot: docs/screenshot.png -->

## <a name="what-it-shows"></a>Qué muestra

| Segmento | Ejemplo | Fuente |
|---|---|---|
| Coste / valor API | `API cost this session: $4.37` | `$.session.usage().cost` |
| Límite de 5 horas + reinicio | `5h limit 41% · resets in 1h59m` | `rateLimits` (solo suscripción) |
| Límite de 7 días + reinicio | `7d limit 17% · resets in 3d11h` | `rateLimits` (solo suscripción) |
| Ocupación del contexto | `context 38%` | `context.percent` |
| Modelo | `Opus 5.5` | `$.session.model()` |
| Límite semanal de Fable | `Fable 5.2 · 7d limit 42% · resets in 3d11h` | detrás del nombre del modelo, solo mientras Fable es el modelo; opcional, de la respuesta de uso de Anthropic (ver [Privacidad](#privacy)) |
| Proyecto · rama · sin commit | `LottoLabor · main ✗` | raíz del proyecto + git |
| Líneas | `+120 / −30 lines` | git diff sin commit frente a `HEAD`; por archivo en el [panel de cambios](#changes-pane) |
| Coste por línea | `$0.02 / line` | coste de la sesión ÷ líneas cambiadas |
| Hoy | `today $12.40` | lo que han sumado hoy todas las sesiones de este ordenador; se muestra cuando difiere del coste de esta sesión |
| Duración | `1h30m` | hora de inicio de la sesión |

Cualquier valor que la aplicación no proporcione simplemente se omite. No se adivina nada.

### <a name="traffic-light"></a>Semáforo
El color nunca es la única señal: siempre se añade también un símbolo:

Los límites (5h / 7d y el límite semanal de Fable detrás del nombre del modelo) y el contexto usan el mismo semáforo:

- hasta 50 %: verde
- hasta 75 %: amarillo + `△`
- más de 75 %: rojo + `▲`

Con un **aviso de coste** configurado en `/tokenomics-setup`, el coste usa las mismas señales: amarillo `△` en el primer importe, rojo `▲` en el segundo. Un **aviso de límite** aparece una vez cuando un límite supera el 75 %.

## <a name="the-cost-figure"></a>La cifra de coste

Claude Code siempre calcula el coste de una sesión a precios de lista de la API, incluso con suscripción. Tokenomics detecta por sí mismo el tipo de facturación:

- **Suscripción** (se detecta porque hay datos de límites de 5h/7d):
  `API value this session: $4.37 · covered by subscription`
  Es lo que la sesión *costaría* a precios de la API. No se factura, el precio de tu plan **no** se resta y solo cubre esta sesión. Así que no es un "ahorro".
- **Facturación por API:** `API cost this session: $4.37`
  Una estimación del lado del cliente. Lo que cuenta es tu factura.
- Un `*` al final significa que un modelo sin precio conocido se contó con las tarifas de otro modelo.

Escribe `/tokenomics-explain` para ver esta explicación dentro de la aplicación.

## <a name="install"></a>Instalación

### <a name="which-way-is-right-for-you"></a>¿Qué forma es la adecuada para ti?

| Usas Claude Code … | Instálalo así |
|---|---|
| solo en la **aplicación de escritorio de Claude** (pestaña Code) | [A: aplicación de escritorio](#a-desktop-app) |
| en un **terminal** (el comando `claude`) | [B: terminal](#b-terminal), elige el ámbito **user** |
| en **ambos** | B con el ámbito **user** cubre los dos, o A en la aplicación |
| para un **proyecto de equipo**, para que lo tenga todo el repositorio | [B](#b-terminal) con el ámbito **project** |
| para **trabajar en el propio Tokenomics** | [C: desarrollo](#c-development) |

### <a name="a-desktop-app"></a>A: Aplicación de escritorio

La aplicación de escritorio no tiene el comando `/plugin` y no necesita terminal:

1. Haz clic en **+** junto al campo de entrada.
2. Elige **Plugins** → **Add marketplace** e introduce `Rheinwolf/tokenomics`.
3. Haz clic en **Install** (o **Add plugin**) junto a `tokenomics-bar`.
4. Escribe `/tokenomics-setup` para elegir qué muestra la barra.

### B: Terminal

Esto requiere la herramienta de línea de comandos de Claude Code, es decir, el comando `claude`. Si tu terminal dice *"claude" is not recognized* (o *command not found*), no está instalada: usa [A](#a-desktop-app) o instálala primero siguiendo la [guía de instalación de Anthropic](https://code.claude.com/docs/en/setup).

Dentro de una sesión de Claude Code en el terminal:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

o directamente desde la shell (PowerShell, bash, zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

Responde `y` para añadir el marketplace y luego elige un ámbito:

| Ámbito | Dónde está activa la barra | Ideal para |
|---|---|---|
| **User** (recomendado) | cada sesión y cada proyecto de este ordenador, en el terminal y en la pestaña Code de la aplicación de escritorio | ti mismo |
| **Project** | solo en este proyecto, para todos los que usan el repositorio (guardado en la configuración del proyecto) | equipos |
| **Local** | solo en este proyecto, solo para ti | probarlo en un proyecto |

### <a name="c-development"></a>C: Desarrollo

Para ejecutar Tokenomics desde una carpeta mientras lo modificas, consulta [CONTRIBUTING.md](CONTRIBUTING.md):

```
claude --plugin-dir /path/to/tokenomics
```

### <a name="updating"></a>Actualizar

Claude Code no actualiza los plugins de los marketplaces que has añadido tú mismo, a menos que la actualización automática esté activada para ese marketplace, así que una instalación puede quedarse en una versión antigua. El script de actualización lleva todas las instalaciones de Tokenomics del ordenador a la versión más reciente: la instalación de usuario y las instalaciones de proyecto o locales en sus propias carpetas. Solo ejecuta los propios comandos de plugins de Claude Code (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) y dice claramente cuándo algo no se pudo actualizar, por ejemplo sin conexión. En Windows también encuentra la copia de Claude Code que viene con la aplicación de escritorio; en macOS y Linux necesita el comando `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS y Linux (necesita el comando `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

¿Prefieres leerlo antes? Descarga [`update.ps1`](../../update.ps1) o [`update.sh`](../../update.sh), revísalo y ejecútalo con su ruta completa, p. ej. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` o `sh ~/Downloads/update.sh`. Después reinicia la aplicación de Claude o inicia una sesión nueva; la barra empieza con su versión.

Una instalación anterior a 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) no se puede actualizar en su sitio; el script la reconoce y muestra los tres comandos que la sustituyen.

Para recibir futuras versiones sin el script, activa la actualización automática del marketplace `rheinwolf` en el gestor de plugins de Claude Code (*Turn on auto-update*, en `/plugin` → Marketplaces en una sesión de terminal), si tu Claude Code lo ofrece.

Sin el script: en la aplicación de escritorio mediante **+** → **Plugins**; en un terminal con

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

### <a name="after-installing"></a>Después de instalar

- Tus elecciones de configuración (idioma, qué elementos se muestran, moneda) se guardan una vez y se aplican en cada sesión y proyecto.
- Puedes desactivar Tokenomics en cualquier momento en la gestión de plugins de Claude Code, también para proyectos concretos.
- Para actualizar, consulta [Actualizar](#updating). La barra siempre empieza con su versión, `Tokenomics x.y.z`.

Cada versión también se publica en GitHub Packages como el paquete npm `@rheinwolf/tokenomics-bar` (ver *Packages* en la página del repositorio), como archivo de esa versión. Claude Code no instala plugins desde ahí, así que usa una de las formas de arriba.

## <a name="setup"></a>Configuración

Después de instalar, escribe:

```
/tokenomics-setup
```

Se abre una breve configuración guiada en el propio diálogo de preguntas de Claude, que pregunta paso a paso:

0. **Idioma**: siempre se ofrece English, además del idioma detectado en tus mensajes recientes. También puedes escribir cualquier idioma, en inglés o en tu propio idioma ("Spanish" o "Español"). Los textos de configuración están disponibles en English, Deutsch, Français, Español, Italiano, Polski, Nederlands y Português; los demás idiomas usan el inglés.
1. **Una pregunta por elemento, cada una con una breve explicación**, que se responde con *Sí* o *No*:
   - límites de uso (5h / 7d)
   - horas de reinicio (`resets in 1h59m`)
   - ocupación del contexto
   - modelo
   - proyecto + rama git
   - líneas cambiadas (`+120 / −30 lines`), solo si proyecto + git es *Sí*
   - coste por línea cambiada (`$0.02 / line`), solo si líneas cambiadas es *Sí*
   - total del día (`today $12.40`), todas las sesiones de hoy en este ordenador
   - duración de la sesión

   La cifra de coste siempre se muestra.
2. **Aviso de coste**: el coste se vuelve amarillo `△` y rojo `▲` en dos importes en USD. Sugerencia `$10 / $25`, *Sin aviso*, o escribe los tuyos (p. ej. `5/20`).
3. **Aviso de límite**: un breve aviso cuando un límite de 5h, de 7d o el semanal de Fable supera el 75 %, una vez por límite y periodo de reinicio. Solo se pregunta si se muestran los límites.
4. **Límite semanal de Fable** (opcional): muestra `7d limit 42%` detrás del nombre del modelo mientras usas Fable. Necesita una pequeña petición a Anthropic, ver [Privacidad](#privacy). Solo se pregunta si se muestran los límites y el modelo; solo un *Sí* explícito lo activa.
5. **Segunda moneda** (opcional): p. ej. EUR, GBP, CHF o cualquier código que escribas
6. **Tipo de cambio** para esa moneda: o bien un **tipo fijo** que escribes (p. ej. `0.92`), o bien, de forma opcional, el **tipo de referencia diario del Banco Central Europeo** (una petición al día a ecb.europa.eu, ver [Privacidad](#privacy)). Junto al valor convertido se muestra el tipo o `ECB <date>`.

Tus elecciones se guardan y se aplican a cada sesión. Hasta que ejecutes la configuración, todo es visible y solo se muestra USD.

### <a name="commands"></a>Comandos

| Comando | Qué hace |
|---|---|
| `/tokenomics-setup` | configuración guiada (también `/tokenomics setup`) |
| `/tokenomics` | cambio rápido: compacta (coste, límites, contexto) ↔ tu propia selección |
| `/tokenomics compact` · `full` | ir a la compacta o volver a tu selección |
| `/tokenomics-explain` | explica la cifra de coste |
| `/tokenomics-changes` | abre o cierra el [panel de cambios](#changes-pane) |
| `/tokenomics-reset` | vuelve a los valores predeterminados (mantiene tu idioma de configuración) |

### <a name="changes-pane"></a>Panel de cambios

`/tokenomics-changes` abre un panel junto al chat que lista cada archivo cambiado desde el último commit, con las líneas añadidas y eliminadas por archivo, los archivos nuevos marcados como `new` y el total arriba. Se actualiza tras cada turno y recuerda si estaba abierto. Ejecuta el comando de nuevo para cerrarlo.

## <a name="privacy"></a>Privacidad

**Tokenomics no envía nada sobre ti a ningún sitio** y no tiene telemetría. De forma predeterminada **no hace ninguna petición de red**; todo se queda en tu ordenador.

Hay dos excepciones, ambas **opcionales**. La primera: si eliges *Tipo diario del BCE* en `/tokenomics-setup`, Tokenomics descarga como mucho una vez al día los tipos de referencia públicos del Banco Central Europeo desde `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`. Es una simple descarga de un archivo público: sin cuenta, sin clave, sin datos sobre ti en la petición (el servidor del BCE ve tu dirección IP, como cualquier sitio web). El resultado se guarda para ese día en el almacén local de plugins de Claude Code. Una descarga que falla (sin Internet o una moneda que el BCE no publica) también cuenta como la petición de ese día; el siguiente intento es al día siguiente o cuando vuelvas a ejecutar `/tokenomics-setup`. Con un tipo fijo o solo USD nunca se hace ninguna petición. Si falta un valor o una llamada falla, ese segmento se oculta y la aplicación nunca se ve afectada.

**Segunda excepción, también opcional:** si eliges *Sí* para el **límite semanal de Fable** en `/tokenomics-setup`, Tokenomics se lo pregunta a Anthropic, porque Claude Code no pasa este límite a los plugins. Es la misma petición de solo lectura que hace Claude Code para `/usage`: `GET https://api.anthropic.com/api/oauth/usage?skip_spend=1`. Claude Code añade tu inicio de sesión a la petición por sí mismo; Tokenomics solo tiene un identificador opaco (`$.session.authorize()`) y nunca ve tu token. La petición no lleva nada sobre tu trabajo y de la respuesta solo se conserva la fila de Fable. Solo se hace una petición mientras Fable es el modelo y el modelo se muestra (límites y modelo activados, no en modo compacto), solo con una suscripción de Claude (donde Claude Code informa de los límites de 5h/7d) con inicio de sesión bearer, y solo después de un turno terminado, al iniciar la sesión o cuando terminas `/tokenomics-setup` con *Sí* (si el temporizador lo permite), nunca mientras estás inactivo. Todas las sesiones comparten un temporizador de 5 minutos, así que hay como mucho una petición cada 5 minutos aproximadamente; una petición fallida no se repite antes. Desactivarlo en una sesión lo detiene en todas, y una respuesta que llega después de desactivarlo se descarta. Con `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` definido, Claude Code rechaza la petición.

### <a name="what-it-reads"></a>Qué lee

| Datos | Por qué | Cómo |
|---|---|---|
| Coste de la sesión, límites de 5h/7d, ocupación del contexto, hora de inicio | las cifras de la barra | `$.session.usage()`, local en Claude Code |
| Nombre del modelo | el segmento del modelo | `$.session.model()` |
| Límite semanal de Fable (opcional) | `7d limit 42%` detrás del nombre del modelo | la respuesta de uso de Anthropic (`limits`, la fila `weekly_scoped` de Fable), ver arriba |
| Carpeta del proyecto | su nombre para el segmento del proyecto | `$.session.root()` |
| Rama git y cambios sin commit | el segmento `project · branch ✗` y `+/− lines` | tres comandos git de solo lectura ejecutados localmente en la carpeta del proyecto, listados abajo |
| Tus últimos mensajes del chat (solo texto) | **solo durante `/tokenomics-setup`**, para adivinar tu idioma para la opción preseleccionada; se cuentan localmente, nunca se guardan ni se envían | `$.session.messages()` |

### <a name="programs-it-runs"></a>Programas que ejecuta

Tokenomics inicia exactamente un programa: **`git`**, y solo estos tres comandos de solo lectura, escritos como texto fijo en `hooks/register.ts` (función `refreshRepo`):

| Comando | Por qué |
|---|---|
| `git rev-parse --abbrev-ref HEAD` | el nombre de la rama actual (p. ej. `main`) |
| `git status --porcelain --untracked-files=all` | si hay cambios sin commit (la `✗`) y los archivos nuevos para el panel de cambios |
| `git diff --numstat --no-ext-diff --no-textconv HEAD` | cuántas líneas se añadieron y eliminaron, por archivo (`+120 / −30 lines` y el panel de cambios) |

Cada uno empieza con `git -c core.quotePath=false -c core.fsmonitor=false`. El primer ajuste hace que git muestre tal cual los nombres de archivo con diéresis y otras letras no inglesas. El segundo, junto con `--no-ext-diff` y `--no-textconv`, impide que git inicie programas auxiliares que la propia configuración git de un repositorio podría indicar.

- Se ejecutan en la carpeta del proyecto de la sesión actual, al iniciar la sesión y después de cada turno, con un tiempo límite de 5 segundos.
- Solo leen. No cambian nada, no contactan con ningún servidor (nada de `fetch`, `pull` ni `push`) y su salida solo se usa para dibujar la barra.
- Si git no está instalado o la carpeta no es un repositorio git, el segmento del proyecto simplemente muestra el nombre de la carpeta.
- Para evitarlos por completo, responde *No* a **proyecto + git** en `/tokenomics-setup` y mantén cerrado el panel de cambios.

### <a name="what-it-stores"></a>Qué guarda

Solo tus elecciones de configuración (idioma, qué elementos se muestran, interruptor compacto, aviso de coste, aviso de límite, moneda y tipo, si el panel de cambios está abierto, límite semanal de Fable activado o no), los costes de las sesiones de hoy para el total diario (dos números por sesión: lo que ha sumado hoy y su total hasta ahora; se guardan hasta el día siguiente), qué periodos de límite ya se avisaron y, si lo activaste, el tipo del BCE del día para tu moneda y la última lectura semanal de Fable (porcentaje y hora de reinicio); una vez activado, también la hora de la última petición de Fable con un identificador aleatorio de reserva (el temporizador compartido de 5 minutos), que se borra al desactivarlo. Todo en el almacén local de plugins de Claude Code (`$.store`).

### <a name="what-each-hook-does"></a>Qué hace cada hook

| Hook | Qué hace |
|---|---|
| `session.start` | registra los cinco comandos `/tokenomics…`, carga tu configuración guardada, lee la información de git, obtiene el tipo diario del BCE si lo activaste, carga la última lectura semanal de Fable y, si lo activaste y toca, pide una nueva, y vuelve a abrir el panel de cambios si estaba abierto |
| `command.run` | responde solo a los cinco comandos `/tokenomics…`; no toca ningún otro comando |
| `session.measure` | vuelve a dibujar la barra cuando cambian el coste, los límites o el contexto |
| `turn.complete` | actualiza la información de git (y, si lo activaste, el tipo del BCE del día y, como mucho cada 5 minutos mientras Fable es el modelo, el límite semanal de Fable) después de cada turno y vuelve a dibujar la barra |
| `ui.render` (`AbovePrompt`) | dibuja la barra encima del campo de entrada |
| `ui.render` (`Pane`) | dibuja el panel de cambios (`/tokenomics-changes`) |

Tokenomics no usa ningún otro plugin y no llama a nada fuera de la propia interfaz de plugins de Claude Code.

¿Has encontrado un problema de seguridad? Infórmalo de forma privada, ver [SECURITY.md](SECURITY.md).

## <a name="development"></a>Desarrollo

```
node --test "test/*.test.ts"
```

ejecuta todas las comprobaciones de `test/` con el ejecutor de pruebas integrado de Node: el formateador con datos de ejemplo (suscripción, facturación por API, valores ausentes, rutas de Windows), casos límite (salida de git rota, NaN y valores negativos, límites por encima del 100 %, nombres Unicode, datos del BCE incompletos), las traducciones, una comprobación de sintaxis y la comprobación de versión. GitHub Actions ejecuta lo mismo en Ubuntu y Windows en cada push y pull request (ver `.github/workflows/ci.yml`).

## <a name="contributing"></a>Contribuir

Los informes de errores, las ideas y las traducciones son bienvenidos: consulta [CONTRIBUTING.md](CONTRIBUTING.md) y el [Código de conducta](CODE_OF_CONDUCT.md). Este README, los demás documentos y la wiki también están disponibles en otros 15 idiomas (los enlaces de arriba); se tradujeron con ayuda de IA y el inglés sigue siendo la versión principal. Cómo atiende Tokenomics el daltonismo y otras necesidades se describe en [ACCESSIBILITY.md](ACCESSIBILITY.md).

## <a name="license"></a>Licencia

MIT, ver [LICENSE](../../LICENSE).
