<!-- translation: ACCESSIBILITY.md 94e2661802b7affc -->
# <a name="accessibility"></a>Accesibilidad

<!-- languages -->
[English](../../ACCESSIBILITY.md) · [简体中文](../zh-Hans/ACCESSIBILITY.md) · [हिन्दी](../hi/ACCESSIBILITY.md) · **Español** · [العربية](../ar/ACCESSIBILITY.md) · [Français](../fr/ACCESSIBILITY.md) · [বাংলা](../bn/ACCESSIBILITY.md) · [Português](../pt/ACCESSIBILITY.md) · [Русский](../ru/ACCESSIBILITY.md) · [Bahasa Indonesia](../id/ACCESSIBILITY.md) · [اردو](../ur/ACCESSIBILITY.md) · [Deutsch](../de/ACCESSIBILITY.md) · [日本語](../ja/ACCESSIBILITY.md) · [Italiano](../it/ACCESSIBILITY.md) · [Polski](../pl/ACCESSIBILITY.md) · [Nederlands](../nl/ACCESSIBILITY.md)
<!-- /languages -->

> [!NOTE]
> Esta página se tradujo del inglés con ayuda de IA. La [versión en inglés](../../ACCESSIBILITY.md) es la que vale; si la traducción difiere, se aplica el texto en inglés. Las mejoras son muy bienvenidas: [cómo ayudar](CONTRIBUTING.md#the-documentation).

Tokenomics debería ser legible para todo el mundo, también para personas con daltonismo o baja visión.

## <a name="what-we-do"></a>Qué hacemos

- **El color nunca es la única señal.** El amarillo siempre va con `△`, el rojo con `▲`, y cada valor también se escribe como número (`context 82%`). El semáforo funciona con daltonismo rojo-verde.
- **Solo texto.** La barra es texto plano que dibuja el propio Claude Code, así que sigue tu tema de Claude Code (claro u oscuro), el tamaño de letra y cualquier zoom que uses.
- **Tranquila por defecto.** Solo los valores que pueden agotarse tienen color; todo lo demás queda atenuado. Nada parpadea ni se mueve.
- **Cantidad de información ajustable.** `/tokenomics-setup` pregunta por cada elemento uno a uno, con una explicación, y `/tokenomics` cambia a una barra compacta y vuelve.
- **Tu idioma para la configuración y la ayuda.** `/tokenomics-setup` y `/tokenomics-explain` están disponibles en 8 idiomas; la configuración pregunta primero y acepta cualquier grafía del nombre de un idioma. La documentación y la wiki están disponibles en 16 idiomas, con una barra de idiomas arriba en cada página.
- **Solo teclado.** Todo funciona con comandos de barra y el propio diálogo de preguntas de Claude Code; no hace falta ratón.

## <a name="supported-environments"></a>Entornos compatibles

- Aplicación de escritorio de Claude Code (pestaña Code) en Windows y macOS
- Claude Code en el terminal

Probado por el mantenedor en Windows 11 con la aplicación de escritorio y tema oscuro.

## <a name="known-limitations"></a>Limitaciones conocidas

- **Lectores de pantalla:** la barra es texto plano, pero cómo se anuncia depende de Claude Code y de tu lector de pantalla. Todavía no se ha probado.
- **La barra en sí está en inglés** (etiquetas como `context`, `limit`, `resets in`). Solo se traducen los textos de configuración y de explicación.
- Las **traducciones** distintas del inglés y el alemán aún no las han revisado hablantes nativos. Los documentos y las páginas de la wiki traducidos se hicieron con ayuda de IA; si difieren, se aplica el texto inglés.
- Los **colores** son los colores del tema de Claude Code para éxito, advertencia y error; Tokenomics no puede cambiarlos.

## <a name="reporting-a-barrier"></a>Informar de una barrera

Si algo te resulta difícil de leer o de usar, abre una [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) y describe qué usas (p. ej. lector de pantalla, alto contraste, zoom). Los problemas de accesibilidad se tratan como errores.
