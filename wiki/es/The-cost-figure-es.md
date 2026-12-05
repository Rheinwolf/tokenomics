<!-- translation: The-cost-figure 5c0d6bea75690446 -->
# <a name="the-cost-figure"></a>La cifra de coste

<!-- languages -->
[English](The-cost-figure) · [简体中文](The-cost-figure-zh-Hans) · [हिन्दी](The-cost-figure-hi) · **Español** · [العربية](The-cost-figure-ar) · [Français](The-cost-figure-fr) · [বাংলা](The-cost-figure-bn) · [Português](The-cost-figure-pt) · [Русский](The-cost-figure-ru) · [Bahasa Indonesia](The-cost-figure-id) · [اردو](The-cost-figure-ur) · [Deutsch](The-cost-figure-de) · [日本語](The-cost-figure-ja) · [Italiano](The-cost-figure-it) · [Polski](The-cost-figure-pl) · [Nederlands](The-cost-figure-nl)
<!-- /languages -->

> [!NOTE]
> Esta página se tradujo del inglés con ayuda de IA. La [versión en inglés](The-cost-figure) es la que vale; si la traducción difiere, se aplica el texto en inglés. Las mejoras son muy bienvenidas: [cómo ayudar](Translations-es#documentation-and-wiki).

Claude Code siempre calcula cuánto cuesta una sesión a precios de lista de la API, incluso con suscripción. Tokenomics muestra ese número y lo etiqueta según cómo pagas.

## <a name="on-a-subscription"></a>Con suscripción

```
API value this session: $4.37 · covered by subscription
```

Tokenomics sabe que tienes una suscripción porque Claude Code informa de límites de 5 horas o de 7 días.

La cifra es lo que esta sesión **costaría** a precios de lista de la API. **No** se factura. El precio de tu plan no se resta y la cifra solo cubre esta sesión, así que **no es un ahorro**.

## <a name="on-api-billing"></a>Con facturación por API

```
API cost this session: $4.37
```

Una estimación del lado del cliente a precios de lista. Lo que cuenta es tu factura.

## <a name="a-trailing-"></a>Un `*` al final

`$4.37*` significa que un modelo sin precio conocido se contó con las tarifas de otro modelo.

## <a name="second-currency"></a>Segunda moneda

Si configuraste una en la [[configuración|Setup-es]], el valor convertido usa tu tipo fijo o, si lo activaste, el tipo de referencia diario del Banco Central Europeo.

Escribe `/tokenomics-explain` para ver esta explicación dentro de Claude Code, en tu idioma de configuración.
