// Setup languages: detection, name parsing and the setup texts.
// Pure module, no engine access. Add a language by adding one entry to LANGS.

export type Strings = {
  /** One yes/no question per bar item, each with a short explanation. */
  items: Record<Item, string>
  yes: string
  no: string
  s3: string
  s3usd: string // first option of step 3
  s4: (cur: string) => string
  s4skip: string // option: no second currency after all
  s4live: string // option: fetch the daily ECB rate (opt-in, one request per day)
  ecbDaily: string // summary: "daily ECB rate"
  done: string
  rate: string // header of the rate question
  noRate: (cur: string) => string // setup summary: no ECB rate could be fetched
  shows: string
  currency: string
  usdOnly: string
  outro: string
  cancelled: string
  s5: string // cost warning question
  s5none: string
  s6: string // limit notice question
  costWarn: string // summary label
  alerts: string // summary label
  s7: string // Fable weekly limit question (opt-in, one request to Anthropic)
  fableLimit: string // summary label
  names: Record<'cost' | Item, string>
}

export type Item = 'limits' | 'resets' | 'context' | 'model' | 'repo' | 'lines' | 'perline' | 'today' | 'duration'

export type Lang = {
  code: string
  endonym: string // shown as the pre-selected option
  aliases: string[] // accepted spellings, lower case, endonym and English name included
  stop: string[] // frequent words for detection
  t: Strings
}

const EN: Strings = {
  items: {
    limits: 'Show your usage limits? The 5-hour and 7-day limits in percent, in traffic-light colours (green up to 50 %, yellow △ up to 75 %, red ▲ above). Only on a subscription.',
    resets: 'Show when the limits reset? Adds e.g. "resets in 1h59m" behind each limit.',
    context: 'Show how full the context window is? E.g. "context 38%", in traffic-light colours. When it is full, Claude Code has to compact the conversation.',
    model: 'Show the model? E.g. "Opus 5.5".',
    repo: 'Show the project and git branch? E.g. "my-project · main ✗" (✗ = uncommitted changes). Tokenomics runs three read-only git commands for this, locally; choosing No runs none.',
    lines: 'Show the changed lines? E.g. "+120 / −30 lines": lines added and removed since the last commit. The full list per file: /tokenomics-changes.',
    perline: "Show the cost per changed line? E.g. \"$0.03 / line\": this session's cost divided by the changed lines. Just for fun, not a measure of quality.",
    today: "Show today's total? E.g. \"today $12.40\": the cost or API value of all sessions today on this computer, shown once you have more than one session. Stored locally only.",
    duration: 'Show the session time? E.g. "1h30m" since the session started.',
  },
  yes: 'Yes',
  no: 'No',
  s3:
    'Show the cost in a second currency as well? Dollars always stay. ' +
    'In the next step you choose the rate: a fixed one you type, or the daily ECB rate (opt-in). ' +
    'Pick one, or type another code (e.g. JPY) under Other.',
  s3usd: 'USD only',
  s4: cur =>
    `Rate for ${cur}: fetch the daily reference rate of the European Central Bank (opt-in: one small internet request per day to ecb.europa.eu, nothing about you is sent), or type a fixed rate under Other (e.g. 0.92).`,
  s4skip: 'Skip, USD only',
  s4live: 'Daily ECB rate (internet)',
  ecbDaily: 'daily ECB rate',
  done: 'Tokenomics is set up.',
  rate: 'Rate',
  noRate: cur => `No ECB rate for ${cur} right now (not in the ECB list, or no internet). Only USD shows until there is one; Tokenomics tries again tomorrow.`,
  shows: 'Shows',
  currency: 'Currency',
  usdOnly: 'USD only',
  outro: 'Change it any time with /tokenomics-setup. /tokenomics-explain explains the cost figure.',
  cancelled: 'Tokenomics setup cancelled. Nothing was changed.',
  s5: "Warn when the session cost gets high? The cost turns yellow △ at the first amount and red ▲ at the second (in USD). Pick the suggestion, or type your own two amounts under Other (e.g. \"5/20\").",
  s5none: "No warning",
  s6: "Show a short notice when a usage limit goes above 75 %? Once per limit and reset period, so you notice it even without looking at the bar.",
  costWarn: "Cost warning",
  alerts: "Limit notice",
  s7: "Show your Fable weekly limit behind the model name? E.g. \"Fable 5.2 · 7d limit 42%\", only while you use Fable. Opt-in: Claude Code does not pass this limit to plugins, so Tokenomics asks Anthropic for it, the same figures /usage shows. At most about one request every 5 minutes, only while Fable is the model, with your Claude login (Tokenomics never sees your token). Nothing about your work is sent.",
  fableLimit: "Fable limit",
  names: { cost: 'cost', limits: 'limits', context: 'context', model: 'model', repo: 'project + git', duration: 'session time', resets: 'reset times', lines: 'changed lines', today: "today's total", perline: "cost per line" },
}

const DE: Strings = {
  items: {
    limits: 'Kontingente anzeigen? Das 5-Stunden- und 7-Tage-Kontingent in Prozent, in Ampelfarben (grün bis 50 %, gelb △ bis 75 %, rot ▲ darüber). Nur mit Abo.',
    resets: 'Anzeigen, wann die Kontingente zurückgesetzt werden? Ergänzt z. B. „resets in 1h59m“ hinter jedem Kontingent.',
    context: 'Anzeigen, wie voll das Kontextfenster ist? Z. B. „context 38%“, in Ampelfarben. Ist es voll, muss Claude Code das Gespräch zusammenfassen.',
    model: 'Das Modell anzeigen? Z. B. „Opus 5.5“.',
    repo: 'Projekt und Git-Zweig anzeigen? Z. B. „mein-projekt · main ✗“ (✗ = ungespeicherte Änderungen). Dafür führt Tokenomics lokal drei nur lesende Git-Befehle aus; bei Nein keinen.',
    lines: 'Geänderte Zeilen anzeigen? Z. B. „+120 / −30 lines“: hinzugefügte und entfernte Zeilen seit dem letzten Commit. Die Liste pro Datei: /tokenomics-changes.',
    perline: "Kosten pro geänderter Zeile anzeigen? Z. B. „$0.03 / line“: Kosten der Sitzung geteilt durch die geänderten Zeilen. Eher zum Spaß, kein Maß für Qualität.",
    today: "Tagessumme anzeigen? Z. B. „today $12.40“: Kosten bzw. API-Wert aller heutigen Sitzungen auf diesem Rechner, sobald du mehr als eine Sitzung hattest. Wird nur lokal gespeichert.",
    duration: 'Die Sitzungsdauer anzeigen? Z. B. „1h30m“ seit Beginn der Sitzung.',
  },
  yes: 'Ja',
  no: 'Nein',
  s3:
    'Kosten zusätzlich in einer zweiten Währung zeigen? Dollar bleibt immer. ' +
    'Im nächsten Schritt wählst du den Kurs: einen festen, den du eintippst, oder den täglichen EZB-Kurs (freiwillig). ' +
    'Eine auswählen oder unter Other einen anderen Code eintippen (z. B. JPY).',
  s3usd: 'Nur USD',
  s4: cur =>
    `Kurs für ${cur}: täglich den Referenzkurs der Europäischen Zentralbank holen (freiwillig: eine kleine Internet-Anfrage pro Tag an ecb.europa.eu, es wird nichts über dich gesendet), oder unter Other einen festen Kurs eintippen (z. B. 0.92).`,
  s4skip: 'Überspringen, nur USD',
  s4live: 'Täglicher EZB-Kurs (Internet)',
  ecbDaily: 'täglicher EZB-Kurs',
  done: 'Tokenomics ist eingerichtet.',
  rate: 'Kurs',
  noRate: cur => `Für ${cur} gibt es gerade keinen EZB-Kurs (nicht in der EZB-Liste oder kein Internet). Bis dahin erscheint nur USD; Tokenomics versucht es morgen wieder.`,
  shows: 'Zeigt',
  currency: 'Währung',
  usdOnly: 'nur USD',
  outro: 'Jederzeit änderbar mit /tokenomics-setup. /tokenomics-explain erklärt die Kosten-Anzeige.',
  cancelled: 'Einrichtung abgebrochen. Nichts wurde geändert.',
  s5: "Warnen, wenn die Sitzung teuer wird? Die Kosten werden beim ersten Betrag gelb △ und beim zweiten rot ▲ (in USD). Vorschlag wählen oder unter Other eigene zwei Beträge eintippen (z. B. „5/20“).",
  s5none: "Keine Warnung",
  s6: "Kurzen Hinweis zeigen, wenn ein Kontingent über 75 % steigt? Einmal pro Kontingent und Zeitraum, damit du es auch ohne Blick auf die Leiste merkst.",
  costWarn: "Kostenwarnung",
  alerts: "Limit-Hinweis",
  s7: "Dein Fable-Wochenlimit hinter dem Modell anzeigen? Z. B. „Fable 5.2 · 7d limit 42%“, nur solange du Fable nutzt. Freiwillig: Claude Code gibt dieses Limit nicht an Plugins weiter, deshalb fragt Tokenomics es bei Anthropic ab, dieselben Zahlen wie /usage. Höchstens etwa eine Anfrage alle 5 Minuten, nur solange Fable das Modell ist, mit deiner Claude-Anmeldung (Tokenomics sieht dein Token nie). Nichts über deine Arbeit wird gesendet.",
  fableLimit: "Fable-Limit",
  names: { cost: 'Kosten', limits: 'Kontingente', context: 'Kontext', model: 'Modell', repo: 'Projekt + Git', duration: 'Sitzungsdauer', resets: 'Reset-Zeiten', lines: 'geänderte Zeilen', today: "Tagessumme", perline: "Kosten pro Zeile" },
}

const FR: Strings = {
  items: {
    limits: 'Afficher vos limites d’utilisation ? Les limites sur 5 heures et 7 jours en pourcentage, aux couleurs d’un feu tricolore (vert jusqu’à 50 %, jaune △ jusqu’à 75 %, rouge ▲ au-delà). Uniquement avec un abonnement.',
    resets: 'Afficher quand les limites se réinitialisent ? Ajoute par ex. « resets in 1h59m » après chaque limite.',
    context: 'Afficher le remplissage de la fenêtre de contexte ? Par ex. « context 38% », aux couleurs du feu. Quand elle est pleine, Claude Code doit résumer la conversation.',
    model: 'Afficher le modèle ? Par ex. « Opus 5.5 ».',
    repo: 'Afficher le projet et la branche git ? Par ex. « mon-projet · main ✗ » (✗ = modifications non commitées). Tokenomics exécute pour cela trois commandes git en lecture seule, localement ; avec Non, aucune.',
    lines: 'Afficher les lignes modifiées ? Par ex. « +120 / −30 lines » : lignes ajoutées et supprimées depuis le dernier commit. La liste par fichier : /tokenomics-changes.',
    perline: "Afficher le coût par ligne modifiée ? Ex. « $0.03 / line » : le coût de la session divisé par les lignes modifiées. Pour le plaisir, pas une mesure de qualité.",
    today: "Afficher le total du jour ? Ex. « today $12.40 » : le coût ou la valeur API de toutes les sessions du jour sur cet ordinateur, affiché dès que vous avez plus d'une session. Stocké uniquement en local.",
    duration: 'Afficher la durée de la session ? Par ex. « 1h30m » depuis le début.',
  },
  yes: 'Oui',
  no: 'Non',
  s3:
    'Afficher aussi le coût dans une autre devise ? Le dollar reste toujours. ' +
    'À l’étape suivante, vous choisissez le taux : un taux fixe que vous tapez, ou le taux BCE quotidien (facultatif). ' +
    'Choisissez-en une ou tapez un autre code (ex. JPY) sous Other.',
  s3usd: 'USD seulement',
  s4: cur =>
    `Taux pour ${cur} : récupérer chaque jour le taux de référence de la Banque centrale européenne (facultatif : une petite requête Internet par jour vers ecb.europa.eu, rien sur vous n’est envoyé), ou taper un taux fixe sous Other (ex. 0.92).`,
  s4skip: 'Passer, USD seulement',
  s4live: 'Taux BCE quotidien (Internet)',
  ecbDaily: 'taux BCE quotidien',
  done: 'Tokenomics est configuré.',
  rate: 'Taux',
  noRate: cur => `Pas de taux BCE pour ${cur} pour le moment (absent de la liste BCE ou pas d’Internet). Seul l’USD s’affiche d’ici là ; Tokenomics réessaiera demain.`,
  shows: 'Affiche',
  currency: 'Devise',
  usdOnly: 'USD seulement',
  outro: 'Modifiable à tout moment avec /tokenomics-setup. /tokenomics-explain explique le coût.',
  cancelled: 'Configuration annulée. Rien n’a été modifié.',
  s5: "Avertir quand la session devient chère ? Le coût passe en jaune △ au premier montant et en rouge ▲ au second (en USD). Choisissez la suggestion ou tapez vos deux montants sous Other (ex. « 5/20 »).",
  s5none: "Pas d'avertissement",
  s6: "Afficher une courte notification quand un quota dépasse 75 % ? Une fois par quota et par période, pour le remarquer même sans regarder la barre.",
  costWarn: "Alerte coût",
  alerts: "Avis quota",
  s7: "Afficher votre limite hebdomadaire Fable après le nom du modèle ? Par ex. « Fable 5.2 · 7d limit 42% », seulement quand vous utilisez Fable. Facultatif : Claude Code ne transmet pas cette limite aux plugins, Tokenomics la demande donc à Anthropic, les mêmes chiffres que /usage. Au plus environ une requête toutes les 5 minutes, seulement quand Fable est le modèle, avec votre connexion Claude (Tokenomics ne voit jamais votre jeton). Rien sur votre travail n’est envoyé.",
  fableLimit: "Limite Fable",
  names: { cost: 'coût', limits: 'limites', context: 'contexte', model: 'modèle', repo: 'projet + git', duration: 'durée', resets: 'réinitialisations', lines: 'lignes modifiées', today: "total du jour", perline: "coût par ligne" },
}

const ES: Strings = {
  items: {
    limits: '¿Mostrar tus límites de uso? Los límites de 5 horas y 7 días en porcentaje, con colores de semáforo (verde hasta 50 %, amarillo △ hasta 75 %, rojo ▲ por encima). Solo con suscripción.',
    resets: '¿Mostrar cuándo se reinician los límites? Añade p. ej. «resets in 1h59m» tras cada límite.',
    context: '¿Mostrar lo lleno que está el contexto? P. ej. «context 38%», con colores de semáforo. Cuando se llena, Claude Code tiene que resumir la conversación.',
    model: '¿Mostrar el modelo? P. ej. «Opus 5.5».',
    repo: '¿Mostrar el proyecto y la rama git? P. ej. «mi-proyecto · main ✗» (✗ = cambios sin commit). Para ello Tokenomics ejecuta localmente tres comandos git de solo lectura; con No, ninguno.',
    lines: '¿Mostrar las líneas cambiadas? P. ej. «+120 / −30 lines»: líneas añadidas y eliminadas desde el último commit. La lista por archivo: /tokenomics-changes.',
    perline: "¿Mostrar el coste por línea cambiada? Ej. «$0.03 / line»: el coste de la sesión dividido entre las líneas cambiadas. Por diversión, no mide la calidad.",
    today: "¿Mostrar el total del día? Ej. «today $12.40»: el coste o valor API de todas las sesiones de hoy en este ordenador, visible cuando tienes más de una sesión. Solo se guarda localmente.",
    duration: '¿Mostrar la duración de la sesión? P. ej. «1h30m» desde el inicio.',
  },
  yes: 'Sí',
  no: 'No',
  s3:
    '¿Mostrar también el coste en otra moneda? El dólar siempre se queda. ' +
    'En el siguiente paso eliges el tipo: uno fijo que escribes o el tipo diario del BCE (opcional). ' +
    'Elige una o escribe otro código (p. ej. JPY) en Other.',
  s3usd: 'Solo USD',
  s4: cur =>
    `Tipo para ${cur}: obtener cada día el tipo de referencia del Banco Central Europeo (opcional: una pequeña petición a Internet al día a ecb.europa.eu, no se envía nada sobre ti), o escribir un tipo fijo en Other (p. ej. 0.92).`,
  s4skip: 'Omitir, solo USD',
  s4live: 'Tipo diario del BCE (Internet)',
  ecbDaily: 'tipo diario del BCE',
  done: 'Tokenomics está configurado.',
  rate: 'Tipo',
  noRate: cur => `Ahora no hay tipo del BCE para ${cur} (no está en la lista del BCE o no hay Internet). Hasta entonces solo se muestra USD; Tokenomics lo intentará de nuevo mañana.`,
  shows: 'Muestra',
  currency: 'Moneda',
  usdOnly: 'solo USD',
  outro: 'Cámbialo cuando quieras con /tokenomics-setup. /tokenomics-explain explica el coste.',
  cancelled: 'Configuración cancelada. No se cambió nada.',
  s5: "¿Avisar cuando la sesión sale cara? El coste se pone amarillo △ en el primer importe y rojo ▲ en el segundo (en USD). Elige la sugerencia o escribe tus dos importes en Other (ej. «5/20»).",
  s5none: "Sin aviso",
  s6: "¿Mostrar un aviso breve cuando un límite supere el 75 %? Una vez por límite y periodo, para notarlo sin mirar la barra.",
  costWarn: "Aviso coste",
  alerts: "Aviso límite",
  s7: "¿Mostrar tu límite semanal de Fable tras el nombre del modelo? P. ej. «Fable 5.2 · 7d limit 42%», solo mientras usas Fable. Opcional: Claude Code no pasa este límite a los plugins, así que Tokenomics lo pide a Anthropic, las mismas cifras que /usage. Como mucho, aproximadamente una petición cada 5 minutos, solo mientras Fable es el modelo, con tu inicio de sesión de Claude (Tokenomics nunca ve tu token). No se envía nada sobre tu trabajo.",
  fableLimit: "Límite Fable",
  names: { cost: 'coste', limits: 'límites', context: 'contexto', model: 'modelo', repo: 'proyecto + git', duration: 'duración', resets: 'reinicios', lines: 'líneas cambiadas', today: "total del día", perline: "coste por línea" },
}

const IT: Strings = {
  items: {
    limits: 'Mostrare i limiti di utilizzo? I limiti di 5 ore e 7 giorni in percentuale, con i colori del semaforo (verde fino al 50 %, giallo △ fino al 75 %, rosso ▲ oltre). Solo con abbonamento.',
    resets: 'Mostrare quando i limiti si azzerano? Aggiunge ad es. «resets in 1h59m» dopo ogni limite.',
    context: 'Mostrare quanto è pieno il contesto? Ad es. «context 38%», con i colori del semaforo. Quando è pieno, Claude Code deve riassumere la conversazione.',
    model: 'Mostrare il modello? Ad es. «Opus 5.5».',
    repo: 'Mostrare il progetto e il branch git? Ad es. «mio-progetto · main ✗» (✗ = modifiche non committate). Per questo Tokenomics esegue localmente tre comandi git di sola lettura; con No, nessuno.',
    lines: 'Mostrare le righe modificate? Ad es. «+120 / −30 lines»: righe aggiunte e rimosse dall’ultimo commit. L’elenco per file: /tokenomics-changes.',
    perline: "Mostrare il costo per riga modificata? Es. «$0.03 / line»: costo della sessione diviso per le righe modificate. Per divertimento, non misura la qualità.",
    today: "Mostrare il totale del giorno? Es. «today $12.40»: costo o valore API di tutte le sessioni di oggi su questo computer, visibile quando hai più di una sessione. Salvato solo in locale.",
    duration: 'Mostrare la durata della sessione? Ad es. «1h30m» dall’inizio.',
  },
  yes: 'Sì',
  no: 'No',
  s3:
    'Mostrare il costo anche in un’altra valuta? Il dollaro resta sempre. ' +
    'Nel passo successivo scegli il cambio: uno fisso che scrivi tu, o il cambio BCE giornaliero (facoltativo). ' +
    'Scegline una o scrivi un altro codice (es. JPY) in Other.',
  s3usd: 'Solo USD',
  s4: cur =>
    `Cambio per ${cur}: scaricare ogni giorno il tasso di riferimento della Banca centrale europea (facoltativo: una piccola richiesta Internet al giorno a ecb.europa.eu, nulla su di te viene inviato), o scrivere un cambio fisso in Other (es. 0.92).`,
  s4skip: 'Salta, solo USD',
  s4live: 'Cambio BCE giornaliero (Internet)',
  ecbDaily: 'cambio BCE giornaliero',
  done: 'Tokenomics è configurato.',
  rate: 'Cambio',
  noRate: cur => `Al momento non c’è un cambio BCE per ${cur} (non è nell’elenco BCE o manca Internet). Fino ad allora compare solo USD; Tokenomics riprova domani.`,
  shows: 'Mostra',
  currency: 'Valuta',
  usdOnly: 'solo USD',
  outro: 'Modificabile in ogni momento con /tokenomics-setup. /tokenomics-explain spiega il costo.',
  cancelled: 'Configurazione annullata. Nulla è stato modificato.',
  s5: "Avvisare quando la sessione diventa costosa? Il costo diventa giallo △ al primo importo e rosso ▲ al secondo (in USD). Scegli il suggerimento o scrivi i tuoi due importi sotto Other (es. «5/20»).",
  s5none: "Nessun avviso",
  s6: "Mostrare un breve avviso quando un limite supera il 75 %? Una volta per limite e periodo, così lo noti anche senza guardare la barra.",
  costWarn: "Avviso costo",
  alerts: "Avviso limite",
  s7: "Mostrare il tuo limite settimanale Fable dopo il nome del modello? Es. «Fable 5.2 · 7d limit 42%», solo mentre usi Fable. Facoltativo: Claude Code non passa questo limite ai plugin, quindi Tokenomics lo chiede ad Anthropic, gli stessi numeri di /usage. Al massimo circa una richiesta ogni 5 minuti, solo mentre Fable è il modello, con il tuo accesso Claude (Tokenomics non vede mai il tuo token). Non viene inviato nulla sul tuo lavoro.",
  fableLimit: "Limite Fable",
  names: { cost: 'costo', limits: 'limiti', context: 'contesto', model: 'modello', repo: 'progetto + git', duration: 'durata', resets: 'azzeramenti', lines: 'righe modificate', today: "totale del giorno", perline: "costo per riga" },
}

const PL: Strings = {
  items: {
    limits: 'Pokazywać limity użycia? Limity 5-godzinny i 7-dniowy w procentach, w kolorach sygnalizacji (zielony do 50 %, żółty △ do 75 %, czerwony ▲ powyżej). Tylko z subskrypcją.',
    resets: 'Pokazywać, kiedy limity się resetują? Dodaje np. „resets in 1h59m” za każdym limitem.',
    context: 'Pokazywać zapełnienie okna kontekstu? Np. „context 38%”, w kolorach sygnalizacji. Gdy jest pełne, Claude Code musi streścić rozmowę.',
    model: 'Pokazywać model? Np. „Opus 5.5”.',
    repo: 'Pokazywać projekt i gałąź git? Np. „moj-projekt · main ✗” (✗ = niezatwierdzone zmiany). Tokenomics uruchamia w tym celu lokalnie trzy polecenia git tylko do odczytu; przy Nie żadnego.',
    lines: 'Pokazywać zmienione linie? Np. „+120 / −30 lines”: linie dodane i usunięte od ostatniego commita. Lista dla każdego pliku: /tokenomics-changes.',
    perline: "Pokazać koszt na zmienioną linię? Np. „$0.03 / line”: koszt sesji podzielony przez zmienione linie. Dla zabawy, nie mierzy jakości.",
    today: "Pokazać dzisiejszą sumę? Np. „today $12.40”: koszt lub wartość API wszystkich dzisiejszych sesji na tym komputerze, widoczne przy więcej niż jednej sesji. Zapisywane tylko lokalnie.",
    duration: 'Pokazywać czas sesji? Np. „1h30m” od jej rozpoczęcia.',
  },
  yes: 'Tak',
  no: 'Nie',
  s3:
    'Pokazać koszt także w drugiej walucie? Dolar zostaje zawsze. ' +
    'W następnym kroku wybierasz kurs: stały, który wpisujesz, albo dzienny kurs EBC (opcjonalnie). ' +
    'Wybierz jedną lub wpisz inny kod (np. JPY) w Other.',
  s3usd: 'Tylko USD',
  s4: cur =>
    `Kurs dla ${cur}: codziennie pobierać kurs referencyjny Europejskiego Banku Centralnego (opcjonalnie: jedno małe zapytanie dziennie do ecb.europa.eu, nic o Tobie nie jest wysyłane) albo wpisać stały kurs w Other (np. 4.05).`,
  s4skip: 'Pomiń, tylko USD',
  s4live: 'Dzienny kurs EBC (internet)',
  ecbDaily: 'dzienny kurs EBC',
  done: 'Tokenomics jest skonfigurowany.',
  rate: 'Kurs',
  noRate: cur => `Obecnie brak kursu EBC dla ${cur} (nie ma go na liście EBC albo brak internetu). Do tego czasu widać tylko USD; Tokenomics spróbuje ponownie jutro.`,
  shows: 'Pokazuje',
  currency: 'Waluta',
  usdOnly: 'tylko USD',
  outro: 'Zmień w każdej chwili przez /tokenomics-setup. /tokenomics-explain wyjaśnia koszt.',
  cancelled: 'Konfiguracja przerwana. Nic nie zostało zmienione.',
  s5: "Ostrzegać, gdy sesja robi się droga? Koszt zmienia kolor na żółty △ przy pierwszej kwocie i czerwony ▲ przy drugiej (w USD). Wybierz propozycję lub wpisz własne dwie kwoty w Other (np. „5/20”).",
  s5none: "Bez ostrzeżenia",
  s6: "Pokazać krótkie powiadomienie, gdy limit przekroczy 75 %? Raz na limit i okres, żeby było to widać bez patrzenia na pasek.",
  costWarn: "Ostrzeżenie",
  alerts: "Powiadomienie",
  s7: "Pokazać tygodniowy limit Fable za nazwą modelu? Np. „Fable 5.2 · 7d limit 42%”, tylko gdy używasz Fable. Opcjonalnie: Claude Code nie przekazuje tego limitu wtyczkom, więc Tokenomics pyta o niego Anthropic, te same liczby co /usage. Najwyżej około jednego zapytania co 5 minut, tylko gdy Fable jest modelem, z Twoim logowaniem do Claude (Tokenomics nigdy nie widzi Twojego tokenu). Nic o Twojej pracy nie jest wysyłane.",
  fableLimit: "Limit Fable",
  names: { cost: 'koszt', limits: 'limity', context: 'kontekst', model: 'model', repo: 'projekt + git', duration: 'czas sesji', resets: 'czas resetu', lines: 'zmienione linie', today: "suma dnia", perline: "koszt na linię" },
}

const NL: Strings = {
  items: {
    limits: 'Je gebruikslimieten tonen? De limieten van 5 uur en 7 dagen in procenten, in stoplichtkleuren (groen tot 50 %, geel △ tot 75 %, rood ▲ daarboven). Alleen met een abonnement.',
    resets: 'Tonen wanneer de limieten resetten? Voegt bijv. "resets in 1h59m" toe achter elke limiet.',
    context: 'Tonen hoe vol het contextvenster is? Bijv. "context 38%", in stoplichtkleuren. Als het vol is, moet Claude Code het gesprek samenvatten.',
    model: 'Het model tonen? Bijv. "Opus 5.5".',
    repo: 'Project en git-branch tonen? Bijv. "mijn-project · main ✗" (✗ = niet-gecommitte wijzigingen). Tokenomics voert daarvoor lokaal drie alleen-lezen git-commando’s uit; bij Nee geen enkele.',
    lines: 'Gewijzigde regels tonen? Bijv. "+120 / −30 lines": toegevoegde en verwijderde regels sinds de laatste commit. De lijst per bestand: /tokenomics-changes.',
    perline: "Kosten per gewijzigde regel tonen? Bijv. \"$0.03 / line\": kosten van de sessie gedeeld door de gewijzigde regels. Voor de lol, geen maat voor kwaliteit.",
    today: "Dagtotaal tonen? Bijv. \"today $12.40\": kosten of API-waarde van alle sessies van vandaag op deze computer, zichtbaar zodra je meer dan één sessie hebt. Alleen lokaal opgeslagen.",
    duration: 'De sessieduur tonen? Bijv. "1h30m" sinds de start.',
  },
  yes: 'Ja',
  no: 'Nee',
  s3:
    'Kosten ook in een tweede valuta tonen? De dollar blijft altijd. ' +
    'In de volgende stap kies je de koers: een vaste die je typt, of de dagelijkse ECB-koers (optioneel). ' +
    'Kies er een of typ een andere code (bijv. JPY) onder Other.',
  s3usd: 'Alleen USD',
  s4: cur =>
    `Koers voor ${cur}: dagelijks de referentiekoers van de Europese Centrale Bank ophalen (optioneel: één klein internetverzoek per dag naar ecb.europa.eu, er wordt niets over jou verstuurd), of typ een vaste koers onder Other (bijv. 0.92).`,
  s4skip: 'Overslaan, alleen USD',
  s4live: 'Dagelijkse ECB-koers (internet)',
  ecbDaily: 'dagelijkse ECB-koers',
  done: 'Tokenomics is ingesteld.',
  rate: 'Koers',
  noRate: cur => `Er is nu geen ECB-koers voor ${cur} (niet in de ECB-lijst of geen internet). Tot die tijd verschijnt alleen USD; Tokenomics probeert het morgen opnieuw.`,
  shows: 'Toont',
  currency: 'Valuta',
  usdOnly: 'alleen USD',
  outro: 'Altijd te wijzigen met /tokenomics-setup. /tokenomics-explain legt de kosten uit.',
  cancelled: 'Instellen geannuleerd. Er is niets gewijzigd.',
  s5: "Waarschuwen als de sessie duur wordt? De kosten worden geel △ bij het eerste bedrag en rood ▲ bij het tweede (in USD). Kies de suggestie of typ je eigen twee bedragen onder Other (bijv. \"5/20\").",
  s5none: "Geen waarschuwing",
  s6: "Korte melding tonen als een limiet boven 75 % komt? Eén keer per limiet en periode, zodat je het merkt zonder naar de balk te kijken.",
  costWarn: "Kostenalarm",
  alerts: "Limietmelding",
  s7: "Je wekelijkse Fable-limiet achter de modelnaam tonen? Bijv. \"Fable 5.2 · 7d limit 42%\", alleen zolang je Fable gebruikt. Optioneel: Claude Code geeft deze limiet niet door aan plugins, dus vraagt Tokenomics hem op bij Anthropic, dezelfde cijfers als /usage. Hooguit ongeveer één verzoek per 5 minuten, alleen zolang Fable het model is, met je Claude-login (Tokenomics ziet je token nooit). Er wordt niets over je werk verstuurd.",
  fableLimit: "Fable-limiet",
  names: { cost: 'kosten', limits: 'limieten', context: 'context', model: 'model', repo: 'project + git', duration: 'sessieduur', resets: 'resettijden', lines: 'gewijzigde regels', today: "dagtotaal", perline: "kosten per regel" },
}

const PT: Strings = {
  items: {
    limits: 'Mostrar seus limites de uso? Os limites de 5 horas e 7 dias em porcentagem, nas cores de semáforo (verde até 50 %, amarelo △ até 75 %, vermelho ▲ acima). Só com assinatura.',
    resets: 'Mostrar quando os limites reiniciam? Adiciona por ex. "resets in 1h59m" após cada limite.',
    context: 'Mostrar quão cheio está o contexto? Por ex. "context 38%", nas cores de semáforo. Quando enche, o Claude Code precisa resumir a conversa.',
    model: 'Mostrar o modelo? Por ex. "Opus 5.5".',
    repo: 'Mostrar o projeto e a branch git? Por ex. "meu-projeto · main ✗" (✗ = alterações sem commit). Para isso o Tokenomics executa localmente três comandos git somente leitura; com Não, nenhum.',
    lines: 'Mostrar as linhas alteradas? Por ex. "+120 / −30 lines": linhas adicionadas e removidas desde o último commit. A lista por arquivo: /tokenomics-changes.',
    perline: "Mostrar o custo por linha alterada? Ex. \"$0.03 / line\": custo da sessão dividido pelas linhas alteradas. Por diversão, não mede qualidade.",
    today: "Mostrar o total do dia? Ex. \"today $12.40\": custo ou valor API de todas as sessões de hoje neste computador, visível quando há mais de uma sessão. Guardado só localmente.",
    duration: 'Mostrar a duração da sessão? Por ex. "1h30m" desde o início.',
  },
  yes: 'Sim',
  no: 'Não',
  s3:
    'Mostrar o custo também em outra moeda? O dólar fica sempre. ' +
    'No próximo passo você escolhe a taxa: uma fixa que você digita ou a taxa diária do BCE (opcional). ' +
    'Escolha uma ou digite outro código (ex. JPY) em Other.',
  s3usd: 'Só USD',
  s4: cur =>
    `Taxa para ${cur}: buscar todo dia a taxa de referência do Banco Central Europeu (opcional: uma pequena requisição à internet por dia para ecb.europa.eu, nada sobre você é enviado), ou digitar uma taxa fixa em Other (ex. 0.92).`,
  s4skip: 'Pular, só USD',
  s4live: 'Taxa diária do BCE (internet)',
  ecbDaily: 'taxa diária do BCE',
  done: 'Tokenomics está configurado.',
  rate: 'Taxa',
  noRate: cur => `No momento não há taxa do BCE para ${cur} (não está na lista do BCE ou não há internet). Até lá aparece só USD; Tokenomics tenta de novo amanhã.`,
  shows: 'Mostra',
  currency: 'Moeda',
  usdOnly: 'só USD',
  outro: 'Altere quando quiser com /tokenomics-setup. /tokenomics-explain explica o custo.',
  cancelled: 'Configuração cancelada. Nada foi alterado.',
  s5: "Avisar quando a sessão ficar cara? O custo fica amarelo △ no primeiro valor e vermelho ▲ no segundo (em USD). Escolha a sugestão ou digite seus dois valores em Other (ex. \"5/20\").",
  s5none: "Sem aviso",
  s6: "Mostrar um aviso curto quando um limite passar de 75 %? Uma vez por limite e período, para notar sem olhar a barra.",
  costWarn: "Aviso custo",
  alerts: "Aviso limite",
  s7: "Mostrar seu limite semanal do Fable após o nome do modelo? Ex.: \"Fable 5.2 · 7d limit 42%\", só enquanto você usa o Fable. Opcional: o Claude Code não repassa esse limite aos plugins, então o Tokenomics o pede à Anthropic, os mesmos números do /usage. No máximo cerca de uma requisição a cada 5 minutos, só enquanto o Fable é o modelo, com seu login do Claude (o Tokenomics nunca vê seu token). Nada sobre seu trabalho é enviado.",
  fableLimit: "Limite Fable",
  names: { cost: 'custo', limits: 'limites', context: 'contexto', model: 'modelo', repo: 'projeto + git', duration: 'duração', resets: 'reinícios', lines: 'linhas alteradas', today: "total do dia", perline: "custo por linha" },
}

export const LANGS: Lang[] = [
  { code: 'en', endonym: 'English', aliases: ['english', 'englisch', 'en', 'eng', 'anglais', 'inglés', 'ingles', 'inglese', 'angielski', 'engels', 'inglês'], stop: ['the', 'and', 'is', 'you', 'it', 'to', 'of', 'that', 'this', 'what', 'please', 'with', 'can', 'not'], t: EN },
  { code: 'de', endonym: 'Deutsch', aliases: ['deutsch', 'german', 'de', 'ger', 'allemand', 'alemán', 'aleman', 'tedesco', 'niemiecki', 'duits', 'alemão'], stop: ['und', 'ist', 'nicht', 'das', 'die', 'der', 'ich', 'du', 'es', 'ein', 'eine', 'mit', 'auch', 'aber', 'bitte', 'noch', 'wie', 'wenn', 'dann', 'oder', 'mal', 'jetzt'], t: DE },
  { code: 'fr', endonym: 'Français', aliases: ['français', 'francais', 'french', 'französisch', 'fr', 'francés', 'frances', 'francese', 'francuski', 'frans', 'francês'], stop: ['le', 'la', 'les', 'est', 'et', 'je', 'vous', 'pas', 'une', 'des', 'que', 'pour', 'avec', 'mais', 'merci', "c'est"], t: FR },
  { code: 'es', endonym: 'Español', aliases: ['español', 'espanol', 'spanish', 'spanisch', 'es', 'castellano', 'espagnol', 'spagnolo', 'hiszpański', 'spaans', 'espanhol'], stop: ['el', 'los', 'las', 'es', 'y', 'que', 'por', 'con', 'una', 'pero', 'gracias', 'para', 'muy', 'está', 'esto'], t: ES },
  { code: 'it', endonym: 'Italiano', aliases: ['italiano', 'italian', 'italienisch', 'it', 'italien', 'włoski', 'italiaans'], stop: ['il', 'lo', 'gli', 'è', 'e', 'che', 'non', 'per', 'una', 'con', 'ma', 'grazie', 'sono', 'questo', 'anche'], t: IT },
  { code: 'pl', endonym: 'Polski', aliases: ['polski', 'polish', 'polnisch', 'pl', 'polonais', 'polaco', 'polacco', 'pools', 'polonês'], stop: ['i', 'nie', 'jest', 'to', 'się', 'na', 'że', 'w', 'z', 'jak', 'ale', 'dziękuję', 'proszę', 'czy', 'tak'], t: PL },
  { code: 'nl', endonym: 'Nederlands', aliases: ['nederlands', 'dutch', 'niederländisch', 'holländisch', 'nl', 'néerlandais', 'neerlandés', 'olandese', 'niderlandzki', 'holandês', 'vlaams'], stop: ['de', 'het', 'een', 'en', 'is', 'niet', 'ik', 'je', 'dat', 'van', 'maar', 'ook', 'wel', 'dank', 'graag'], t: NL },
  { code: 'pt', endonym: 'Português', aliases: ['português', 'portugues', 'portuguese', 'portugiesisch', 'pt', 'portugais', 'portugués', 'portoghese', 'portugalski', 'portugees', 'brasileiro'], stop: ['o', 'os', 'as', 'é', 'e', 'que', 'não', 'para', 'com', 'uma', 'mas', 'obrigado', 'você', 'isso', 'muito'], t: PT },
]

export const ENGLISH = LANGS[0]

export function byCode(code: string | undefined): Lang {
  return LANGS.find(l => l.code === code) ?? ENGLISH
}

/** "Deutsch", "german", " GERMAN ", "Deutsch (detected)" -> the language; null if unknown. */
export function parseLanguage(input: string): Lang | null {
  const s = input.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^\p{L}' -]/gu, ' ').trim()
  if (!s) return null
  for (const l of LANGS) if (l.aliases.includes(s)) return l
  for (const word of s.split(/\s+/)) for (const l of LANGS) if (l.aliases.includes(word)) return l
  return null
}

/** Guess the language of earlier messages by frequent words; null when unsure. */
export function detectLanguage(texts: readonly string[]): Lang | null {
  const words = texts.join(' ').toLowerCase().match(/[\p{L}']+/gu) ?? []
  if (words.length < 3) return null
  let best: Lang | null = null
  let bestScore = 0
  for (const l of LANGS) {
    const set = new Set(l.stop)
    let score = 0
    for (const w of words) if (set.has(w)) score++
    if (score > bestScore) {
      bestScore = score
      best = l
    }
  }
  return bestScore >= 2 ? best : null
}
