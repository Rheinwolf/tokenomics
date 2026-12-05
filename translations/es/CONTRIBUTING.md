<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Contribuir a Tokenomics

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · **Español** · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · [Русский](../ru/CONTRIBUTING.md) · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> Esta página se tradujo del inglés con ayuda de IA. La [versión en inglés](../../CONTRIBUTING.md) es la que vale; si la traducción difiere, se aplica el texto en inglés. Las mejoras son muy bienvenidas: [cómo ayudar](CONTRIBUTING.md#the-documentation).

¡Gracias por querer ayudar! Los informes de errores, las ideas, las traducciones y el código son bienvenidos.

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>Informar de un error o pedir una función

Abre una [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) y elige la plantilla adecuada. Incluye tu versión de Tokenomics (la barra empieza con `Tokenomics x.y.z`).

Los problemas de seguridad van por la vía privada descrita en [SECURITY.md](SECURITY.md), no en una issue pública.

## <a name="translations"></a>Traducciones

Los textos de la configuración y de `/tokenomics-explain` están en `hooks/lang.ts` y `hooks/explain.ts`. Las correcciones de hablantes nativos son especialmente bienvenidas. Un idioma nuevo necesita:

1. una entrada en `LANGS` en `hooks/lang.ts` (nombre, grafías, palabras frecuentes, textos de configuración)
2. una entrada en `TEXTS` en `hooks/explain.ts`

La barra en sí se queda en inglés.

### <a name="the-documentation"></a>La documentación

El README, este archivo, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) y la wiki están disponibles en otros 15 idiomas: 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski y Nederlands. Se tradujeron con ayuda de IA y el inglés sigue siendo la versión principal. Las traducciones de los documentos están en [`translations/`](../../translations), una carpeta por idioma (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`) con los mismos nombres de archivo que en inglés. Las páginas de la wiki de un idioma están en `wiki/<code>/` y terminan con su código, por ejemplo `FAQ-de`.

- Corrige una traducción con un pull request que cambie solo ese archivo.
- Deja como están la primera línea (`<!-- translation: … -->`), la barra de idiomas y los enlaces.
- La primera línea contiene una suma de comprobación del texto inglés a partir del que se hizo la traducción. Cuando el texto inglés cambia, `test/translations.test.ts` falla hasta que todas las traducciones se ponen al día, así que no pueden quedarse atrás. Si cambias un documento o una página de la wiki en inglés, dilo en tu pull request; no tienes que traducirlo tú.
- Las issues, los debates y los pull requests pueden escribirse en tu propio idioma.

## <a name="working-on-the-code"></a>Trabajar en el código

### <a name="setup"></a>Preparación

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Necesitas [Node.js](https://nodejs.org/) 22.18 o más reciente para ejecutar las comprobaciones. No hay paquetes que instalar.

### <a name="checks"></a>Comprobaciones

Ejecútalas antes de cada pull request:

```
node --test "test/*.test.ts"
```

Para un informe de cobertura añade `--experimental-test-coverage`. Las mismas comprobaciones se ejecutan automáticamente en GitHub (Ubuntu y Windows) en cada push y pull request; ver `.github/workflows/ci.yml`. Los casos límite nuevos van en `test/edge.test.ts`.

### <a name="rules-that-matter"></a>Reglas importantes

- **Pasa `$` solo a funciones declaradas en el nivel superior del archivo.** Claude Code rechaza un mod que entrega `$` a una función anidada, y la versión antigua sigue funcionando sin decir nada.
- **Nada de nuevos accesos a la red ni de nuevos programas.** Tokenomics no envía nada sobre el usuario, no hace ninguna petición salvo la descarga diaria opcional del BCE y la petición opcional del límite semanal de Fable, y solo ejecuta los tres comandos git de solo lectura documentados. Cualquier otra cosa necesita una muy buena razón y una actualización de la sección Privacy del README y de SECURITY.md.
- **La lógica pura va en `hooks/format.ts`**, para poder probarla con Node sin más.
- **Si faltan datos, se oculta el segmento.** Nunca adivines ni inventes un valor.
- **Inglés** para el código, los comentarios y la barra.

### <a name="versions"></a>Versiones

Las versiones se publican automáticamente. Cuando una versión nueva llega a `main`, GitHub Actions ejecuta las comprobaciones, crea la etiqueta `vX.Y.Z` y la release con la sección de esa versión de `CHANGELOG.md` como notas; si falta la sección, la release falla. También publica la versión como el paquete npm `@rheinwolf/tokenomics-bar` en GitHub Packages, junto con cualquier versión publicada que todavía falte allí. Un push a `main` sin versión nueva no publica nada. Dependabot mantiene al día las GitHub Actions.

Cada versión cambia el número de versión en todos estos sitios, y `test/version.test.ts` se asegura de que coincidan:

- `.claude-plugin/plugin.json` y `.claude-plugin/marketplace.json`
- `VERSION` en `hooks/explain.ts`
- la línea `**Version x.y.z**` y la barra de ejemplo en `README.md`
- la barra de ejemplo en `wiki/Home.md` y la primera fila en `wiki/What-the-bar-shows.md`
- los mismos sitios en las traducciones: `translations/*/README.md`, `wiki/*/Home-*.md` y `wiki/*/What-the-bar-shows-*.md`
- una entrada nueva al principio de `CHANGELOG.md`

### Wiki

Las páginas de la [wiki](https://github.com/Rheinwolf/tokenomics/wiki/Home-es) están en la carpeta `wiki/`, y sus traducciones en `wiki/<code>/`. Edítalas ahí, en un pull request como cualquier otro cambio; cada push a `main` copia la carpeta a la wiki y sustituye lo que haya, así que los cambios hechos en el editor web de la wiki no duran.

En un pull request puedes dejar la versión como está; el mantenedor la fija al publicar.

## Pull requests

Que sean pequeños y se centren en una sola cosa; describe qué cambió y por qué, y rellena la lista de comprobación de la plantilla.

Cada cambio, también los del mantenedor, entra en `main` mediante un pull request con exactamente un commit, y cada pull request fusionado se convierte en una versión con su propio número.

Al contribuir, aceptas que tu trabajo se publique bajo la [licencia MIT](../../LICENSE) del proyecto y sigues el [Código de conducta](CODE_OF_CONDUCT.md).
