// Die deutsche Fassung von intro.en.ts: du, und die Begriffe der deutschen App. Für den Owner zum Prüfen.
import type { PlanIntro } from "./types";

export const intros: Record<string, PlanIntro> = {
  "beginner-growth-3-days": {
    intro:
      "Für Einsteiger, die mit der Langhantel Muskeln aufbauen wollen. An drei Ganzkörper-Tagen pro Woche trainierst du Kniebeuge, Bankdrücken, Kreuzheben, Schulterdrücken, Rudern und Klimmzüge, in Sätzen von 6 bis 12 Wiederholungen.",
  },
  "classic-5x5": {
    intro:
      "Das klassische Kraftprogramm für Einsteiger. Zwei kurze Langhantel-Trainings wechseln sich an drei Tagen pro Woche ab: 5 Sätze mit 5 Wiederholungen bei Kniebeuge, Drücken und Rudern und ein schwerer Satz mit 5 Wiederholungen beim Kreuzheben.",
  },
  "bodyweight-basics-3-days": {
    intro:
      "Für Einsteiger, die zu Hause ohne Geräte trainieren. Drei kurze Tage bauen Liegestütze, Kniebeugen und Rudern auf, und für das Rudern brauchst du nur einen stabilen Tisch.",
  },
  "2-day-full-body": {
    intro:
      "Für eine volle Woche, in der du zweimal trainieren kannst. Jedes Training deckt den ganzen Körper ab, mit schweren Grundübungen und ein paar Zusatzübungen.",
  },
  "3-day-full-body": {
    intro:
      "Für Sportler, die bereit für längere Trainings sind und dreimal pro Woche den ganzen Körper trainieren wollen. Jedes Training verbindet ein paar schwere Langhantelübungen mit Zusatzübungen, dazwischen liegt jeweils ein Ruhetag.",
  },
  "bodyweight-3-days": {
    intro:
      "Für Sportler mit etwas Erfahrung, die zu Hause trainieren. Drei Tage pro Woche decken Drücken, Beine und Ziehen mit anspruchsvolleren Körpergewichtsübungen ab; für die Zieh- und Dip-Tage brauchst du eine Klimmzugstange und Barren.",
    equipment: "Klimmzugstange und Barren",
  },
  "4-day-upper-lower-split": {
    intro:
      "Für Sportler mit etwas Erfahrung, die in den großen Übungen stärker werden wollen. Vier Tage pro Woche wechseln sich Oberkörper und Unterkörper ab, so trainierst du jede Körperhälfte zweimal.",
  },
  "dumbbell-only-4-days": {
    intro:
      "Zum Training zu Hause oder im Studio nur mit Kurzhanteln. Vier Tage pro Woche decken Brust und Trizeps, Rücken und Bizeps, Beine und dann Schultern und Arme ab; an den Drücktagen hilft eine Bank.",
    equipment: "Kurzhanteln und eine Bank",
  },
  "5-day-bro-split": {
    intro:
      "Für Sportler mit etwas Erfahrung, die sich gern jeden Tag auf einen Bereich konzentrieren. Fünf Tage pro Woche decken Brust, Rücken, Schultern, Arme und Beine je einmal ab.",
  },
  "5-day-push-pull-legs": {
    intro:
      "Für Sportler mit etwas Erfahrung, die in fünf Tagen Muskeln aufbauen wollen. Zuerst kommen Drücken, Ziehen und Beine, dann runden ein Oberkörper- und ein Unterkörpertag die Woche ab.",
  },
  "6-day-push-pull-legs": {
    intro:
      "Für erfahrene Sportler, die sechsmal pro Woche trainieren können. Drücken, Ziehen und Beine kommen je zweimal vor, beim zweiten Mal mit einem anderen Training.",
  },
};
