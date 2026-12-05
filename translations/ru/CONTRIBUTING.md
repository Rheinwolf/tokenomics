<!-- translation: CONTRIBUTING.md 46fbdbe83da3fe16 -->
# <a name="contributing-to-tokenomics"></a>Как участвовать в Tokenomics

<!-- languages -->
[English](../../CONTRIBUTING.md) · [简体中文](../zh-Hans/CONTRIBUTING.md) · [हिन्दी](../hi/CONTRIBUTING.md) · [Español](../es/CONTRIBUTING.md) · [العربية](../ar/CONTRIBUTING.md) · [Français](../fr/CONTRIBUTING.md) · [বাংলা](../bn/CONTRIBUTING.md) · [Português](../pt/CONTRIBUTING.md) · **Русский** · [Bahasa Indonesia](../id/CONTRIBUTING.md) · [اردو](../ur/CONTRIBUTING.md) · [Deutsch](../de/CONTRIBUTING.md) · [日本語](../ja/CONTRIBUTING.md) · [Italiano](../it/CONTRIBUTING.md) · [Polski](../pl/CONTRIBUTING.md) · [Nederlands](../nl/CONTRIBUTING.md)
<!-- /languages -->

> [!NOTE]
> Эта страница переведена с английского с помощью ИИ. Основной является [английская версия](../../CONTRIBUTING.md); если перевод расходится с ней, действует английский текст. Улучшения очень приветствуются: [как помочь](CONTRIBUTING.md#the-documentation).

Спасибо, что хотите помочь! Сообщения об ошибках, идеи, переводы и код — всё приветствуется.

## <a name="reporting-a-bug-or-asking-for-a-feature"></a>Сообщить об ошибке или попросить функцию

Откройте [issue](https://github.com/Rheinwolf/tokenomics/issues/new/choose) и выберите подходящий шаблон. Пожалуйста, укажите свою версию Tokenomics (строка начинается с `Tokenomics x.y.z`).

Проблемы безопасности сообщаются конфиденциальным путём, описанным в [SECURITY.md](SECURITY.md), а не через публичный issue.

## <a name="translations"></a>Переводы

Тексты настройки и `/tokenomics-explain` находятся в `hooks/lang.ts` и `hooks/explain.ts`. Особенно приветствуются исправления от носителей языка. Новому языку нужны:

1. запись в `LANGS` в `hooks/lang.ts` (название, варианты написания, частые слова, тексты настройки)
2. запись в `TEXTS` в `hooks/explain.ts`

Сама строка остаётся на английском.

### <a name="the-documentation"></a>Документация

README, этот файл, [SECURITY.md](SECURITY.md), [ACCESSIBILITY.md](ACCESSIBILITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) и вики доступны ещё на 15 языках: 简体中文, हिन्दी, Español, العربية, Français, বাংলা, Português, Русский, Bahasa Indonesia, اردو, Deutsch, 日本語, Italiano, Polski и Nederlands. Они переведены с помощью ИИ, и основной версией остаётся английская. Переводы документов лежат в [`translations/`](../../translations), по одной папке на язык (`zh-Hans`, `hi`, `es`, `ar`, `fr`, `bn`, `pt`, `ru`, `id`, `ur`, `de`, `ja`, `it`, `pl`, `nl`), с теми же именами файлов, что и на английском. Страницы вики на каком-либо языке лежат в `wiki/<code>/` и заканчиваются его кодом, например `FAQ-de`.

- Исправляйте перевод pull request'ом, который меняет только этот файл.
- Оставляйте как есть первую строку (`<!-- translation: … -->`), языковую панель и ссылки.
- Первая строка содержит контрольную сумму английского текста, с которого сделан перевод. Когда английский текст меняется, `test/translations.test.ts` падает, пока все переводы не будут обновлены, так что они не могут отстать. Если вы меняете английский документ или страницу вики, упомяните это в своём pull request; переводить самому не обязательно.
- Issues, обсуждения и pull request'ы можно писать на своём языке.

## <a name="working-on-the-code"></a>Работа с кодом

### <a name="setup"></a>Подготовка

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Для запуска проверок нужен [Node.js](https://nodejs.org/) 22.18 или новее. Устанавливать пакеты не нужно.

### <a name="checks"></a>Проверки

Запускайте их перед каждым pull request:

```
node --test "test/*.test.ts"
```

Для отчёта о покрытии добавьте `--experimental-test-coverage`. Те же проверки автоматически выполняются на GitHub (Ubuntu и Windows) при каждом push и pull request; см. `.github/workflows/ci.yml`. Новые пограничные случаи добавляются в `test/edge.test.ts`.

### <a name="rules-that-matter"></a>Важные правила

- **Передавайте `$` только функциям, объявленным в начале файла.** Claude Code отклоняет мод, который передаёт `$` вложенной функции, и старая версия молча продолжает работать.
- **Никакого нового сетевого доступа, никаких новых программ.** Tokenomics ничего не отправляет о пользователе, не делает никаких запросов, кроме добровольного ежедневного скачивания курса ЕЦБ и добровольного запроса недельного лимита Fable, и запускает только три задокументированные команды git только на чтение. Для чего-либо ещё нужна очень веская причина и обновление раздела «Конфиденциальность» в README и SECURITY.md.
- **Чистая логика размещается в `hooks/format.ts`**, чтобы её можно было тестировать обычным Node.
- **Отсутствующие данные скрывают сегмент.** Никогда не угадывайте и не выдумывайте значение.
- **Английский** для кода, комментариев и строки.

### <a name="versions"></a>Версии

Выпуски создаются автоматически. Когда новая версия попадает в `main`, GitHub Actions запускают проверки, создают тег `vX.Y.Z` и выпуск с разделом этой версии из `CHANGELOG.md` в качестве примечаний; если раздела нет, выпуск не проходит. Они также публикуют версию как npm-пакет `@rheinwolf/tokenomics-bar` в GitHub Packages вместе с любой выпущенной версией, которой там ещё нет. Push в `main` без новой версии ничего не выпускает. Dependabot поддерживает GitHub Actions в актуальном состоянии.

Каждый выпуск меняет версию во всех этих местах, а `test/version.test.ts` следит, чтобы они совпадали:

- `.claude-plugin/plugin.json` и `.claude-plugin/marketplace.json`
- `VERSION` в `hooks/explain.ts`
- строка `**Version x.y.z**` и пример строки в `README.md`
- пример строки в `wiki/Home.md` и первая строка таблицы в `wiki/What-the-bar-shows.md`
- те же места в переводах: `translations/*/README.md`, `wiki/*/Home-*.md` и `wiki/*/What-the-bar-shows-*.md`
- новая запись в начале `CHANGELOG.md`

### <a name="wiki"></a>Вики

Страницы [вики](https://github.com/Rheinwolf/tokenomics/wiki/Home-ru) лежат в папке `wiki/`, их переводы — в `wiki/<code>/`. Редактируйте их там, в pull request, как любое другое изменение; каждый push в `main` копирует папку в вики и заменяет то, что там было, поэтому изменения, сделанные в веб-редакторе вики, не сохраняются.

В pull request можно не трогать версию; сопровождающий выставляет её при выпуске.

## <a name="pull-requests"></a>Pull request'ы

Делайте их небольшими и посвящёнными одной вещи, опишите, что изменилось и почему, и заполните чек-лист из шаблона.

Каждое изменение, в том числе от сопровождающего, попадает в `main` через pull request ровно с одним коммитом, и каждый слитый pull request становится выпуском со своим номером версии.

Участвуя, вы соглашаетесь, что ваша работа публикуется под [лицензией MIT](../../LICENSE) проекта, и соблюдаете [Кодекс поведения](CODE_OF_CONDUCT.md).
