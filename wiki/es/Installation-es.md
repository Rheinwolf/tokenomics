<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>Instalación

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · **Español** · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · [Русский](Installation-ru) · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> Esta página se tradujo del inglés con ayuda de IA. La [versión en inglés](Installation) es la que vale; si la traducción difiere, se aplica el texto en inglés. Las mejoras son muy bienvenidas: [cómo ayudar](Translations-es#documentation-and-wiki).

## <a name="which-way-is-right-for-you"></a>¿Qué forma es la adecuada para ti?

| Usas Claude Code … | Instálalo así |
|---|---|
| solo en la **aplicación de escritorio de Claude** (pestaña Code) | [A: aplicación de escritorio](#a-desktop-app) |
| en un **terminal** (el comando `claude`) | [B: terminal](#b-terminal), elige el ámbito **user** |
| en **ambos** | B con el ámbito **user** cubre los dos, o A en la aplicación |
| para un **proyecto de equipo**, para que lo tenga todo el repositorio | [B](#b-terminal) con el ámbito **project** |
| para **trabajar en el propio Tokenomics** | [C: desarrollo](#c-development) |

¿No estás seguro? Abre PowerShell (Windows) o Terminal (macOS/Linux) y escribe `claude --version`. Si muestra una versión, tienes la herramienta de terminal y puedes usar B. Si dice *not recognized* o *command not found*, usa A.

## <a name="a-desktop-app"></a>A: Aplicación de escritorio

La aplicación de escritorio no tiene el comando `/plugin` y no necesita terminal.

1. Haz clic en **+** junto al campo de entrada.
2. Elige **Plugins** → **Add marketplace** e introduce `Rheinwolf/tokenomics`.
3. Haz clic en **Install** (o **Add plugin**) junto a `tokenomics-bar`.
4. Escribe `/tokenomics-setup` para elegir qué muestra la barra.

## B: Terminal

Esto requiere la herramienta de línea de comandos de Claude Code (`claude`). Para instalarla, sigue la [guía de instalación de Anthropic](https://code.claude.com/docs/en/setup).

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

## <a name="c-development"></a>C: Desarrollo

Para ejecutar Tokenomics desde una carpeta mientras lo modificas:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Detalles en [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/es/CONTRIBUTING.md).

## <a name="updating"></a>Actualizar

Claude Code no actualiza los plugins de los marketplaces que has añadido tú mismo, a menos que la actualización automática esté activada para ese marketplace, así que una instalación puede quedarse en una versión antigua. El script de actualización lleva todas las instalaciones de Tokenomics del ordenador a la versión más reciente: la instalación de usuario y las instalaciones de proyecto o locales en sus propias carpetas. Solo ejecuta los propios comandos de plugins de Claude Code (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) y dice claramente cuándo algo no se pudo actualizar, por ejemplo sin conexión. En Windows también encuentra la copia de Claude Code que viene con la aplicación de escritorio; en macOS y Linux necesita el comando `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS y Linux (necesita el comando `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

¿Prefieres leerlo antes? Descarga [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) o [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh), revísalo y ejecútalo con su ruta completa, p. ej. `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` o `sh ~/Downloads/update.sh`. Después reinicia la aplicación de Claude o inicia una sesión nueva; la barra empieza con su versión.

Una instalación anterior a 0.11.0 (plugin `tokenomics`, marketplace `tokenomics`) no se puede actualizar en su sitio; el script la reconoce y muestra los tres comandos que la sustituyen.

Para recibir futuras versiones sin el script, activa la actualización automática del marketplace `rheinwolf` en el gestor de plugins de Claude Code (*Turn on auto-update*, en `/plugin` → Marketplaces en una sesión de terminal), si tu Claude Code lo ofrece.

Sin el script: en la aplicación de escritorio mediante **+** → **Plugins**; en un terminal con

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>Después de instalar

- Ejecuta `/tokenomics-setup` una vez. Tus elecciones se guardan y se aplican en cada sesión y proyecto. Hasta entonces todo es visible y solo se muestra USD.
- Puedes desactivar Tokenomics en cualquier momento en la gestión de plugins de Claude Code, también para proyectos concretos.
- Para actualizar, consulta [Actualizar](#updating). La barra siempre empieza con su versión (`Tokenomics x.y.z`). Todas las versiones: [Releases](https://github.com/Rheinwolf/tokenomics/releases).

## <a name="common-problems"></a>Problemas habituales

| Problema | Causa y solución |
|---|---|
| *"claude" is not recognized* / *command not found* | La herramienta de terminal no está instalada. Usa [A](#a-desktop-app) o instálala con la guía de instalación. |
| `/plugin` no hace nada o dice "not available" en la aplicación de escritorio | La aplicación de escritorio no tiene el comando `/plugin`. Usa el menú **+** ([A](#a-desktop-app)). |
| No apareció la pregunta del ámbito | Probablemente instalaste en la aplicación de escritorio o solo añadiste el marketplace. Comprueba que `tokenomics-bar` aparece como instalado en **+** → **Plugins**. |
| La barra solo aparece en un proyecto | Se instaló con el ámbito **project** o **local**. Vuelve a instalarlo con **user**. |
| Instalado, pero sin barra | Consulta [[Solución de problemas|Troubleshooting-es]]. |

## <a name="uninstalling"></a>Desinstalar

Quita `tokenomics-bar` en la gestión de plugins de Claude Code. No queda nada salvo tus elecciones de configuración guardadas en el almacén local de plugins de Claude Code.
