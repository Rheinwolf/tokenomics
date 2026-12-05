<!-- translation: Troubleshooting f5b613b9e0c4df0d -->
# <a name="troubleshooting"></a>Solución de problemas

<!-- languages -->
[English](Troubleshooting) · [简体中文](Troubleshooting-zh-Hans) · [हिन्दी](Troubleshooting-hi) · **Español** · [العربية](Troubleshooting-ar) · [Français](Troubleshooting-fr) · [বাংলা](Troubleshooting-bn) · [Português](Troubleshooting-pt) · [Русский](Troubleshooting-ru) · [Bahasa Indonesia](Troubleshooting-id) · [اردو](Troubleshooting-ur) · [Deutsch](Troubleshooting-de) · [日本語](Troubleshooting-ja) · [Italiano](Troubleshooting-it) · [Polski](Troubleshooting-pl) · [Nederlands](Troubleshooting-nl)
<!-- /languages -->

> [!NOTE]
> Esta página se tradujo del inglés con ayuda de IA. La [versión en inglés](Troubleshooting) es la que vale; si la traducción difiere, se aplica el texto en inglés. Las mejoras son muy bienvenidas: [cómo ayudar](Translations-es#documentation-and-wiki).

## <a name="the-bar-does-not-show"></a>La barra no aparece

- Comprueba que `tokenomics-bar` está instalado y activado en la gestión de plugins de Claude Code.
- Busca en el chat una **línea gris** que empiece por `tokenomics-bar`, por ejemplo `reload failed: …` o `hooks module did not load: …`. Indica el problema. Pégala en un [informe de error](https://github.com/Rheinwolf/tokenomics/issues/new/choose).
- La barra se oculta mientras Claude Code todavía no informa de ninguna cifra. Envía un mensaje y aparecerá.
- Si la franja de encima del campo de entrada está plegada, vuelve a desplegarla.

## <a name="the-bar-disappeared-after-a-claude-code-update"></a>La barra desapareció tras una actualización de Claude Code

Tokenomics se basa en la interfaz de mods de Claude Code, que Claude Code marca como acceso anticipado (Early Access): puede cambiar entre versiones de Claude Code sin previo aviso. Si la barra desaparece justo después de una actualización:

- Busca la **línea gris** descrita arriba y pégala en un [informe de error](https://github.com/Rheinwolf/tokenomics/issues/new/choose), junto con tu versión de Claude Code.
- Actualiza Tokenomics (ver [[Instalación|Installation-es]]); puede que ya haya una corrección.

## <a name="a-command-is-missing-from-the--list"></a>Falta un comando en la lista `/`

Claude Code lee la lista de comandos al iniciar una sesión. Inicia una sesión nueva. Mientras tanto, las mismas funciones funcionan con un espacio: `/tokenomics setup`, `/tokenomics explain`, `/tokenomics reset`.

## <a name="no-5h--7d-limits"></a>No hay límites de 5h / 7d

Los límites solo existen con suscripción, y solo después de la primera respuesta de una sesión. Con facturación por API se omiten a propósito.

## <a name="no-project-or-branch"></a>No hay proyecto ni rama

La carpeta no es un repositorio git, git no está instalado o respondiste *No* a proyecto + git en `/tokenomics-setup`.

## <a name="git-is-missing-slow-or-the-folder-is-unusual"></a>Git falta, va lento o la carpeta es inusual

Tokenomics nunca espera a git y nunca muestra un error por su culpa:

- **Git no instalado** o la carpeta no es un repositorio: el proyecto, la rama y las líneas cambiadas simplemente se omiten. El resto de la barra funciona como siempre.
- **Git va lento** (repositorios muy grandes): cada comando git se detiene a los 5 segundos. La rama y las líneas cambiadas se omiten hasta la siguiente actualización, que lo vuelve a intentar.
- **Salida inusual** (líneas cortadas, nombres de archivo raros): las líneas que Tokenomics no puede leer se saltan, nunca se adivinan. Los nombres de archivo con diéresis u otras letras no inglesas se muestran tal cual.

## <a name="offline-or-the-ecb-is-unreachable"></a>Sin conexión o el BCE no responde

Con el tipo diario del BCE activado, Tokenomics pregunta al BCE como mucho una vez al día. Si esa descarga falla, el valor convertido mantiene el último tipo que tenga; si no hay ninguno, solo se muestran dólares. Nada bloquea la barra. El siguiente intento es al día siguiente, o en el acto cuando vuelvas a ejecutar `/tokenomics-setup`.

El BCE publica unas 30 monedas. Para una que no publica, la configuración lo dice al final; elige un tipo fijo en su lugar.

## <a name="odd-numbers-from-claude-code"></a>Cifras raras de Claude Code

Las cifras negativas, ausentes o no válidas se ocultan, nunca se muestran como `NaN` o `-1%`. Los límites por encima del 100 % siguen en rojo con `▲`.

## <a name="the-cost-looks-different-from-my-invoice"></a>El coste no coincide con mi factura

La cifra es una estimación del lado del cliente a precios de lista. Consulta [[La cifra de coste|The-cost-figure-es]].

## <a name="other-chats-still-show-an-old-version"></a>Otros chats siguen mostrando una versión antigua

Claude Code no actualiza los plugins de los marketplaces que has añadido, a menos que la actualización automática esté activada para ellos. Ejecuta el script de actualización, una línea en PowerShell o en un terminal, de [Instalación → Actualizar](Installation-es#updating), y luego reinicia la aplicación de Claude o inicia una sesión nueva. La barra empieza con su versión, así que puedes ver cuál está funcionando.

## <a name="my-setup-was-reset-after-an-update"></a>Mi configuración se restableció tras una actualización

La versión 0.11.0 cambió el nombre de instalación a `tokenomics-bar`, así que las elecciones guardadas empezaron de cero una vez. Vuelve a ejecutar `/tokenomics-setup`.
