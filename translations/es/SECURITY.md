<!-- translation: SECURITY.md 6b5bfc62915a7507 -->
# <a name="security-policy"></a>Política de seguridad

<!-- languages -->
[English](../../SECURITY.md) · [简体中文](../zh-Hans/SECURITY.md) · [हिन्दी](../hi/SECURITY.md) · **Español** · [العربية](../ar/SECURITY.md) · [Français](../fr/SECURITY.md) · [বাংলা](../bn/SECURITY.md) · [Português](../pt/SECURITY.md) · [Русский](../ru/SECURITY.md) · [Bahasa Indonesia](../id/SECURITY.md) · [اردو](../ur/SECURITY.md) · [Deutsch](../de/SECURITY.md) · [日本語](../ja/SECURITY.md) · [Italiano](../it/SECURITY.md) · [Polski](../pl/SECURITY.md) · [Nederlands](../nl/SECURITY.md)
<!-- /languages -->

> [!NOTE]
> Esta página se tradujo del inglés con ayuda de IA. La [versión en inglés](../../SECURITY.md) es la que vale; si la traducción difiere, se aplica el texto en inglés. Las mejoras son muy bienvenidas: [cómo ayudar](CONTRIBUTING.md#the-documentation).

## <a name="supported-versions"></a>Versiones compatibles

Solo la última versión recibe correcciones de seguridad. Actualiza antes de informar (ver *Actualizar* en el README).

| Versión | Compatible |
|---|---|
| la última versión | ✅ |
| anteriores | ❌ |

## <a name="reporting-a-vulnerability"></a>Informar de una vulnerabilidad

**Por favor, no abras una issue pública para problemas de seguridad.**

Infórmalo de forma privada a través de GitHub:

1. Abre la [pestaña Security](https://github.com/Rheinwolf/tokenomics/security) de este repositorio.
2. Haz clic en **Report a vulnerability**.
3. Describe qué encontraste, cómo reproducirlo y qué versión usabas.

Solo tú y el mantenedor podéis ver el informe. Tokenomics es un proyecto de afición mantenido por una sola persona, así que las respuestas son en la medida de lo posible: normalmente en una semana. Cuando se publique una corrección, se te mencionará en las notas de la versión, salvo que prefieras que no.

## <a name="what-counts-as-a-security-issue"></a>Qué cuenta como problema de seguridad

Por ejemplo:

- que Tokenomics envíe cualquier dato sobre ti a cualquier sitio (está diseñado para no enviar nada)
- que Tokenomics haga cualquier petición de red aparte de la descarga diaria opcional del BCE y la petición opcional del límite semanal de Fable, o que haga una sin que la hayas elegido
- que Tokenomics ejecute algo distinto de los tres comandos git de solo lectura documentados
- que Tokenomics lea datos más allá de lo que lista el README, o que los guarde
- una forma de hacer que Tokenomics ejecute código o comandos proporcionados por otra persona

Los fallos de visualización, las cifras erróneas o los errores de traducción son errores normales: abre una issue normal para ellos.

## <a name="security-design"></a>Diseño de seguridad

Qué hace y qué no hace Tokenomics, para que puedas comprobarlo tú mismo en `hooks/`:

- **Sin acceso a la red por defecto.** Sin telemetría. Hay dos peticiones, ambas opcionales: los tipos de referencia diarios públicos del BCE (`ecb.europa.eu`), como mucho una vez al día (una descarga fallida también cuenta), sin ningún dato sobre ti; y el límite semanal de Fable desde el endpoint de uso de Anthropic (`api.anthropic.com/api/oauth/usage`), como mucho aproximadamente cada 5 minutos, solo mientras Fable es el modelo con una suscripción de Claude. Para esta, Claude Code añade tu inicio de sesión por sí mismo; Tokenomics solo tiene un identificador opaco, nunca el token, y no envía nada sobre tu trabajo.
- **Un programa, solo lectura.** Solo ejecuta `git`, con tres comandos fijos de solo lectura (`rev-parse`, `status`, `diff --numstat`), localmente en la carpeta del proyecto, con un tiempo límite de 5 segundos. Desactivan el monitor del sistema de archivos de git, los programas de diff externos y los convertidores de texto, para que la propia configuración git de un repositorio no pueda hacer que inicien otro programa. Con *No* a proyecto + git en `/tokenomics-setup` y el panel de cambios cerrado, no ejecuta ninguno.
- **Lectura mínima.** Las cifras de la sesión desde la interfaz de plugins de Claude Code; tus mensajes recientes del chat solo durante `/tokenomics-setup`, para adivinar tu idioma, nunca guardados ni enviados; si lo activaste, la fila de Fable de la respuesta de uso de Anthropic.
- **Almacenamiento mínimo.** Solo tus elecciones de configuración, los costes de las sesiones de hoy (dos números por sesión, guardados hasta el día siguiente) y qué periodos de límite ya se avisaron, y, si lo activaste, el último tipo del BCE, la última lectura semanal de Fable y la hora de la última petición de Fable (borrada al desactivarlo), en el almacén local de plugins de Claude Code.
- **Sin dependencias.** Ningún paquete de npm ni de ningún otro sitio; todo el código está en este repositorio.

Consulta la sección **Privacidad** del [README](README.md) para ver la lista completa.
