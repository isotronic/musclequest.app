import type { PrivacyContent } from "./types";

const support = `<a href="mailto:support@musclequest.app">support@musclequest.app</a>`;
const coachMail = `<a href="mailto:coach@musclequest.app">coach@musclequest.app</a>`;
const ext = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

export const privacy: PrivacyContent = {
  meta: {
    title: "Datenschutzerklärung | MuscleQuest",
    description: "Wer MuscleQuest betreibt, welche Daten die App, die Website und MuscleQuest Coach verarbeiten, warum, wie lange, und welche Rechte Sie haben.",
  },
  title: "Datenschutzerklärung",
  updated: "Stand: 7. Dezember 2026",
  contentsLabel: "Inhalt",
  intro: [
    "Diese Erklärung beschreibt, welche personenbezogenen Daten <strong>MuscleQuest</strong> verarbeitet, warum, auf welcher Rechtsgrundlage und wie lange, und welche Rechte Sie haben. Sie gilt für die MuscleQuest-App, diese Website und MuscleQuest Coach, die Web-App für Trainer.",
    "MuscleQuest funktioniert ohne Konto. Ihre Trainingsdaten werden auf Ihrem Handy gespeichert und verlassen es nur, wenn Sie sie sichern, mit Freunden teilen oder sich mit einem Trainer verbinden.",
  ],
  sections: [
    {
      id: "controller",
      title: "1. Wer wir sind",
      blocks: [
        {
          kind: "p",
          html: "MuscleQuest wird von Joseph Bouqdib betrieben. Er ist der Verantwortliche für die in dieser Erklärung beschriebenen personenbezogenen Daten, außer wo Abschnitt 5 die Organisation eines Trainers als Verantwortliche nennt.",
        },
        { kind: "p", html: "Joseph Bouqdib<br />Apt 106, 1 Espalier Gardens<br />London NW6 2DQ<br />Vereinigtes Königreich" },
        { kind: "p", html: `E-Mail: ${support}` },
        {
          kind: "p",
          html: "Wir haben unseren Sitz im Vereinigten Königreich, daher gelten die UK General Data Protection Regulation (UK GDPR) und der Data Protection Act 2018. Da wir MuscleQuest Menschen in der Europäischen Union anbieten, gilt für deren Daten auch die Datenschutz-Grundverordnung (DSGVO). Beide nummerieren ihre Artikel gleich; \"Art.\" in dieser Erklärung bezieht sich auf beide.",
        },
        {
          kind: "p",
          html: `Wir haben keinen Datenschutzbeauftragten benannt, weil das Gesetz für einen Dienst dieser Größe keinen verlangt. Fragen zu Ihren Daten richten Sie bitte an ${support}.`,
        },
      ],
    },
    {
      id: "purposes",
      aliases: ["information", "use"],
      title: "2. Was wir verarbeiten und warum, mit Rechtsgrundlage",
      blocks: [
        {
          kind: "p",
          html: "Die Tabelle nennt jede Verarbeitung, ihren Zweck und ihre Rechtsgrundlage. Wo die Grundlage unser berechtigtes Interesse ist (Art. 6 Abs. 1 lit. f), nennt die Spalte \"Warum\" dieses Interesse. Die Einzelheiten folgen unter der Tabelle und in den Abschnitten, auf die sie verweist.",
        },
        {
          kind: "table",
          caption: "Verarbeitungen, Zwecke und Rechtsgrundlagen",
          head: ["Was wir verarbeiten", "Warum", "Rechtsgrundlage"],
          rows: [
            [
              "Nutzung der App ohne Konto: Nichts, was Sie eingeben, verlässt Ihr Handy. Wenn die App Updates, Übungsanimationen und App-Konfiguration herunterlädt, erhalten Expo und Cloudflare Ihre IP-Adresse, Plattform und App-Version.",
              "Um die App, ihre Updates und ihre Übungsanimationen bereitzustellen.",
              "Art. 6 Abs. 1 lit. b: Bereitstellung der App, die Sie nutzen.",
            ],
            [
              "Zählung der App-Starts nach Plattform und App-Version (Expo).",
              "Unser Interesse zu wissen, welche App-Versionen genutzt werden, um sie zu korrigieren und auslaufen zu lassen.",
              "Art. 6 Abs. 1 lit. f",
            ],
            [
              "Ihr Konto: Name, E-Mail-Adresse, Profilfoto, Passwort-Hash, Anmelde- und Zurücksetzungscodes.",
              "Um Ihr Konto anzulegen und Sie anzumelden.",
              "Art. 6 Abs. 1 lit. b",
            ],
            ["Sicherungen Ihrer Trainingsdaten.", "Um Ihre Daten auf diesem oder einem neuen Handy wiederherzustellen.", "Art. 6 Abs. 1 lit. b"],
            [
              "Freunde: Anzeigename, Profilfoto, ein Hash Ihrer E-Mail-Adresse, Freundschaftsanfragen und Freundschaften; die Pläne, Trainings, eigenen Übungen, Trainingshistorie und Kraftfortschritte, die Sie teilen.",
              "Um Freunde zu finden und mit ihnen zu teilen, was Sie wählen (<a href=\"#friends\">Abschnitt 4</a>).",
              "Art. 6 Abs. 1 lit. b",
            ],
            [
              "Körpermaße, die Sie mit Freunden teilen, sowie die Körpermaße, das Übungsfeedback, die Erholungsbewertungen und Trainingsnotizen, die Sie mit einem Trainer teilen.",
              "Um sie mit den Menschen zu teilen, die Sie wählen (<a href=\"#health\">Abschnitt 3</a>).",
              "Art. 6 Abs. 1 lit. a mit Art. 9 Abs. 2 lit. a: Ihre ausdrückliche Einwilligung, die Sie durch das Einschalten des Teilens in der App und auf dem Einwilligungsbildschirm für das Coaching geben.",
            ],
            [
              "Training mit einem Trainer: die Verbindung, Ihr Anzeigename, die Trainings und eigenen Übungen, die Sie teilen, Ihre Zeitzone und die Änderungen, die Sie vorschlagen.",
              "Um Sie mit Ihrem Trainer zu verbinden und Ihr Training mit ihm zu teilen (<a href=\"#coaching\">Abschnitt 5</a>).",
              "Art. 6 Abs. 1 lit. b; für Gesundheitsdaten Ihre Einwilligung wie in der Zeile darüber.",
            ],
            [
              "Trainerkonten in MuscleQuest Coach.",
              "Um Trainern ihr Konto und ihre Organisation bereitzustellen (<a href=\"#trainers\">Abschnitt 6</a>).",
              "Art. 6 Abs. 1 lit. b; Sicherheitsprotokolle und Fehlerberichte Art. 6 Abs. 1 lit. f.",
            ],
            [
              "Zugangsanfragen für MuscleQuest Coach.",
              "Um die Anfrage zu prüfen und den Zugang einzurichten (<a href=\"#coach-access\">Abschnitt 7</a>).",
              "Art. 6 Abs. 1 lit. b",
            ],
            [
              "E-Mails, die Sie uns senden: Ihre Adresse, Ihre Nachricht und, aus der App, die App- und Systemversion.",
              "Um Ihnen zu antworten.",
              "Art. 6 Abs. 1 lit. b, wenn es um Ihr Konto oder die App geht; Art. 6 Abs. 1 lit. f bei allgemeinen Fragen, unser Interesse, sie zu beantworten.",
            ],
            [
              "Beiträge und Stimmen auf unserem Ideen-Board.",
              "Unser Interesse zu erfahren, welche Funktionen Sie sich wünschen.",
              "Art. 6 Abs. 1 lit. f",
            ],
            [
              "Bewertungen und Rezensionen bei Google Play oder im App Store.",
              "Unser Interesse, Feedback zu lesen und zu beantworten.",
              "Art. 6 Abs. 1 lit. f",
            ],
            [
              "Absturzberichte, Fehlerberichte und Leistungsdaten (Bugsnag, Expo).",
              "Unser Interesse, Fehler zu finden und zu beheben und die App schnell zu halten.",
              "Art. 6 Abs. 1 lit. f",
            ],
            [
              "Sicherheit: Begrenzungen für Freundschaftsanfragen, E-Mail-Suchen, Einladungscodes und Uploads; Schutz der Anmeldung; die Bot-Prüfung im Zugangsformular für Coaches (Cloudflare Turnstile).",
              "Unser Interesse, den Dienst und seine Nutzer vor Missbrauch zu schützen.",
              "Art. 6 Abs. 1 lit. f",
            ],
            [
              "Besuche dieser Website (Cloudflare Web Analytics).",
              "Unser Interesse, Besuche zu zählen, ohne jemanden zu verfolgen.",
              "Art. 6 Abs. 1 lit. f",
            ],
            [
              "Löschen Ihres Kontos in der App.",
              "Um Ihr Konto und seine Daten auf Ihren Wunsch zu entfernen.",
              "Art. 6 Abs. 1 lit. b",
            ],
            [
              "Bearbeitung eines Antrags auf Löschung oder eines anderen Antrags zu Ihren Rechten sowie der Nachweis, dass wir ihn bearbeitet haben.",
              "Um Ihren Antrag auszuführen und das nachweisen zu können.",
              "Art. 6 Abs. 1 lit. c: unsere rechtliche Pflicht, Anträge zu Ihren Rechten zu beantworten.",
            ],
            [
              "Unterlagen, die wir für mögliche Rechtsansprüche aufbewahren.",
              "Um rechtliche Pflichten zu erfüllen und Rechtsansprüche geltend zu machen oder abzuwehren.",
              "Art. 6 Abs. 1 lit. c oder Art. 6 Abs. 1 lit. f",
            ],
          ],
        },
        {
          kind: "p",
          html: "Wo wir uns auf einen Vertrag stützen (Art. 6 Abs. 1 lit. b), können wir die jeweilige Funktion ohne die Daten nicht anbieten. MuscleQuest trifft über Sie keine automatisierten Entscheidungen mit rechtlicher oder ähnlich erheblicher Wirkung.",
        },
        { kind: "h3", id: "account", html: "Ihr Konto" },
        {
          kind: "p",
          html: "Ein Konto ist freiwillig. Sie können sich mit Google anmelden, mit Apple, sobald MuscleQuest auf dem iPhone erhältlich ist (<a href=\"#ios\">Abschnitt 13</a>), oder mit Ihrer E-Mail-Adresse und einem Passwort. Bei Google erhalten wir Ihren Namen, Ihre E-Mail-Adresse und Ihr Profilfoto aus Ihrem Google-Konto. Bei E-Mail speichern wir Ihre E-Mail-Adresse, den Anzeigenamen, den Sie eingeben, und Ihr Passwort, das nur als sicherer Hash gespeichert wird, nie in lesbarer Form. Um ein neues Konto zu bestätigen oder ein Passwort zurückzusetzen, senden wir einen 6-stelligen Code an Ihre E-Mail-Adresse.",
        },
        { kind: "h3", id: "on-your-phone", html: "Ihre Trainingsdaten auf Ihrem Handy" },
        {
          kind: "p",
          html: "Ihre Trainings, Pläne, Einstellungen und Körpermaße werden auf Ihrem Handy gespeichert. Sie verlassen es nur, wenn Sie eine Sicherung anlegen, sie mit Freunden teilen oder sich mit einem Trainer verbinden. Während Sie trainieren, kann die App Ihre aktuelle Übung, Ihren Satz und den Pausen-Countdown in einer Benachrichtigung zeigen, die auf dem Sperrbildschirm sichtbar ist. Unter Android können Sie das in den Einstellungen unter \"Training und Pausentimer\" ausschalten (\"Training auf dem Sperrbildschirm zeigen\").",
        },
        { kind: "h3", id: "backups", html: "Sicherungen" },
        {
          kind: "p",
          html: "Wenn Sie Ihre Trainingsdaten sichern, wird die Sicherung in Supabase Storage in der EU (Irland) gespeichert und ist nur für Ihr Konto lesbar. Wir verwenden sie nur, um Ihre Daten auf Ihren Wunsch wiederherzustellen.",
        },
        { kind: "h3", id: "messages", html: "Nachrichten an uns, das Ideen-Board und Bewertungen" },
        {
          kind: "ul",
          items: [
            "<strong>E-Mail</strong>: Wenn Sie uns schreiben, zum Beispiel mit \"E-Mail an den Entwickler\" in der App, erhalten wir Ihre E-Mail-Adresse und Ihre Nachricht. Die App fügt eine Zeile mit der App-Version und der Systemversion Ihres Handys (Android oder iOS) hinzu, damit wir besser antworten können; Ihr Konto und Trainingsdaten fügt sie nicht hinzu. Wir verwenden Ihre E-Mail nur, um Ihnen zu antworten.",
            "<strong>Ideen-Board</strong>: \"Neue Funktionen anfragen oder abstimmen\" in der App öffnet unser Board unter musclequest.fider.io, betrieben von Fider. Was Sie dort veröffentlichen, und der Name, unter dem Sie es tun, ist auf dem Board öffentlich; Fider speichert außerdem die E-Mail-Adresse, mit der Sie sich beim Board anmelden.",
            "<strong>Bewertungen</strong>: Wenn Sie <strong>MuscleQuest</strong> aus der App bewerten, gehen die Bewertung und eine etwaige Rezension an Google Play oder den App Store, zu den Bedingungen von Google oder Apple. Wir sehen sie so, wie der Store sie Entwicklern zeigt.",
          ],
        },
        { kind: "h3", id: "diagnostics", html: "Diagnose" },
        {
          kind: "p",
          html: "Um Fehler zu finden und zu beheben, sendet die App Fehlerberichte und Leistungsdaten an Bugsnag (SmartBear) sowie Absturzberichte, Startzeiten und unbehandelte Fehler an EAS Observe (Expo). Expo zählt außerdem App-Starts nach Plattform und App-Version. Diese Berichte können enthalten:",
        },
        {
          kind: "ul",
          items: [
            "Geräte- oder andere Kennungen, etwa eine Kennung der App-Installation, Gerätekennungen und IP-Adressen",
            "technische Daten, etwa Gerätemodell, Betriebssystem, Sprache, App-Version, Anzahl der App-Starts, aufgerufene Bildschirme sowie Adressen und Dauer von Netzwerkanfragen",
            "Diagnose- und Absturzdaten, etwa Absturzprotokolle, Fehlermeldungen, Stacktraces und die Startleistung der App",
          ],
        },
        {
          kind: "p",
          html: "Sie können mit Ihrem Gerät oder Ihrer App-Installation verknüpft sein, damit wir einen Fehler untersuchen können. Sie enthalten keine Trainingsdaten, und die App fügt ihnen weder Ihren Namen noch Ihre E-Mail-Adresse hinzu.",
        },
        { kind: "h3", id: "app-stores", html: "App-Stores" },
        {
          kind: "p",
          html: "<strong>MuscleQuest</strong> wird über Google Play und später über den App Store vertrieben. Google und Apple wickeln Downloads, Updates aus dem Store und Store-Bewertungen nach ihren eigenen Datenschutzerklärungen ab und geben uns Statistiken über Installationen. Wenn Sie auf Ihrem Handy zugestimmt haben, Diagnosedaten mit App-Entwicklern zu teilen, geben sie uns möglicherweise auch Absturzberichte, ohne Ihren Namen oder Ihre Kontaktdaten.",
        },
        { kind: "h3", id: "security", html: "Sicherheit" },
        {
          kind: "p",
          html: "Wir schützen Ihre Daten mit technischen und organisatorischen Maßnahmen: Verbindungen sind verschlüsselt, Zugriffsregeln beschränken jeden gespeicherten Eintrag auf Sie und, bei geteilten Daten, auf Ihre Freunde oder die Organisation Ihres Trainers, Passwörter werden nur als Hash gespeichert, und unsere Datenbanksicherungen sind verschlüsselt. Kein Weg, Daten über das Internet zu senden oder zu speichern, ist vollkommen sicher; absolute Sicherheit können wir daher nicht garantieren.",
        },
        { kind: "h3", id: "not-done", html: "Was wir nicht tun" },
        {
          kind: "p",
          html: "MuscleQuest verwendet <strong>nicht</strong> die Werbe-ID, verfolgt Sie <strong>nicht</strong> über Apps oder Websites anderer Unternehmen hinweg, verwendet Ihre Daten <strong>nicht</strong> für Werbung und verkauft Ihre personenbezogenen Daten <strong>nicht</strong>. Wir geben Daten an Behörden nur heraus, wo das Gesetz es verlangt oder auf ein gültiges rechtliches Verfahren hin.",
        },
      ],
    },
    {
      id: "health",
      title: "3. Gesundheitsdaten",
      blocks: [
        {
          kind: "p",
          html: "Körpergewicht, Körperfett, Körperumfänge, Ihre Bewertungen von Anstrengung und Erholung und die Notizen, die Sie zu einem Training schreiben, können Gesundheitsdaten sein (Art. 9). Sie bleiben auf Ihrem Handy, solange Sie sie nicht teilen.",
        },
        {
          kind: "p",
          html: "Sie teilen sie nur durch Ihre eigene Entscheidung: indem Sie das Teilen von Körpermaßen mit Freunden einschalten oder indem Sie auf dem Einwilligungsbildschirm zustimmen, wenn Sie sich mit einem Trainer verbinden. Diese Entscheidung ist Ihre ausdrückliche Einwilligung (Art. 9 Abs. 2 lit. a). Sie können sie jederzeit in der App widerrufen, indem Sie die Kategorie ausschalten, das Teilen pausieren oder sich von Ihrem Trainer trennen (<a href=\"#coaching\">Abschnitt 5</a>). Der Widerruf berührt nicht, was vorher geteilt wurde, und bereits geteilte Daten bleiben, bis Sie sie entfernen oder ihre Löschung verlangen.",
        },
      ],
    },
    {
      id: "friends",
      aliases: ["sharing"],
      title: "4. Teilen mit Freunden",
      blocks: [
        {
          kind: "p",
          html: "Freunde und Teilen sind freiwillig und setzen ein Konto voraus. Ihr Anzeigename und Ihr Profilfoto sind für Ihre Freunde sichtbar, für Personen, die nach Ihrer genauen E-Mail-Adresse suchen (nur Konten mit bestätigter E-Mail-Adresse sind auffindbar), und für alle, denen Sie eine Freundschaftsanfrage senden oder von denen Sie eine erhalten. Ihre E-Mail-Adresse wird mit Ihrem Konto gespeichert, andere Nutzer sehen sie nie. Ein Einweg-Hash davon ermöglicht es Personen, die Ihre genaue Adresse bereits kennen, Sie zu finden.",
        },
        {
          kind: "p",
          html: "Pläne, Trainings, eigene Übungen, Trainingshistorie, Körpermaße und Kraftfortschritte werden nur geteilt, wenn Sie das Teilen für diese Kategorie in der App einschalten, oder für einen einzelnen Plan oder ein einzelnes Training, und nur mit Ihren Freunden.",
        },
        {
          kind: "p",
          html: "Um Missbrauch zu verhindern, ist die Zahl der Freundschaftsanfragen und E-Mail-Suchen pro Stunde begrenzt, und eine abgelehnte Anfrage kann 30 Tage lang nicht erneut gesendet werden.",
        },
      ],
    },
    {
      id: "coaching",
      title: "5. Training mit einem Trainer",
      blocks: [
        {
          kind: "p",
          html: "Sie können <strong>MuscleQuest</strong> mit einem Trainer verbinden. Das ist freiwillig und setzt ein Konto voraus. Wenn Sie den Code eines Trainers eingeben, sieht die Organisation des Trainers Ihren Anzeigenamen und dass Sie sich verbunden haben. Aus Ihrem Training wird nichts geteilt, bis Sie auf dem Einwilligungsbildschirm in der App zustimmen.",
        },
        { kind: "p", html: "Sobald Sie zustimmen, sendet die App Folgendes an die Organisation des Trainers:" },
        {
          kind: "ul",
          items: [
            "Ihren Anzeigenamen, den die Organisation schon seit der Eingabe des Codes hat",
            "jedes Training, das Sie abschließen, auch Trainings aus Ihren eigenen Plänen und schnelle Trainings",
            "die eigenen Übungen, die in diesen Trainings vorkommen",
            "Ihre Körpermaße, Ihr Übungsfeedback und Ihre Erholungsbewertungen",
            "Ihre Trainingsnotizen",
            "Ihre Zeitzone",
            "die Änderungen und Übungsauswahlen, die Sie Ihrem Trainer vorschlagen",
          ],
        },
        {
          kind: "p",
          html: "Das Teilen beginnt am Tag der Verbindung oder ab einem früheren Datum, das Sie wählen oder dem Sie später zustimmen. Diese Daten werden bei Supabase in der EU (Irland) gespeichert, wie Konten und Sicherungen.",
        },
        {
          kind: "p",
          html: "Die Organisation des Trainers ist Verantwortliche für ihre Kopie dieser Daten; wir speichern und verarbeiten sie in ihrem Auftrag auf Grundlage eines Auftragsverarbeitungsvertrags. Ihre Trainer können Einträge in Ihrer Historie korrigieren, und jede Korrektur wird protokolliert. Sie können private Notizen über Sie führen, die Sie nicht sehen, und wenn sie einen Vorschlag annehmen (zum Beispiel mehr oder weniger Sätze), ändert sich der Plan, den sie Ihnen gegeben haben, entsprechend. Nachdem Sie sich getrennt haben, behält die Organisation ihre Kopie nach ihren eigenen Regeln, bis Sie ihre Löschung verlangen.",
        },
        {
          kind: "p",
          html: "Ein Trainer kann in MuscleQuest Coach auch Daten zu Kunden führen, die die App nicht nutzen (Papierkunden): einen Namen, eine Zeitzone, Pläne und die Trainings, die der Trainer von den ausgedruckten Trainingsbögen des Kunden abtippt. Für diese Daten ist die Organisation Verantwortliche und muss diese Kunden darüber informieren; wir verarbeiten sie in ihrem Auftrag.",
        },
        { kind: "p", html: "Sie behalten die Kontrolle:" },
        {
          kind: "ul",
          items: [
            "<strong>Teilen pausieren</strong>: Öffnen Sie \"Dein Trainer\" auf der Startseite oder im Tab \"Du\" (den Bildschirm \"Teilen mit deinem Trainer\") und schalten Sie \"Teilen pausieren\" ein. Während der Pause wird nichts gesendet. Ihre Trainings bleiben auf Ihrem Handy und werden gesendet, wenn Sie fortsetzen.",
            "<strong>Ihren Trainer um Löschung Ihrer Daten bitten</strong>: Wählen Sie auf demselben Bildschirm \"Deinen Trainer um Löschung deiner Daten bitten\". Damit stellen Sie einen Löschantrag für die Trainingsdaten, die die Organisation Ihres Trainers über Sie hat. Die Daten können erst gelöscht werden, wenn die Verbindung beendet ist; trennen Sie sich also auch, wenn Sie die Löschung wünschen. Wir löschen sie innerhalb von 30 Tagen nach Ihrem Antrag oder nach dem Ende der Verbindung, wenn dieses später liegt.",
            "<strong>Trennen</strong>: Wählen Sie auf demselben Bildschirm \"Von deinem Trainer trennen\". Damit endet jedes Teilen. Daten, die die Organisation Ihres Trainers bereits hat, bleiben bei ihr, bis Sie ihre Löschung verlangen.",
            "<strong>Frühere Trainer</strong>: Öffnen Sie in den Einstellungen \"Profil und Konto\" und dann \"Frühere Trainer\". Dort sehen Sie die Trainer, mit denen Sie verbunden waren, und können für jeden \"Löschung anfragen\" wählen. Damit stellen Sie denselben Löschantrag, und wir löschen die Daten innerhalb von 30 Tagen.",
            "<strong>Konto löschen</strong>: Wenn Sie Ihr <strong>MuscleQuest</strong>-Konto löschen, enden alle Verbindungen, und ein Löschantrag wird automatisch gestellt, auch für Trainer, mit denen Sie früher verbunden waren. Wir löschen die Daten innerhalb von 30 Tagen.",
          ],
        },
        {
          kind: "p",
          html: "Nach einer Löschung behält die Organisation nur einen Eintrag, dass ein Kunde verbunden war, ohne Ihren Namen, die Verknüpfung mit Ihrem Konto oder Ihre Einwilligung; den Einladungscode, den Sie verwendet haben, ohne die Verknüpfung mit Ihnen; und den Löschantrag selbst (seine Daten und eine etwaige Notiz Ihres Trainers). Gelöschte Daten verschwinden innerhalb von 30 Tagen aus unseren verschlüsselten Datenbanksicherungen, wenn ältere Sicherungen gelöscht werden; das gilt auch für jede Kopie einer Sicherung, die wir außerhalb des Sicherungsrechners aufbewahren und die wir nach demselben Zeitplan von Hand löschen.",
        },
      ],
    },
    {
      id: "trainers",
      title: "6. Trainer, die MuscleQuest Coach nutzen",
      blocks: [
        {
          kind: "p",
          html: "MuscleQuest Coach (coach.musclequest.app) ist die Web-App, in der Trainer das Training ihrer Kunden planen und verfolgen. Für die eigenen Daten der Trainer sind wir Verantwortliche. Wir verarbeiten:",
        },
        {
          kind: "ul",
          items: [
            "Ihr Konto: Name, E-Mail-Adresse und, wenn Sie sich mit E-Mail anmelden, Ihr Passwort als sicherer Hash; wenn Sie sich mit Google anmelden, Name, E-Mail-Adresse und Profilfoto aus Ihrem Google-Konto",
            "Ihre Mitgliedschaft und Rolle in Ihrer Organisation, die Einladungscodes, die Sie erstellen, und Ihre Einstellungen, etwa das Farbschema",
            "wann der Inhaber Ihrer Organisation die Coach-Bedingungen und den Auftragsverarbeitungsvertrag akzeptiert hat, und in welcher Fassung",
            "Anmelde- und Sicherheitsprotokolle unseres Anmeldedienstes (Supabase Auth), etwa der Zeitpunkt einer Anmeldung und die IP-Adresse",
            "das Protokoll Ihrer Arbeit: Korrekturen an den Einträgen eines Kunden und Entscheidungen über seine Vorschläge werden mit Ihrem Konto als Urheber gespeichert",
            "Fehlerberichte aus der Web-App (Bugsnag), mit der Seite und den technischen Einzelheiten des Fehlers, nie mit Ihren Anfrage-Headern, Cookies oder Abfrageparametern",
          ],
        },
        {
          kind: "p",
          html: "Wenn Ihr Zugang freigegeben ist, senden wir Ihnen über Resend eine Willkommens-E-Mail. Die Web-App setzt nur die Cookies, die sie zum Funktionieren braucht: Ihre Anmeldesitzung, Ihre aktive Organisation, Ihr Farbschema und, während Sie ein Konto anlegen, eine Markierung für die noch nicht abgeschlossene Registrierung. Ein Foto eines ausgefüllten Trainingsbogens wird in Ihrem Browser gelesen und nie hochgeladen.",
        },
        {
          kind: "p",
          html: "Rechtsgrundlage: Art. 6 Abs. 1 lit. b für das Konto und den Dienst, Art. 6 Abs. 1 lit. f für Sicherheitsprotokolle und Fehlerberichte (unser Interesse an einem sicheren, funktionierenden Dienst). Ihr Konto wird aufbewahrt, bis Sie oder Ihre Organisation uns um seine Löschung bitten. Das Protokoll Ihrer Korrekturen gehört zu den Kundenakten Ihrer Organisation; sie ist dafür Verantwortliche, und wir bewahren es in ihrem Auftrag so lange auf wie den Eintrag, zu dem es gehört. Die Daten Ihrer Kunden gehören Ihrer Organisation und werden von uns in ihrem Auftrag nach dem Auftragsverarbeitungsvertrag und seiner Aufbewahrungserklärung verarbeitet.",
        },
      ],
    },
    {
      id: "coach-access",
      title: "7. Zugang zu MuscleQuest Coach anfragen",
      blocks: [
        {
          kind: "p",
          html: "Solange MuscleQuest Coach in der Pilotphase ist, fragen Trainer den Zugang über das Formular auf <a href=\"/de/coach/\">musclequest.app/de/coach</a> an. Dieser Abschnitt betrifft dieses Formular. Sobald Sie einen Zugang haben, gilt <a href=\"#trainers\">Abschnitt 6</a>.",
        },
        { kind: "p", html: "<strong>Was wir erheben.</strong> Wenn Sie das Formular senden, speichern wir:" },
        {
          kind: "ul",
          items: [
            "Ihren Namen und Ihre E-Mail-Adresse",
            "Ihre Antworten auf drei Fragen: wie Sie coachen (im Studio, online oder beides), wie viele Kunden Sie ungefähr haben und welche Handys Ihre Kunden überwiegend nutzen",
            "Ihre Nachricht, wenn Sie eine schreiben",
            "die Kampagne, aus der der Besuch kam, wenn Sie über einen unserer Kurzlinks gekommen sind (zum Beispiel <code>musclequest.app/go/flyer</code>), gespeichert als kurze Bezeichnung wie \"flyer\"",
            "die Sprache der Seite, die Sie verwendet haben (Englisch oder Deutsch)",
          ],
        },
        { kind: "p", html: "Wir speichern außerdem, wann die Anfrage eingegangen ist, und, sobald wir sie bearbeitet haben, ihren Status und unsere Notizen dazu." },
        {
          kind: "p",
          html: "<strong>Warum.</strong> Wir verwenden diese Angaben nur, um Ihre Anfrage zu prüfen, Ihre Organisation und Ihren Zugang einzurichten und Sie dazu zu kontaktieren. Die Kampagnenbezeichnung zeigt uns, welche Flyer oder Anzeigen Trainer erreichen; sie wird mit Ihrer Anfrage gespeichert und nicht verwendet, um Sie zu verfolgen. Wir verwenden die Angaben nicht für Werbung und verkaufen sie nicht.",
        },
        {
          kind: "p",
          html: "<strong>Rechtsgrundlage.</strong> Sie senden das Formular, um bei uns Zugang anzufragen; wir verarbeiten die Angaben also zur Durchführung vorvertraglicher Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b).",
        },
        {
          kind: "p",
          html: `<strong>Wie lange wir sie aufbewahren.</strong> Wir bewahren Ihre Anfrage auf, bis wir sie bearbeitet haben (Sie haben einen Zugang, oder wir haben Ihnen mitgeteilt, dass wir noch keinen Zugang anbieten können), und danach 12 Monate, damit wir Fragen dazu beantworten können und Sie nicht zweimal fragen. Danach löschen wir sie. Wenn wir Ihre Anfrage annehmen, speichern wir die Freigabe für Ihre E-Mail-Adresse, damit Ihre Organisation und Ihr Zugang eingerichtet werden, wenn Sie sich zum ersten Mal mit dieser Adresse anmelden; für Ihr Konto gilt dann <a href="#trainers">Abschnitt 6</a>, und die Anfrage selbst wird trotzdem am Ende dieser Frist gelöscht. Sie können die Löschung Ihrer Anfrage jederzeit unter ${coachMail} verlangen.`,
        },
        { kind: "p", html: "<strong>Wer sie verarbeitet.</strong>" },
        {
          kind: "ul",
          items: [
            "<strong>Supabase</strong> (Supabase Inc.) speichert die Anfrage in unserer Datenbank in der EU (Irland). Dort lesen wir die Anfragen.",
            "<strong>Cloudflare</strong> (Cloudflare, Inc.) betreibt die Coach-App, die das Formular empfängt, kann außerdem über Cloudflare Email Sending eine E-Mail mit den Angaben jeder Anfrage an unser eigenes Postfach senden, wenn das eingerichtet ist, schützt das Formular mit Cloudflare Turnstile vor Bots und zählt Seitenbesuche mit Cloudflare Web Analytics.",
          ],
        },
        { kind: "p", html: "Nur wir lesen Ihre Anfrage." },
        {
          kind: "p",
          html: `<strong>Bot-Schutz (Cloudflare Turnstile).</strong> Das Formular verwendet Cloudflare Turnstile, um zu prüfen, dass ein Mensch und kein Bot es sendet. Turnstile wird erst geladen, wenn Sie sich dem Formular nähern (wenn es etwa einen Bildschirm entfernt ist) oder es zu benutzen beginnen, und nicht für Besucher, die das nicht tun. Dann führt es in Ihrem Browser eine Prüfung aus und sendet Cloudflare technische Informationen über Ihren Browser und Ihr Gerät, etwa Ihre IP-Adresse, Browsertyp und -version sowie Signale aus der Nutzung der Seite. Wir erhalten diese Informationen nicht, sondern nur das Ergebnis bestanden oder nicht bestanden. Cloudflare verarbeitet sie, um die Bot-Prüfung bereitzustellen und zu verbessern, wie im ${ext("https://www.cloudflare.com/turnstile-privacy-policy/", "Turnstile-Datenschutzzusatz von Cloudflare")} beschrieben. Wir stützen uns auf unser berechtigtes Interesse, das Formular frei von Spam und Missbrauch zu halten (Art. 6 Abs. 1 lit. f).`,
        },
        {
          kind: "p",
          html: "<strong>Seitenbesuche.</strong> Wie auf dem Rest dieser Website zählt Cloudflare Web Analytics die Besuche der Coach-Seite und jedes Kampagnen-Kurzlinks, ohne Cookies (<a href=\"#website\">Abschnitt 12</a>).",
        },
        {
          kind: "p",
          html: `<strong>Ihre Rechte.</strong> Die Rechte in <a href="#rights">Abschnitt 10</a> gelten auch für Ihre Zugangsanfrage. Um sie einzusehen, zu berichtigen oder löschen zu lassen, schreiben Sie an ${coachMail}.`,
        },
      ],
    },
    {
      id: "processors",
      aliases: ["third-parties", "transfer"],
      title: "8. Dienstleister und Übermittlungen",
      blocks: [
        {
          kind: "p",
          html: "Diese Dienstleister verarbeiten Daten für uns. Wer in unserem Auftrag handelt, tut das nach seinen Bedingungen zur Auftragsverarbeitung. Google, Apple und Fider handeln für ihre eigenen Dienste außerdem nach ihren eigenen Datenschutzerklärungen.",
        },
        {
          kind: "table",
          caption: "Dienstleister, Zweck, Ort und Garantie für die Übermittlung",
          head: ["Dienstleister", "Wofür", "Wo", "Garantie"],
          rows: [
            [
              "Supabase Inc. (USA)",
              "Konten und Anmeldung, Sicherungen, Freunde und geteilte Daten, Coaching-Daten, Daten von MuscleQuest Coach und Zugangsanfragen.",
              "Gespeichert in der EU (Irland).",
              "Daten in der EU gespeichert. Zugriff von außerhalb des Vereinigten Königreichs und der EU: Standardvertragsklauseln mit dem britischen Zusatz.",
            ],
            [
              "Cloudflare, Inc. (USA)",
              "Übungsanimationen und App-Konfiguration, diese Website und ihre Besuchszählung, die Web-App MuscleQuest Coach, die Bot-Prüfung im Coach-Formular und die E-Mail, die wir zu jeder Zugangsanfrage erhalten.",
              "Weltweites Netzwerk von Cloudflare.",
              "Standardvertragsklauseln mit dem britischen Zusatz (UK Addendum).",
            ],
            [
              "Resend, Inc. (USA)",
              "Versand der Anmelde- und Zurücksetzungscodes und der Willkommens-E-Mail an freigegebene Trainer.",
              "USA",
              "Standardvertragsklauseln mit dem britischen Zusatz.",
            ],
            [
              "SmartBear Software Inc. (Bugsnag, USA)",
              "Fehlerberichte und Leistungsdaten aus der App und aus MuscleQuest Coach.",
              "USA",
              "Standardvertragsklauseln mit dem britischen Zusatz.",
            ],
            [
              "650 Industries, Inc. (Expo, USA)",
              "App-Updates, Zählung der App-Starts, Absturzberichte und Startleistung (EAS Update, EAS Insights, EAS Observe).",
              "USA",
              "Standardvertragsklauseln mit dem britischen Zusatz.",
            ],
            [
              "Formspree, Inc. (USA)",
              "Das Formular zur Kontolöschung auf dieser Website.",
              "USA",
              "Standardvertragsklauseln mit dem britischen Zusatz.",
            ],
            [
              "Fider",
              "Unser Ideen-Board unter musclequest.fider.io, wenn Sie es nutzen.",
              "Wie in der Datenschutzerklärung von Fider angegeben.",
              "Die eigenen Bedingungen von Fider.",
            ],
            [
              "Google (Google LLC, USA, und Google Ireland Ltd)",
              "Anmeldung mit Google; Google Play, das die App vertreibt und uns Installationsstatistiken und Absturzberichte gibt.",
              "EU und USA",
              "Die eigenen Garantien von Google nach seiner Datenschutzerklärung.",
            ],
            [
              "Apple (Apple Inc., USA, und verbundene Unternehmen)",
              "Mit Apple anmelden und der App Store, sobald MuscleQuest auf dem iPhone erhältlich ist.",
              "EU und USA",
              "Die eigenen Garantien von Apple nach seiner Datenschutzerklärung.",
            ],
          ],
        },
        {
          kind: "p",
          html: "Wir haben unseren Sitz im Vereinigten Königreich. Daten aus der EU erhalten wir auf Grundlage des Angemessenheitsbeschlusses der Europäischen Kommission für das Vereinigte Königreich, und Daten, die wir in der EU speichern, sind durch die britischen Angemessenheitsregelungen für den Europäischen Wirtschaftsraum abgedeckt. Wo ein Dienstleister Daten in den USA oder anderswo außerhalb des Vereinigten Königreichs und der EU verarbeitet, stützt sich die Übermittlung auf die Garantie in der Tabelle: die Standardvertragsklauseln der Europäischen Kommission, für britische Daten mit dem UK International Data Transfer Addendum, oder das EU-US Data Privacy Framework, wo der Dienstleister danach zertifiziert ist. Eine Kopie der Garantie erhalten Sie auf Anfrage unter der Adresse in <a href=\"#contact\">Abschnitt 15</a>.",
        },
        {
          kind: "p",
          html: `Weitere Informationen finden Sie in den Datenschutzerklärungen von ${ext("https://supabase.com/privacy", "Supabase")}, ${ext("https://www.cloudflare.com/privacypolicy/", "Cloudflare")}, ${ext("https://resend.com/legal/privacy-policy", "Resend")}, ${ext("https://docs.bugsnag.com/platforms/android/playstore-privacy/", "Bugsnag")}, ${ext("https://expo.dev/privacy", "Expo")}, ${ext("https://formspree.io/legal/privacy-policy/", "Formspree")}, ${ext("https://www.fider.io/legal/privacy", "Fider")}, ${ext("https://policies.google.com/privacy", "Google")} und ${ext("https://www.apple.com/legal/privacy/", "Apple")}.`,
        },
        { kind: "h3", id: "firebase", html: "Versionen vor 2.0 (Google Firebase)" },
        {
          kind: "p",
          html: "Versionen von MuscleQuest vor 2.0 nutzten Google Firebase für Konten, Sicherungen, geteilte Daten, Nutzungsanalysen und Absturzberichte. Version 2.0 hat Konten, Sicherungen und geteilte Daten ohne Ihr Zutun zu Supabase verschoben, und die Versionen 1.6 und 1.7 fordern Sie jetzt zum Update auf. Ältere Versionen nutzen Firebase weiter, bis Sie aktualisieren, und für kurze Zeit kopieren wir, was sie speichern, weiter zu Supabase. Danach werden die Daten in Firebase gesperrt, sodass keine App sie lesen oder ändern kann, und nur noch als Sicherheitskopie aufbewahrt, bis unser Supabase-Projekt eigene automatische Sicherungen hat; dann werden sie gelöscht. Wenn Sie Ihr Konto löschen, löschen wir Ihre Daten auch aus dieser Kopie.",
        },
      ],
    },
    {
      id: "retention",
      title: "9. Wie lange wir Daten aufbewahren",
      blocks: [
        {
          kind: "ul",
          items: [
            "<strong>Daten auf Ihrem Handy</strong>: bis Sie sie in der App löschen oder die App deinstallieren. Wir erhalten sie nie, außer Sie sichern oder teilen sie.",
            "<strong>Ihr Konto und Profil</strong>: bis Sie Ihr Konto löschen. Wenn Sie Ihr Konto in der App löschen (<a href=\"/de/delete-account/\">Konto löschen</a>), werden Ihr Konto, Ihr Profil, Ihre Freundschaften, geteilte Daten und Sicherungen sofort entfernt. Sie entscheiden, ob die Trainingsdaten auf Ihrem Handy bleiben. Wenn Sie die App nicht nutzen können, dauert es mit dem Formular auf dieser Seite bis zu 30 Tage.",
            "<strong>Sicherungen</strong>: bis Sie Ihr Konto löschen. Sicherungsdateien, die ein gelöschtes Konto hinterlassen hat, werden innerhalb von etwa einem Tag automatisch entfernt.",
            "<strong>Geteilte Daten</strong>: bis Sie sie in der App entfernen oder Ihr Konto löschen. Wenn Sie das Teilen für eine Kategorie ausschalten, werden ihre Einträge nicht mehr automatisch geteilt, bereits Geteiltes bleibt aber; dafür gibt es \"Alle geteilten Daten löschen\" in der App. Kopien, die Freunde bereits in ihre eigene Bibliothek übernommen haben, bleiben auf deren Geräten.",
            "<strong>Abgelehnte Freundschaftsanfragen</strong>: der Eintrag, der eine neue Anfrage sperrt, wird nach den 30 Tagen gelöscht.",
            "<strong>Begrenzungen von Anfragen</strong>: die Zähler hinter den Begrenzungen für Einladungscodes und Uploads enthalten nur eine Konto-ID und eine Zahl und werden innerhalb von zwei Tagen gelöscht.",
            "<strong>Mit einem Trainer geteilte Daten</strong>: von der Organisation des Trainers für die Dauer der Betreuung plus 3 Jahre aufbewahrt, sofern sie nichts anderes entscheidet, oder bis Sie ihre Löschung verlangen; wir löschen sie innerhalb von 30 Tagen nach Ihrem Antrag und wenn die Organisation uns darum bittet oder ihr Konto schließt (<a href=\"#coaching\">Abschnitt 5</a>).",
            "<strong>Trainerkonten</strong>: bis Sie oder Ihre Organisation uns um ihre Löschung bitten (<a href=\"#trainers\">Abschnitt 6</a>).",
            "<strong>Zugangsanfragen für MuscleQuest Coach</strong>: 12 Monate, nachdem wir sie bearbeitet haben (<a href=\"#coach-access\">Abschnitt 7</a>).",
            "<strong>E-Mails und Löschanträge</strong>: 2 Jahre nach der letzten Nachricht der Unterhaltung, damit wir Rückfragen beantworten und die Bearbeitung eines Antrags nachweisen können.",
            "<strong>Diagnose</strong>: Fehlerberichte und Diagnosedaten, die bereits an Bugsnag und Expo gesendet wurden, werden für die Aufbewahrungsfrist unseres Tarifs beim jeweiligen Anbieter aufbewahrt und dann von ihm gelöscht. Sie werden nicht entfernt, wenn Sie Ihr Konto löschen.",
            "<strong>Datenbanksicherungen</strong>: Wir bewahren verschlüsselte Sicherungen unserer Datenbank und unseres Sicherungsspeichers bis zu 30 Tage auf, um nach einem technischen Ausfall wiederherstellen zu können. Wenn Sie Ihr Konto löschen oder Daten gelöscht werden, die ein Trainer über Sie hatte, verschwinden diese Daten innerhalb von 30 Tagen aus diesen Sicherungen, wenn ältere Sicherungen gelöscht werden. Das gilt auch für jede Kopie einer Sicherung, die wir außerhalb des Sicherungsrechners aufbewahren und die wir nach demselben Zeitplan von Hand löschen.",
          ],
        },
        {
          kind: "p",
          html: "Sobald MuscleQuest auf dem iPhone erhältlich ist: Wenn Sie sich mit Apple angemeldet haben, bittet die Kontolöschung Apple außerdem, den Zugriff von MuscleQuest auf Ihre Apple-ID zu widerrufen (<a href=\"#ios\">Abschnitt 13</a>). Wenn Sie mit einem Trainer verbunden waren, beantragt die Kontolöschung außerdem die Löschung der Daten, die die Organisation Ihres Trainers hat (<a href=\"#coaching\">Abschnitt 5</a>).",
        },
      ],
    },
    {
      id: "rights",
      title: "10. Ihre Rechte",
      blocks: [
        { kind: "p", html: "Sie haben das Recht:" },
        {
          kind: "ul",
          items: [
            "<strong>Auskunft</strong> über die personenbezogenen Daten zu erhalten, die wir über Sie haben, und eine Kopie davon (Art. 15)",
            "unrichtige Daten <strong>berichtigen</strong> zu lassen (Art. 16)",
            "Ihre Daten <strong>löschen</strong> zu lassen (Art. 17)",
            "die Verarbeitung Ihrer Daten <strong>einschränken</strong> zu lassen (Art. 18)",
            "Ihre Daten in einem übertragbaren Format zu erhalten oder an einen anderen Anbieter übermitteln zu lassen (<strong>Datenübertragbarkeit</strong>, Art. 20)",
            "Ihre <strong>Einwilligung</strong> jederzeit zu <strong>widerrufen</strong>, ohne dass dies die Verarbeitung vor dem Widerruf berührt (Art. 7 Abs. 3)",
            "keiner ausschließlich automatisierten Entscheidung unterworfen zu werden (Art. 22); MuscleQuest trifft keine solchen Entscheidungen",
          ],
        },
        {
          kind: "p",
          html: "<strong>Widerspruchsrecht (Art. 21).</strong> Wo wir Ihre Daten auf Grundlage unserer berechtigten Interessen verarbeiten (Art. 6 Abs. 1 lit. f), haben Sie das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit zu widersprechen. Wir hören dann auf, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder brauchen die Daten zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.",
        },
        {
          kind: "p",
          html: `<strong>So nutzen Sie Ihre Rechte.</strong> Vieles davon können Sie in der App selbst tun: Ihre Trainingsdaten exportieren (Einstellungen, \"Daten und Sicherung\", \"Trainingsdaten exportieren\"), geteilte Daten löschen, das Teilen mit einem Trainer pausieren oder beenden und Ihr Konto löschen. Für alles andere schreiben Sie an ${support}. Wir antworten innerhalb eines Monats und bitten Sie gegebenenfalls zu bestätigen, dass das Konto Ihnen gehört.`,
        },
        {
          kind: "p",
          html: `<strong>Beschwerden.</strong> Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren. Für uns zuständig ist das britische Information Commissioner's Office (ICO), ${ext("https://ico.org.uk/make-a-complaint/", "ico.org.uk/make-a-complaint")}. Wenn Sie in der Europäischen Union leben, können Sie sich auch bei der Datenschutzbehörde an Ihrem Wohnort beschweren (${ext("https://www.edpb.europa.eu/about-edpb/our-members_en", "Liste der EU-Behörden")}). Wir freuen uns, wenn Sie sich zuerst an uns wenden, damit wir versuchen können, die Sache zu klären.`,
        },
      ],
    },
    {
      id: "children",
      title: "11. Kinder",
      blocks: [
        {
          kind: "p",
          html: `MuscleQuest richtet sich an Menschen ab 16 Jahren. Wenn Sie unter 16 sind, legen Sie bitte kein Konto an, teilen Sie nichts mit Freunden und verbinden Sie sich nicht mit einem Trainer. Wenn wir erfahren, dass ein Konto jemandem unter 16 gehört, löschen wir es. Wenn Sie als Elternteil annehmen, dass Ihr Kind uns Daten gegeben hat, schreiben Sie an ${support}.`,
        },
      ],
    },
    {
      id: "website",
      title: "12. Diese Website",
      blocks: [
        {
          kind: "ul",
          items: [
            "<strong>Hosting</strong>: Diese Website wird von Cloudflare ausgeliefert. Um eine Seite auszuliefern, verarbeitet Cloudflare Ihre IP-Adresse und die technischen Angaben, die Ihr Browser sendet.",
            "<strong>Besuchszählung</strong>: Cloudflare Web Analytics zählt Seitenaufrufe. Es verwendet keine Cookies und verfolgt Sie nicht über Websites hinweg. Es verarbeitet Ihre IP-Adresse, während die Seite lädt, speichert sie aber nicht als Kennung für Sie.",
            "<strong>Formular zur Kontolöschung</strong>: Wenn Sie das Formular auf der <a href=\"/de/delete-account/\">Seite zur Kontolöschung</a> verwenden, werden der Name, die E-Mail-Adresse und die Nachricht, die Sie eingeben, sowie die Sprache der Seite über Formspree an uns gesendet, damit wir Ihren Antrag bearbeiten können.",
            "<strong>Zugangsformular für Coaches</strong>: Cloudflare Turnstile, die Bot-Prüfung im Formular auf der Coach-Seite, wird erst geladen, wenn Sie sich dem Formular nähern oder es zu benutzen beginnen (<a href=\"#coach-access\">Abschnitt 7</a>).",
            "<strong>Cookies</strong>: Diese Website setzt keine eigenen Cookies.",
          ],
        },
      ],
    },
    {
      id: "ios",
      title: "13. iPhone",
      blocks: [
        {
          kind: "p",
          html: "MuscleQuest ist noch nicht für das iPhone erhältlich. Sobald es das ist, gilt zusätzlich Folgendes:",
        },
        {
          kind: "ul",
          items: [
            "<strong>Mit Apple anmelden</strong>: Wir erhalten den Namen und die E-Mail-Adresse, die Sie freigeben. Apple sendet den Namen nur bei der ersten Anmeldung, und wenn Sie \"E-Mail-Adresse verbergen\" wählen, erhalten wir statt Ihrer echten Adresse eine Weiterleitungsadresse von Apple (endet auf @privaterelay.appleid.com). Freunde können Sie dann nur über diese Weiterleitungsadresse finden.",
            "<strong>Konto löschen</strong>: Wenn Sie sich mit Apple angemeldet haben, bittet die App Sie, noch einmal bei Apple zu bestätigen, und bittet Apple dann, den Zugriff von MuscleQuest auf Ihre Apple-ID zu widerrufen. Sie können \"Mit Apple anmelden\" für MuscleQuest auch jederzeit in den Apple-ID-Einstellungen Ihres iPhones beenden.",
            "<strong>App Store</strong>: Apple vertreibt die App, wickelt Downloads, Updates und Bewertungen nach seiner eigenen Datenschutzerklärung ab und gibt uns Installationsstatistiken und, wenn Sie dem Teilen von Diagnosedaten mit App-Entwicklern zugestimmt haben, Absturzberichte.",
            "<strong>Werbe-ID</strong>: MuscleQuest verwendet nicht die Werbe-ID (IDFA) und verfolgt Sie nicht.",
            "<strong>Sperrbildschirm</strong>: Der Sperrbildschirm zeigt den Pausenalarm, und die Vorschau von Mitteilungen steuern Sie in den Einstellungen des iPhones.",
          ],
        },
      ],
    },
    {
      id: "changes",
      title: "14. Änderungen dieser Erklärung",
      blocks: [
        {
          kind: "p",
          html: "Wir aktualisieren diese Erklärung, wenn sich MuscleQuest oder das Recht ändert, und ändern das Datum oben. Wenn eine Änderung Ihre Einwilligung braucht, zum Beispiel um neue Arten von Daten mit einem Trainer zu teilen, fragen wir Sie vorher in der App danach.",
        },
      ],
    },
    {
      id: "contact",
      aliases: ["contact-us"],
      title: "15. Kontakt",
      blocks: [
        {
          kind: "p",
          html: `Bei Fragen zu dieser Erklärung oder Ihren Daten schreiben Sie an ${support} oder per Post an Joseph Bouqdib, Apt 106, 1 Espalier Gardens, London NW6 2DQ, Vereinigtes Königreich. Für Zugangsanfragen zu MuscleQuest Coach schreiben Sie an ${coachMail}.`,
        },
      ],
    },
  ],
};
