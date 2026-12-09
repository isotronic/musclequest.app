import type { FreeTrackerContent } from "./types";
import { home } from "../home/de";

// Die deutsche Fassung von en.ts: du, und die Begriffe der deutschen App. Für den Owner zum Prüfen.
export const freeTracker: FreeTrackerContent = {
  meta: {
    title: "Kostenloser Trainingstracker ohne Werbung | MuscleQuest",
    description:
      "MuscleQuest ist ein kostenloser Trainingstracker für Android: alle Funktionen gratis, ohne Werbung, Abo oder Konto. Dein Training bleibt auf deinem Handy.",
  },
  hero: {
    title: "Ein kostenloser Trainingstracker ohne Werbung und ohne Konto",
    lede: "MuscleQuest erfasst deine Sätze, führt dich durch deinen Plan und zeigt deinen Fortschritt. Alle Funktionen sind kostenlos, es gibt keine Werbung, und du kannst ohne Registrierung loslegen.",
    platformNote: "Heute für Android. iPhone ist geplant.",
  },
  free: {
    title: "Was bei uns „kostenlos“ heißt",
    points: [
      {
        title: "Alle Funktionen",
        text: "Pläne, Erfassen, Statistiken, Gewichtsvorschläge, Sicherungen und Freunde. Nichts steckt hinter einer Bezahlstufe.",
      },
      { title: "Kein Abo", text: "Es gibt keine Bezahlversion der App und keine Testphase, die abläuft." },
      { title: "Keine Werbung", text: "Keine Banner, keine Videos zwischen den Sätzen und keine Werbe-ID." },
      {
        title: "Kein Konto nötig",
        text: "Überspring die Anmeldung und nutze jede Trainingsfunktion. Anmelden musst du dich nur für Cloud-Sicherungen, Freunde oder einen Trainer.",
      },
    ],
  },
  founder: home.founder,
  features: {
    title: "Was du bekommst",
    items: [
      {
        title: "Schnell erfassen",
        text: "Die Sätze sind mit den Werten vom letzten Mal vorausgefüllt, meistens reicht ein Tippen. Der Pausen-Countdown steht auf dem Sperrbildschirm.",
      },
      {
        title: "Pläne für die Tage, die du hast",
        text: "Elf fertige Pläne für 2 bis 6 Tage pro Woche, oder stell dir aus über 1.200 Übungen mit animierten Demos deinen eigenen zusammen.",
      },
      {
        title: "Vorschläge, wenn du sie willst",
        text: "Schalte Gewichtsvorschläge ein, und MuscleQuest schlägt vor, wann du Gewicht oder Wiederholungen erhöhen kannst. Ohne dein OK ändert sich nichts.",
      },
      {
        title: "Statistiken, die du selbst anordnest",
        text: "Rekorde, dein geschätztes 1RM, Volumen, Sätze pro Muskel und ein Wochenrückblick.",
      },
      {
        title: "Funktioniert offline",
        text: "Alles liegt auf deinem Handy, deshalb funktioniert die App auch im Kellergym ohne Empfang.",
      },
    ],
  },
  privacy: home.privacy,
  faq: {
    title: "Fragen",
    items: [
      {
        question: "Wo ist der Haken?",
        answer:
          "Es gibt keinen. Alle Funktionen sind kostenlos, ohne Werbung und ohne Abo. Der Betrieb kostet wenig, weil dein Training auf deinem Handy bleibt, und Trainer zahlen für die Coaching-Werkzeuge.",
      },
      {
        question: "Brauche ich ein Konto?",
        answer:
          "Nein. Du kannst die Anmeldung überspringen und jede Trainingsfunktion nutzen. Mit einer Anmeldung über Google oder mit E-Mail und Passwort kommen Cloud-Sicherungen, Freunde und das Training mit einem Trainer dazu.",
      },
      {
        question: "Funktioniert die App offline?",
        answer:
          "Ja. Deine Pläne, Trainings und Statistiken liegen auf deinem Handy, deshalb funktioniert alles ohne Verbindung. Internet brauchst du nur zum Anmelden, Sichern und Wiederherstellen, für Freunde und zum Teilen mit deinem Trainer. Übungsanimationen werden beim ersten Öffnen geladen, außer du tippst unter Du, Einstellungen, Daten und Sicherung auf Alle Übungsanimationen herunterladen.",
      },
      { question: "Gibt es die App fürs iPhone?", answer: "Heute für Android. iPhone ist geplant." },
      {
        question: "Kann ich meine Daten mitnehmen?",
        answer:
          "Ja. Öffne Du, dann Einstellungen, dann Daten und Sicherung, um deine Trainings und Körpermaße als CSV oder JSON zu exportieren.",
        link: { label: "Zur Anleitung", href: "/help/" },
      },
    ],
  },
  download: home.download,
};
