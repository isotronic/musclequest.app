// Die deutsche Fassung von guide.en.ts: du, die Begriffe der deutschen App (Gewichtsvorschläge, Arbeitssätze,
// Wiederholungsbereich) und die deutschen Übungsnamen aus plans.json. Die Regel der App steht in guide.en.ts.
// Für den Owner zum Prüfen.
import type { PlanGuide } from "./types";

const SUGGEST =
  "Wenn du Gewichtsvorschläge einschaltest, schlägt MuscleQuest diesen Schritt vor, sobald deine ersten beiden Arbeitssätze das obere Ende des Bereichs erreichen und sich das Training nicht nach deinem Limit angefühlt hat.";
const SUGGEST_REPS =
  "Wenn du Gewichtsvorschläge einschaltest, schlägt MuscleQuest nach jedem Training das nächste Wiederholungsziel vor.";

export const guides: Record<string, PlanGuide> = {
  "beginner-growth-3-days": {
    progress: `Jede Übung hat einen Wiederholungsbereich, von 6 bis 8 beim Kreuzheben bis 10 bis 12 am dritten Tag. Bleib beim Gewicht und steigere die Wiederholungen, bis deine Arbeitssätze das obere Ende des Bereichs erreichen. Dann legst du den kleinsten Schritt drauf (2,5 kg an der Langhantel) und arbeitest dich vom unteren Ende wieder hoch. ${SUGGEST}`,
    duration:
      "Bleib 8 bis 12 Wochen dabei, oder so lange die Gewichte weiter steigen. Wenn die Hauptübungen ein paar Wochen lang nicht mehr vorankommen oder du einen vierten Trainingstag hast, wechsle zu einem Split.",
    next: "4-day-upper-lower-split",
    swaps: [
      "Kniebeuge: Kurzhantel-Goblet-Squat, oder die Beinpresse, wenn dein Studio eine hat.",
      "Bankdrücken und Rudern vorgebeugt: Kurzhantel-Bankdrücken und Kurzhantel-Rudern vorgebeugt einarmig.",
    ],
  },
  "classic-5x5": {
    progress: `Jede Übung hat 5 Wiederholungen: 5 Sätze bei Kniebeuge, Drücken und Rudern und 1 Satz beim Kreuzheben. Wenn du in jedem Satz alle 5 Wiederholungen schaffst, legst du beim nächsten Mal den kleinsten Schritt drauf (2,5 kg an der Langhantel). Fehlen dir Wiederholungen, bleib beim Gewicht und versuch es erneut. Wenn du Gewichtsvorschläge einschaltest, schlägt MuscleQuest diesen Schritt vor, sobald deine ersten beiden Sätze 5 Wiederholungen erreichen und sich das Training nicht nach deinem Limit angefühlt hat.`,
    duration:
      "Bleib 8 bis 12 Wochen dabei, solange du in den meisten Trainings Gewicht draufpacken kannst. Wenn du mehrere Trainings hintereinander beim selben Gewicht Wiederholungen verfehlst, hat der Plan seine Arbeit getan: Wechsle zu einem Plan mit Wiederholungsbereichen und mehr Tagen.",
    next: "4-day-upper-lower-split",
    swaps: [
      "Kniebeuge: Kurzhantel-Goblet-Squat. Bankdrücken: Kurzhantel-Bankdrücken.",
      "Rudern vorgebeugt: Kurzhantel-Rudern vorgebeugt einarmig. Kreuzheben: Rumänisches Kreuzheben mit Kurzhanteln.",
    ],
  },
  "bodyweight-basics-3-days": {
    progress: `Jede Übung hat einen Wiederholungsbereich, etwa 8 bis 12 Liegestütze auf den Knien. Mach jede Woche ein oder zwei Wiederholungen mehr, bis du in jedem Satz das obere Ende erreichst. Dann wechselst du zur schwereren Variante: Liegestütze auf den Zehen oder umgekehrtes Rudern mit gestreckteren Beinen. ${SUGGEST_REPS}`,
    duration:
      "Bleib 6 bis 8 Wochen dabei. Wenn du bei den meisten Übungen mit sauberer Technik das obere Ende erreichst, wechsle zum schwereren Körpergewichtsplan, für den du eine Klimmzugstange und Barren brauchst.",
    next: "bodyweight-3-days",
  },
  "2-day-full-body": {
    progress: `Die großen Übungen arbeiten mit wenigen Wiederholungen, 5 bis 6 beim Kreuzheben und 6 bis 8 bei Kniebeuge und Bankdrücken; die kleineren gehen bis 12 bis 15. Steigere die Wiederholungen, bis deine Arbeitssätze das obere Ende des Bereichs erreichen, dann leg den kleinsten Schritt drauf: 2,5 kg an der Langhantel, 2 kg bei Kurzhanteln. ${SUGGEST}`,
    duration:
      "Bleib 8 bis 12 Wochen dabei. Mit zwei Tagen wirst du lange stärker; sobald du einen dritten Tag trainieren kannst, gibt die 3-Tage-Version jedem Muskel mehr Arbeit.",
    next: "3-day-full-body",
    swaps: [
      "Kniebeuge: Beinpresse. Bankdrücken: Kurzhantel-Bankdrücken.",
      "Rumänisches Kreuzheben und Kreuzheben: Rumänisches Kreuzheben mit Kurzhanteln.",
    ],
  },
  "3-day-full-body": {
    progress: `Die Langhantelübungen sind schwer, 4 bis 6 Wiederholungen beim Kreuzheben und 6 bis 8 bei Kniebeuge und Bankdrücken; der Rest liegt bei 8 bis 10 bis hin zu 12 bis 15. Steigere die Wiederholungen, bis deine Arbeitssätze das obere Ende des Bereichs erreichen, dann leg den kleinsten Schritt drauf: 2,5 kg an Langhantel, Kabel und Maschinen, 2 kg bei Kurzhanteln. ${SUGGEST}`,
    duration:
      "Bleib 8 bis 12 Wochen dabei. Wenn die Trainings zu lang werden oder du dich zwischen ihnen schlechter erholst, verteil die Arbeit auf vier kürzere Tage.",
    next: "4-day-upper-lower-split",
    swaps: [
      "Bankdrücken: Kurzhantel-Bankdrücken. Kniebeuge: Beinpresse.",
      "Rudern vorgebeugt: Kabel-Rudern sitzend. Kreuzheben: Rumänisches Kreuzheben mit Kurzhanteln.",
    ],
  },
  "bodyweight-3-days": {
    progress: `Die meisten Übungen haben einen Bereich, etwa 5 bis 8 Klimmzüge oder 10 bis 15 Liegestütze. Steigere die Wiederholungen Woche für Woche, bis du in jedem Satz das obere Ende erreichst, und mach die Übung dann schwerer: langsamer, mit einer Pause unten oder als schwerere Variante wie Liegestütze mit erhöhten Füßen. ${SUGGEST_REPS}`,
    duration:
      "Bleib 8 bis 12 Wochen dabei. Wenn die meisten Sätze das obere Ende ihres Bereichs erreichen, bringen mehr Wiederholungen kaum noch Zuwachs; um weiter aufzubauen, nimm Kurzhanteln dazu.",
    next: "dumbbell-only-4-days",
  },
  "4-day-upper-lower-split": {
    progress: `Die Hauptübungen liegen bei 6 bis 8 Wiederholungen, der Rest bei 8 bis 10 bis hin zu 12 bis 15. Steigere die Wiederholungen, bis deine Arbeitssätze das obere Ende des Bereichs erreichen, dann leg den kleinsten Schritt drauf: 2,5 kg an Langhantel, Kabel und Maschinen, 2 kg bei Kurzhanteln. ${SUGGEST}`,
    duration:
      "Bleib 8 bis 12 Wochen dabei. Wenn du jedem Muskel mehr Arbeit geben willst und einen fünften Tag trainieren kannst, wechsle zu Push, Pull und Legs.",
    next: "5-day-push-pull-legs",
    swaps: [
      "Bankdrücken: Kurzhantel-Bankdrücken. Rudern vorgebeugt: Kurzhantel-Rudern vorgebeugt einarmig.",
      "Kniebeuge: Beinpresse. Military Press: Kurzhantel-Schulterdrücken sitzend.",
    ],
  },
  "dumbbell-only-4-days": {
    progress: `Jede Übung hat einen Bereich, von 8 bis 10 beim Bankdrücken und Rudern bis 15 bis 20 beim Wadenheben. Steigere die Wiederholungen, bis deine Arbeitssätze das obere Ende des Bereichs erreichen, dann nimm die nächstschwereren Kurzhanteln, meist 2 kg mehr. ${SUGGEST}`,
    duration:
      "Bleib 8 bis 12 Wochen dabei. Wenn deine schwersten Kurzhanteln für das Drücken und die Beinübungen nicht mehr schwer genug sind, kannst du mit einem Plan fürs Studio weiter Gewicht draufpacken.",
    next: "4-day-upper-lower-split",
  },
  "5-day-bro-split": {
    progress: `Die erste Übung jedes Tages ist die schwerste, von 4 bis 6 Wiederholungen beim Kreuzheben bis 8 bis 10 beim Langhantel-Curl; die Isolationsübungen liegen bei 10 bis 12 bis hin zu 15 bis 20. Steigere die Wiederholungen, bis deine Arbeitssätze das obere Ende des Bereichs erreichen, dann leg den kleinsten Schritt drauf: 2,5 kg an Langhantel, Kabel und Maschinen, 2 kg bei Kurzhanteln. ${SUGGEST}`,
    duration:
      "Bleib 8 bis 12 Wochen dabei. Hier bekommt jeder Muskel einen harten Tag pro Woche; wenn du jeden zweimal trainieren willst, wechsle zu Push, Pull und Legs.",
    next: "5-day-push-pull-legs",
    swaps: [
      "Bankdrücken: Kurzhantel-Bankdrücken. Rudern vorgebeugt: Kurzhantel-Rudern vorgebeugt einarmig.",
      "Kniebeuge: Beinpresse. Langhantel-Curl: Kurzhantel-Bizepscurl.",
    ],
  },
  "5-day-push-pull-legs": {
    progress: `Die Hauptübung jedes Tages kommt zuerst, meist mit 4 bis 6 oder 6 bis 8 Wiederholungen und an den leichteren Tagen bis 8 bis 10; der Rest liegt bei 8 bis 10 bis hin zu 12 bis 15. Steigere die Wiederholungen, bis deine Arbeitssätze das obere Ende des Bereichs erreichen, dann leg den kleinsten Schritt drauf: 2,5 kg an Langhantel, Kabel und Maschinen, 2 kg bei Kurzhanteln. ${SUGGEST}`,
    duration:
      "Bleib 8 bis 12 Wochen dabei. Wenn du dich über fünf Tage gut erholst und eine zweite Runde Push, Pull und Legs willst, steig auf sechs Tage um.",
    next: "6-day-push-pull-legs",
    swaps: [
      "Schrägbankdrücken: Kurzhantel-Schrägbankdrücken. Kniebeuge: Beinpresse.",
      "Bulgarian Split Squat: Kurzhantel-Bulgarian-Split-Squat. Langhantel-Curl: Kurzhantel-Bizepscurl.",
    ],
  },
  "6-day-push-pull-legs": {
    progress: `Die Hauptübung jedes Tages kommt zuerst, meist mit 4 bis 6 oder 6 bis 8 Wiederholungen und an den leichteren Tagen bis 8 bis 10; der Rest liegt bei 8 bis 10 bis hin zu 12 bis 15. Steigere die Wiederholungen, bis deine Arbeitssätze das obere Ende des Bereichs erreichen, dann leg den kleinsten Schritt drauf: 2,5 kg an Langhantel, Kabel und Maschinen, 2 kg bei Kurzhanteln. ${SUGGEST}`,
    duration:
      "Bleib 8 bis 12 Wochen dabei, mach dann eine leichtere Woche mit weniger Gewicht und starte danach von dort, wo du aufgehört hast. Das ist der schwerste vorgefertigte Plan; nach ein paar Runden kannst du im Planeditor deinen eigenen bauen.",
    swaps: [
      "Bankdrücken: Kurzhantel-Bankdrücken. Rudern vorgebeugt: Kurzhantel-Rudern vorgebeugt einarmig.",
      "Kniebeuge: Beinpresse. Bulgarian Split Squat: Kurzhantel-Bulgarian-Split-Squat.",
    ],
  },
};
