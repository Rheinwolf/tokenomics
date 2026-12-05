<!-- translation: Installation ddf8a98085f0293e -->
# <a name="installation"></a>Установка

<!-- languages -->
[English](Installation) · [简体中文](Installation-zh-Hans) · [हिन्दी](Installation-hi) · [Español](Installation-es) · [العربية](Installation-ar) · [Français](Installation-fr) · [বাংলা](Installation-bn) · [Português](Installation-pt) · **Русский** · [Bahasa Indonesia](Installation-id) · [اردو](Installation-ur) · [Deutsch](Installation-de) · [日本語](Installation-ja) · [Italiano](Installation-it) · [Polski](Installation-pl) · [Nederlands](Installation-nl)
<!-- /languages -->

> [!NOTE]
> Эта страница переведена с английского с помощью ИИ. Основной является [английская версия](Installation); если перевод расходится с ней, действует английский текст. Улучшения очень приветствуются: [как помочь](Translations-ru#documentation-and-wiki).

## <a name="which-way-is-right-for-you"></a>Какой способ подходит вам?

| Вы пользуетесь Claude Code … | Устанавливайте так |
|---|---|
| только в **приложении Claude для компьютера** (вкладка Code) | [A: приложение для компьютера](#a-desktop-app) |
| в **терминале** (команда `claude`) | [B: терминал](#b-terminal), выберите область **user** |
| и **там, и там** | B с областью **user** покрывает оба варианта, или A в приложении |
| для **командного проекта**, чтобы его получил каждый в репозитории | [B](#b-terminal) с областью **project** |
| чтобы **работать над самим Tokenomics** | [C: разработка](#c-development) |

Не уверены? Откройте PowerShell (Windows) или Terminal (macOS/Linux) и введите `claude --version`. Если выводится версия, у вас есть инструмент для терминала и можно использовать B. Если пишется *not recognized* или *command not found*, используйте A.

## <a name="a-desktop-app"></a>A: Приложение для компьютера

В приложении для компьютера нет команды `/plugin`, и терминал не нужен.

1. Нажмите **+** рядом с полем ввода.
2. Выберите **Plugins** → **Add marketplace** и введите `Rheinwolf/tokenomics`.
3. Нажмите **Install** (или **Add plugin**) рядом с `tokenomics-bar`.
4. Введите `/tokenomics-setup`, чтобы выбрать, что показывает строка.

## <a name="b-terminal"></a>B: Терминал

Для этого нужен инструмент командной строки Claude Code (`claude`). Чтобы его установить, следуйте [руководству Anthropic по установке](https://code.claude.com/docs/en/setup).

Внутри сессии Claude Code в терминале:

```
/plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

или прямо из оболочки (PowerShell, bash, zsh):

```
claude plugin install tokenomics-bar --marketplace Rheinwolf/tokenomics
```

Ответьте `y`, чтобы добавить маркетплейс, затем выберите область:

| Область | Где строка активна | Для кого |
|---|---|---|
| **User** (рекомендуется) | в каждой сессии и каждом проекте на этом компьютере, в терминале и во вкладке Code приложения для компьютера | для вас самих |
| **Project** | только в этом проекте, для всех, кто пользуется репозиторием (сохраняется в настройках проекта) | для команд |
| **Local** | только в этом проекте, только для вас | чтобы попробовать в одном проекте |

## <a name="c-development"></a>C: Разработка

Чтобы запускать Tokenomics из папки, пока вы его меняете:

```
git clone https://github.com/Rheinwolf/tokenomics.git
claude --plugin-dir ./tokenomics
```

Подробности в [CONTRIBUTING.md](https://github.com/Rheinwolf/tokenomics/blob/main/translations/ru/CONTRIBUTING.md).

## <a name="updating"></a>Обновление

Claude Code не обновляет плагины из маркетплейсов, которые вы добавили сами, если для этого маркетплейса не включено автообновление, поэтому установка может застрять на старой версии. Скрипт обновления доводит каждую установку Tokenomics на компьютере до новейшей версии: установку для пользователя, а также установки для проекта или локальные в их собственных папках. Он запускает только собственные команды плагинов Claude Code (`claude plugin list`, `claude plugin marketplace update`, `claude plugin update`) и прямо сообщает, если что-то обновить не удалось, например без интернета. В Windows он также находит копию Claude Code, которая поставляется вместе с приложением для компьютера; в macOS и Linux ему нужна команда `claude`.

Windows (PowerShell):

```powershell
irm https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.ps1 | iex
```

macOS и Linux (нужна команда `claude`):

```sh
curl -fsSL https://raw.githubusercontent.com/Rheinwolf/tokenomics/main/update.sh | sh
```

Хотите сначала прочитать? Скачайте [`update.ps1`](https://github.com/Rheinwolf/tokenomics/blob/main/update.ps1) или [`update.sh`](https://github.com/Rheinwolf/tokenomics/blob/main/update.sh), посмотрите его и запустите по полному пути, например `powershell -ExecutionPolicy Bypass -File "$HOME\Downloads\update.ps1"` или `sh ~/Downloads/update.sh`. Затем перезапустите приложение Claude или начните новую сессию; строка начинается со своей версии.

Установку старше 0.11.0 (плагин `tokenomics`, маркетплейс `tokenomics`) нельзя обновить на месте; скрипт распознаёт её и выводит три команды, которые её заменяют.

Чтобы получать будущие версии без скрипта, включите автообновление для маркетплейса `rheinwolf` в менеджере плагинов Claude Code (*Turn on auto-update*, в `/plugin` → Marketplaces в сессии терминала), если ваш Claude Code это предлагает.

Без скрипта: в приложении для компьютера через **+** → **Plugins**; в терминале так:

```
claude plugin marketplace update rheinwolf
claude plugin update tokenomics-bar@rheinwolf
```

## <a name="after-installing"></a>После установки

- Один раз запустите `/tokenomics-setup`. Ваш выбор сохраняется и действует во всех сессиях и проектах. До этого видно всё и показывается только USD.
- Вы можете в любой момент отключить Tokenomics в управлении плагинами Claude Code, в том числе для отдельных проектов.
- Как обновить, см. [Обновление](#updating). Строка всегда начинается со своей версии (`Tokenomics x.y.z`). Все версии: [Releases](https://github.com/Rheinwolf/tokenomics/releases).

## <a name="common-problems"></a>Частые проблемы

| Проблема | Причина и решение |
|---|---|
| *"claude" is not recognized* / *command not found* | Инструмент для терминала не установлен. Используйте [A](#a-desktop-app) или установите его по руководству. |
| `/plugin` ничего не делает или «not available» в приложении для компьютера | В приложении для компьютера нет команды `/plugin`. Используйте меню **+** ([A](#a-desktop-app)). |
| Вопрос об области не появился | Вероятно, вы установили в приложении для компьютера или только добавили маркетплейс. Проверьте, что `tokenomics-bar` отображается как установленный в **+** → **Plugins**. |
| Строка видна только в одном проекте | Он установлен с областью **project** или **local**. Установите снова с **user**. |
| Установлено, но строки нет | См. [[Устранение неполадок|Troubleshooting-ru]]. |

## <a name="uninstalling"></a>Удаление

Удалите `tokenomics-bar` в управлении плагинами Claude Code. Ничего не остаётся, кроме ваших сохранённых настроек в локальном хранилище плагинов Claude Code.
