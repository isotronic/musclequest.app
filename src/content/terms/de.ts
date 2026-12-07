import type { TermsContent } from "./types";

const support = `<a href="mailto:support@musclequest.app">support@musclequest.app</a>`;

export const terms: TermsContent = {
  meta: {
    title: "Nutzungsbedingungen | MuscleQuest",
    description: "Die Bedingungen für die Nutzung der MuscleQuest-App: der kostenlose Dienst, Ihr Konto, Freunde und Teilen, Haftung und das anwendbare Recht.",
  },
  title: "Nutzungsbedingungen",
  updated: "Stand: 7. Dezember 2026",
  contentsLabel: "Inhalt",
  intro: [
    "Diese Bedingungen gelten, wenn Sie die App <strong>MuscleQuest</strong>, einen Trainingstracker, und die dazugehörigen Funktionen für Konto, Sicherung und Freunde nutzen. Mit der Nutzung der App stimmen Sie ihnen zu. Wenn Sie nicht einverstanden sind, nutzen Sie die App bitte nicht.",
    "MuscleQuest Coach, die Web-App für Trainer, hat eigene Bedingungen für Trainer und ihre Organisationen. Diese Bedingungen sind für Personen, die die App nutzen.",
  ],
  sections: [
    {
      id: "service",
      title: "1. Der Dienst",
      blocks: [
        { kind: "p", html: "MuscleQuest wird betrieben von Joseph Bouqdib, Apt 106, 1 Espalier Gardens, London NW6 2DQ, Vereinigtes Königreich (Einzelheiten im <a href=\"/de/impressum/\">Impressum</a>)." },
        { kind: "p", html: "Die App ist kostenlos. Wir stellen sie so bereit, wie sie ist: Wir bemühen uns, sie am Laufen und fehlerfrei zu halten, versprechen aber nicht, dass sie immer verfügbar oder fehlerfrei ist. Ihre Trainingsdaten werden auf Ihrem Handy gespeichert, die App funktioniert daher auch offline. Konten, Sicherungen, Freunde und Teilen brauchen eine Internetverbindung." },
        { kind: "p", html: "Wir können Funktionen ändern, hinzufügen oder entfernen und die App einstellen, zum Beispiel aus technischen, rechtlichen oder geschäftlichen Gründen. Wenn wir die Konto- und Sicherungsfunktionen einstellen, kündigen wir das vorher in der App oder auf dieser Website an, damit Sie Ihre Daten exportieren können." },
      ],
    },
    {
      id: "medical",
      title: "2. Keine medizinische Beratung",
      blocks: [
        { kind: "p", html: "MuscleQuest ist ein Werkzeug, um Ihr Training aufzuzeichnen und zu planen. Es gibt keine medizinische Beratung und ersetzt keine Ärztin, keinen Arzt, keine Physiotherapie und keinen qualifizierten Trainer." },
        { kind: "p", html: "Sprechen Sie mit einer Ärztin oder einem Arzt, bevor Sie ein Trainingsprogramm beginnen oder ändern, besonders wenn Sie schwanger sind, eine Verletzung oder Erkrankung haben oder lange nicht trainiert haben. Vorschläge wie das nächste Gewicht oder die Anzahl der Sätze sind Schätzungen auf Grundlage dessen, was Sie eingetragen haben. Sie passen am jeweiligen Tag möglicherweise nicht zu Ihnen. Sie entscheiden, was Sie tun, und trainieren auf eigene Verantwortung. Hören Sie auf, wenn etwas wehtut oder sich falsch anfühlt." },
      ],
    },
    {
      id: "age",
      title: "3. Mindestalter",
      blocks: [
        { kind: "p", html: `Sie müssen mindestens 16 Jahre alt sein, um ein Konto anzulegen, mit Freunden zu teilen oder sich mit einem Trainer zu verbinden. Wenn Sie unter 16 sind, legen Sie bitte kein Konto an. Erfahren wir, dass ein Konto einer Person unter 16 gehört, löschen wir es. Wie wir mit Daten von Kindern umgehen, steht in der <a href="/de/datenschutz/#children">Datenschutzerklärung</a>.` },
      ],
    },
    {
      id: "account",
      title: "4. Ihr Konto",
      blocks: [
        { kind: "p", html: "Ein Konto ist freiwillig. Sie können die App auch ohne Konto nutzen." },
        { kind: "ul", items: [
          "Machen Sie beim Anlegen eines Kontos richtige Angaben und geben Sie Ihre Anmeldedaten nicht weiter. Sie sind für das verantwortlich, was unter Ihrem Konto geschieht.",
          "Schreiben Sie uns an " + support + ", wenn Sie vermuten, dass jemand anderes Ihr Konto benutzt hat.",
          "Sie können Ihr <strong>Konto jederzeit löschen</strong>, in der App unter Einstellungen, Profil und Konto, oder mit dem Formular auf der Seite <a href=\"/de/delete-account/\">Konto löschen</a>. Beim Löschen werden Ihr Konto, Ihr Profil, Ihre Freundschaften, geteilte Daten und Sicherungen entfernt. Ob die Trainingsdaten auf Ihrem Handy bleiben, entscheiden Sie.",
          "Wir können ein Konto sperren oder löschen, das gegen diese Bedingungen verstößt (Abschnitt 5) oder von einer Person unter 16 angelegt wurde.",
        ] },
        { kind: "p", html: `Was wir mit Ihren Daten tun, steht in der <a href="/de/datenschutz/">Datenschutzerklärung</a>.` },
      ],
    },
    {
      id: "friends",
      title: "5. Freunde und Teilen",
      blocks: [
        { kind: "p", html: "Freunde und Teilen sind freiwillig. Sie bestimmen, was Sie mit wem teilen. Wenn Sie diese Funktionen nutzen, stimmen Sie Folgendem zu:" },
        { kind: "ul", items: [
          "Teilen oder laden Sie nichts Rechtswidriges, Beleidigendes, Bedrohendes, Diskriminierendes, Sexuelles oder Irreführendes hoch, belästigen Sie niemanden und senden Sie keine unerwünschten Freundschaftsanfragen.",
          "Verwenden Sie einen Anzeigenamen und ein Profilfoto, die Sie nutzen dürfen. Geben Sie sich nicht als jemand anderes aus.",
          "Versuchen Sie nicht, auf Konten oder Daten anderer zuzugreifen, den Dienst zu überlasten oder ihn automatisiert zu nutzen, wenn das nicht vorgesehen ist.",
        ] },
        { kind: "p", html: "Wir können Inhalte entfernen und ein Konto sperren oder löschen, das gegen diese Regeln verstößt, bei schweren Verstößen auch ohne Vorankündigung. Wenn Sie glauben, dass wir uns geirrt haben, schreiben Sie an " + support + "." },
      ],
    },
    {
      id: "content",
      title: "6. Ihre Inhalte",
      blocks: [
        { kind: "p", html: "Ihre Pläne, Trainings, Messwerte, Notizen und anderen Trainingsdaten bleiben Ihre. Wir beanspruchen kein Eigentum daran." },
        { kind: "p", html: "Damit die Funktionen laufen, die Sie nutzen, erlauben Sie uns, Ihre Inhalte zu speichern und dort anzuzeigen, wo Sie sie teilen, zum Beispiel gegenüber Ihren Freunden oder Ihrem Trainer. Die Erlaubnis gilt nur für den Betrieb der App und endet, wenn Sie die Inhalte oder Ihr Konto löschen, abgesehen von der kurzen Zeit, die das Löschen aus Sicherungen braucht (siehe Datenschutzerklärung)." },
      ],
    },
    {
      id: "liability",
      title: "7. Haftung",
      blocks: [
        { kind: "p", html: "Nichts in diesen Bedingungen schränkt unsere Haftung ein, soweit das Gesetz es nicht zulässt. Insbesondere haften wir unbeschränkt für Vorsatz und grobe Fahrlässigkeit, für die Verletzung von Leben, Körper oder Gesundheit und für alles, was gesetzlich nicht beschränkt werden kann; zwingende Verbraucherrechte bleiben unberührt. Das gilt für Verbraucherinnen und Verbraucher in der EU und im Vereinigten Königreich." },
        { kind: "p", html: "Im Übrigen haften wir für die kostenlose App, soweit das Gesetz es zulässt, nur für Schäden aus der Verletzung einer wesentlichen Pflicht (einer Pflicht, auf die Sie sich bei der Nutzung der App verlassen dürfen) und dann nur für den Schaden, der bei Beginn der Nutzung vorhersehbar war. Wir haften nicht für Datenverlust, den Sie durch eine Sicherung hätten vermeiden können, und nicht für Verletzungen, die durch die Art Ihres Trainings entstehen. Wir empfehlen, Ihre Daten regelmäßig zu sichern." },
      ],
    },
    {
      id: "changes",
      title: "8. Änderungen dieser Bedingungen",
      blocks: [
        { kind: "p", html: "Wir können diese Bedingungen ändern, zum Beispiel wenn wir eine Funktion hinzufügen oder sich die Rechtslage ändert. Das Datum oben zeigt, wann sie zuletzt geändert wurden. Wenn eine Änderung für Sie wichtig ist, zum Beispiel eine neue Einschränkung, teilen wir sie Ihnen vor Inkrafttreten auf dieser Website und, wo wir können, in der App oder per E-Mail mit. Wenn Sie mit einer Änderung nicht einverstanden sind, können Sie die App nicht mehr nutzen und Ihr Konto löschen." },
      ],
    },
    {
      id: "law",
      title: "9. Anwendbares Recht und Kontakt",
      blocks: [
        { kind: "p", html: "Auf diese Bedingungen und auf Streitigkeiten darüber ist das Recht von England und Wales anwendbar. Wenn Sie Verbraucherin oder Verbraucher sind, bleibt Ihnen der Schutz der zwingenden Vorschriften des Landes, in dem Sie leben, erhalten, und Sie können Ansprüche auch vor den Gerichten dieses Landes geltend machen, nicht nur in England und Wales." },
        { kind: "p", html: `Fragen zu diesen Bedingungen: ${support}.` },
      ],
    },
  ],
};
