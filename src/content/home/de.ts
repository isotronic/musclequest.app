import type { HomeContent } from "./types";

// Button and screen names match the app's German UI (locales/de/messages.po in the app repo).
// FAQ link hrefs are English paths; the Faq component prefixes them.
export const home: HomeContent = {
  meta: {
    title: "MuscleQuest: kostenloser Trainingstracker für Android",
    description: "Kostenloser Trainingstracker für Android: Trainings planen, Sätze erfassen, Fortschritt verfolgen. Funktioniert offline, ohne Werbung, ohne Konto.",
  },
  hero: {
    titleLead: "Der Trainings\u00ADtracker, der wirklich kostenlos ist.",
    titleAccent: "Ohne Werbung. Ohne Abo. Ohne Konto.",
    lede: "Dein Training bleibt auf deinem Handy und läuft offline in jedem Studio, mit allen Funktionen kostenlos.",
    platformNote: "Heute für Android. iPhone ist geplant.",
    screenshotAlt: "MuscleQuest-Startseite: drei von vier Trainingstagen in dieser Woche erledigt, das heutige Training Unterkörper 2 mit Start-Button und Deine Lifts mit ihren Steigerungen",
    stat: { value: "3 von 4", label: "diese Woche", done: 3, total: 4 },
  },
  features: {
    intro: { title: "Gemacht für den nächsten Satz", text: "Schnell erfassen, Fortschritt sehen, Daten auf deinem Handy." },
    blocks: [
      {
        id: "logging",
        title: "Ein Satz, ein Tippen",
        text: "Die Sätze sind mit den Werten vom letzten Mal vorausgefüllt und Aufwärmsätze füllen sich selbst, meistens tippst du also nur auf Satz abschließen. Starte aus deinem Plan, einem gespeicherten Training oder mit einem Schnelltraining.",
        bullets: ["Dein aktueller Satz und der Pausen-Countdown auf dem Sperrbildschirm, mit Überspringen und +15 s", "Wiederholungen, Gewicht, Zeit, Distanz oder Übungen mit Unterstützung", "Ein Scheibenrechner für die Scheiben, die du wirklich hast"],
        loop: "log-set",
        loopText: "Bankdrücken Satz 2, vorausgefüllt mit 100 kg × 8 vom letzten Mal. Ein Tippen auf Satz abschließen startet den Pausen-Countdown.",
      },
      {
        id: "progression",
        title: "Wissen, wann mehr Gewicht drin ist",
        text: "Schalte Gewichtsvorschläge ein und sag MuscleQuest, wie sich jede Übung angefühlt hat: Die App schlägt vor, wann du Gewicht oder Wiederholungen erhöhen kannst und wann du besser kürzertrittst. Ohne dein OK ändert sich nichts.",
        bullets: ["Ein PR-Abzeichen, sobald du deine Bestleistung schlägst", "Dein geschätztes Maximalgewicht (1RM) als Kurve für jede Hantelübung", "Ein sanfter Wiedereinstieg nach einer Pause und Deload-Wochen, in denen die Vorschläge pausieren"],
        loop: "pr-chart",
        loopText: "Bankdrücken Satz 2, 102,5 kg × 8, bekommt ein PR-Abzeichen. Dann der beste PR aller Zeiten und das Diagramm des geschätzten 1RM.",
      },
    ],
  },
  privacy: {
    title: "Deine Daten bleiben deine",
    statement: "Keine Werbung, keine Werbe-ID, kein Konto nötig. Dein Training liegt auf deinem Handy, und du kannst es jederzeit exportieren.",
    stats: [{ value: "0", label: "Werbung" }, { value: "0", label: "Werbe-IDs" }, { value: "0", label: "Konten nötig" }],
    items: [
      { title: "Funktioniert offline", text: "Alles liegt auf deinem Handy und funktioniert ohne Verbindung." },
      { title: "Sicherungen in deiner Hand", text: "Anmelden nur für Cloud-Sicherungen, und beim Handywechsel stellst du alles wieder her." },
      { title: "Jederzeit exportieren", text: "Deine Trainings und Körpermaße als CSV oder JSON." },
      { title: "Jederzeit löschen", text: "Konto und Cloud-Daten löschst du in den Einstellungen, wann du willst." },
    ],
  },
  founder: {
    title: "Warum kostenlos?",
    text: "Ich bin Joseph. Ich entwickle MuscleQuest allein und trainiere selbst jede Woche damit. Der Betrieb kostet wenig, weil dein Training auf deinem Handy bleibt und Trainer für die Coaching-Werkzeuge zahlen. Deshalb gibt es nichts zu verkaufen: keine Werbung, keine Daten, kein Abo.",
    link: "Jede Neuerung seit 2024",
  },
  more: {
    title: "Mehr in der App",
    tiles: [
      {
        id: "plans",
        href: "/plans/",
        cta: "Alle 11 Pläne ansehen →",
        title: "Ein Plan für die Tage, die du hast",
        text: "Starte mit einem von elf fertigen Plänen für 2 bis 6 Tage pro Woche, auch mit Körpergewicht oder nur Kurzhanteln, oder stell dir aus über 1.200 Übungen deinen eigenen zusammen.",
        size: "large",
        screenshot: "plan",
        screenshotAlt: "Planeditor für einen 4-Tage-Split aus Ober- und Unterkörper, mit Sätzen, Wiederholungsbereichen und Aufwärmsätzen für jede Übung und einem Supersatz",
      },
      { id: "stats", title: "Statistiken, die du selbst anordnest", text: "Volumen, Trainings-Split, Sätze pro Muskel und jeder Trainingstag auf einen Blick, dazu Wochen- und Monatsrückblicke zum Teilen.", size: "large", screenshot: "stats", screenshotAlt: "Statistik-Bildschirm mit Wochenrückblick, Lifts mit dem Verlauf des Einer-Wiederholungs-Maximums für Bankdrücken, Kniebeuge und rumänisches Kreuzheben und aktuellen Rekorden" },
      { id: "measurements", title: "Mehr messen als die Hantel", text: "Körpergewicht, Körperfett, Umfänge oder eigene Messwerte, jeder mit seinem Diagramm.", size: "large", screenshot: "measurements", screenshotAlt: "Messwerte-Bildschirm mit einem Körpergewichts-Diagramm über 90 Tage, von 84,6 auf 82,5 kg fallend, und dem Eingabeformular für Körpergewicht, Körperfett, Taille und Hüfte" },
      { id: "friends", title: "Trainiere mit Freunden", text: "Sieh, was Freunde teilen, und übernimm ihre Pläne. Was du teilst, wählst du selbst.", size: "large", screenshot: "friendProfile", screenshotAlt: "Ein Freundesprofil mit 23 Rekorden, 45 Trainings und 1 geteilten Eintrag, dazu eine Liste der neuesten Kraftrekorde" },
      { id: "coaching", link: { label: "Du bist Trainer? MuscleQuest Coach ansehen", href: "/coach/?src=home" }, title: "Trainiere mit deinem Trainer", text: "Mit dem Code deines Trainers landet sein Plan in der App, mit seinen Hinweisen zu jeder Übung. Deine Einheiten sieht er, sobald du zustimmst.", size: "large", screenshot: "coachPlan", screenshotAlt: "Ein Plan vom Trainer: Strength Block, Woche 1 von 4, mit dem Hinweis, dass der Trainer ihn verwaltet, den Trainings Upper und Lower und einer Schaltfläche Start Upper" },
      { id: "gym-floor", title: "Gemacht für den Kraftraum", text: "Funktioniert ohne Empfang, im Kellergym, in der Garage oder im Park. Ein Tippen pro Satz, und der Pausen-Countdown steht auf dem Sperrbildschirm.", size: "wide" },
      { id: "exercises", title: "Über 1.200 Übungen", text: "Animierte Demos und eine Suche, die RDL, OHP und Tippfehler versteht.", size: "small" },
      { id: "reminders", title: "Trainings\u00ADerinnerungen", text: "An den Trainingstagen deines Plans, mit dem Namen des Trainings.", size: "small" },
      { id: "languages", title: "Vier Sprachen", text: "Deutsch, English, Español und Français, dazu kg oder lbs.", size: "wide" },
      { id: "accessible", title: "Barrierefrei", text: "TalkBack, große Schrift, vorgelesene Diagramm\u00ADzusammen\u00ADfassungen und reduzierte Bewegung.", size: "wide" },
    ],
  },
  faq: {
    title: "Fragen",
    items: [
      { question: "Ist MuscleQuest kostenlos?", answer: "Ja. Alle Funktionen sind kostenlos, ohne Werbung und ohne Abo." },
      { question: "Funktioniert die App offline?", answer: "Ja. Deine Pläne, Trainings und Statistiken liegen auf deinem Handy, deshalb funktioniert alles ohne Verbindung. Internet brauchst du nur zum Anmelden, Sichern und Wiederherstellen, für Freunde und zum Teilen mit deinem Trainer. Übungsanimationen werden beim ersten Öffnen geladen, außer du tippst unter Du, Einstellungen, Daten und Sicherung auf Alle Übungsanimationen herunterladen." },
      { question: "Brauche ich ein Konto?", answer: "Nein. Du kannst die Anmeldung überspringen und jede Trainingsfunktion nutzen. Mit einer Anmeldung über Google oder mit E-Mail und Passwort kommen Cloud-Sicherungen, Freunde und das Training mit einem Trainer dazu." },
      { question: "Wie funktionieren Sicherungen?", answer: "Melde dich an, öffne Du, Einstellungen, Daten und Sicherung und tippe auf Jetzt sichern. Eine Sicherung, die unterwegs abbricht, ersetzt nie deine letzte funktionierende, und die App erinnert dich, wenn deine letzte Sicherung älter als 30 Tage ist und du seitdem trainiert hast. Auf einem neuen Handy meldest du dich mit demselben Konto an und tippst auf Wiederherstellen." },
      { question: "Gibt es eine iPhone-Version?", answer: "Noch nicht. MuscleQuest gibt es heute für Android, eine iOS-Version ist geplant." },
      { question: "Welche Sprachen unterstützt die App?", answer: "Deutsch, Englisch, Spanisch und Französisch." },
      { question: "Wie exportiere oder lösche ich meine Daten?", answer: "Öffne Du, dann Einstellungen, dann Daten und Sicherung, um deine Trainings und Körpermaße als CSV oder JSON zu exportieren. Wenn du angemeldet bist, entfernt Konto löschen unter Profil und Konto dein Konto, dein Profil, deine Freundschaften, geteilte Daten und Cloud-Sicherungen und bittet jeden Trainer, mit dem du verbunden warst, deine Daten zu löschen. Du kannst die Löschung auch im Web beantragen.", link: { label: "Löschung beantragen", href: "/delete-account/" } },
      { question: "Wo bekomme ich Hilfe?", answer: "Die Anleitung erklärt jede Funktion. Wenn du nicht weiterkommst, schreib an support@musclequest.app.", link: { label: "Zur Anleitung", href: "/help/" } },
    ],
  },
  download: {
    title: "Deine nächste Bestleistung beginnt hier",
    text: "Kostenlos bei Google Play. Ohne Werbung, ohne Abo, ohne Konto, und die App funktioniert offline.",
    imageAlt: "Ein Wochenrückblick als Bild zum Teilen: 4 von 4 Trainingstagen, 4 Trainings, 82 Sätze und 49,4 t, 54 % mehr als in der Vorwoche, mit neuen Rekorden beim geschätzten 1RM",
  },
};
