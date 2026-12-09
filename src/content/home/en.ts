import type { HomeContent } from "./types";

export const home: HomeContent = {
  meta: {
    title: "MuscleQuest: free workout tracker and planner for Android",
    description: "Free workout tracker for Android. Plan workouts, log sets, track PRs and progress. Works offline, no ads, no account needed.",
  },
  hero: {
    titleLead: "The workout tracker that's actually free.",
    titleAccent: "No ads. No subscription. No account.",
    lede: "Your training stays on your phone and works offline in any gym, with every feature free.",
    platformNote: "Android today. iPhone is planned.",
    screenshotAlt: "MuscleQuest home screen: three of four training days done this week, today's Lower 2 workout with a Start button, and Your lifts with their gains",
    stat: { value: "3 of 4", label: "this week", done: 3, total: 4 },
  },
  features: {
    intro: { title: "Built for the set you're about to do", text: "Fast logging, progress you can see, and your data on your phone." },
    blocks: [
      {
        id: "logging",
        title: "Log a set with one tap",
        text: "Sets come pre-filled from last time and warm-ups fill themselves, so most of the time you just tap Complete set. Start from your plan, a saved workout or a quick workout.",
        bullets: ["Your current set and the rest countdown on the lock screen, with Skip and +15 s", "Reps, weight, time, distance or assisted loads", "A plate calculator for the plates you actually own"],
        loop: "log-set",
        loopText: "Bench press set 1, pre-filled with 100 kg × 8 from last time. One tap on Complete set starts the rest countdown.",
      },
      {
        id: "progression",
        title: "Know when to add weight",
        text: "Turn on weight suggestions and tell MuscleQuest how each exercise felt: it suggests when to add weight or reps, and when to ease off. Nothing changes without your OK.",
        bullets: ["A PR badge the moment you beat your best", "Your estimated one-rep max (1RM) charted for every lift", "A gentle restart after time away, and deload weeks that pause the suggestions"],
        loop: "pr-chart",
        loopText: "Bench press set 2, 102.5 kg × 8, earns a PR badge. Then the all-time PR and the estimated 1RM chart.",
      },
    ],
  },
  privacy: {
    title: "Your data stays yours",
    statement: "No ads, no advertising ID, no account needed. Your training lives on your phone, and you can export it any time.",
    stats: [{ value: "0", label: "ads" }, { value: "0", label: "advertising IDs" }, { value: "0", label: "accounts needed" }],
    items: [
      { title: "Works offline", text: "Everything is stored on your phone and works without a connection." },
      { title: "Backups you control", text: "Sign in only if you want cloud backups, and restore when you switch phones." },
      { title: "Export any time", text: "Your workouts and measurements as CSV or JSON." },
      { title: "Delete any time", text: "Remove your account and cloud data from Settings, whenever you like." },
    ],
  },
  founder: {
    title: "Why is it free?",
    text: "I'm Joseph. I build MuscleQuest on my own and train with it every week. It costs little to run because your training stays on your phone, and trainers pay for the coaching tools, so there is nothing to sell: no ads, no data, no subscription.",
    link: "Every update since 2024",
  },
  more: {
    title: "More in the app",
    tiles: [
      {
        id: "plans",
        href: "/plans/",
        cta: "See the 11 plans →",
        title: "A plan for the days you have",
        text: "Start from one of eleven premade plans for 2 to 6 days a week, bodyweight and dumbbell-only included, or build your own from over 1,200 exercises.",
        size: "large",
        screenshot: "plan",
        screenshotAlt: "Plan editor for a 4-day upper/lower split, with sets, rep ranges and warm-up sets for each exercise and a superset",
      },
      { id: "stats", title: "Stats you arrange yourself", text: "Volume, training split, weekly sets per muscle and every training day at a glance, plus a weekly and monthly recap to share.", size: "large", screenshot: "stats", screenshotAlt: "Stats screen with a weekly recap row, Your lifts with a one-rep-max trend for the bench press, squat and Romanian deadlift, and recent PRs" },
      { id: "measurements", title: "Track more than the bar", text: "Body weight, body fat, circumferences or your own metrics, each with its chart.", size: "large", screenshot: "measurements", screenshotAlt: "Measurements screen with a body weight chart over 90 days falling from 84.6 to 82.5 kg, and the log entry form for body weight, body fat, waist and hips" },
      { id: "friends", title: "Train with friends", text: "See what friends share, and copy a plan you like into your own library. You choose what you share.", size: "large", screenshot: "friendProfile", screenshotAlt: "A friend's profile showing 23 PRs, 45 workouts and 1 shared item, with a list of their recent strength PRs" },
      { id: "coaching", link: { label: "Are you a trainer? See MuscleQuest Coach", href: "/coach/?src=home" }, title: "Train with your trainer", text: "Enter your trainer's code and their plan arrives in the app, with their cues under each exercise. Your sessions reach them once you agree.", size: "large", screenshot: "coachPlan", screenshotAlt: "A plan from a trainer: Strength Block, week 1 of 4, marked managed by your trainer, with the Upper and Lower workouts and a Start Upper button" },
      { id: "gym-floor", title: "Made for the gym floor", text: "It works without a signal, in a basement gym, a garage or a park. One tap logs a set, and the rest countdown sits on your lock screen.", size: "wide" },
      { id: "exercises", title: "Over 1,200 exercises", text: "Animated demos, and search that understands RDL, OHP and typos.", size: "small" },
      { id: "reminders", title: "Workout reminders", text: "On your plan's training days, named for the day's workout.", size: "small" },
      { id: "languages", title: "Four languages", text: "English, Deutsch, Español and Français, and kg or lbs.", size: "wide" },
      { id: "accessible", title: "Accessible", text: "TalkBack, large text, spoken chart summaries and reduced motion.", size: "wide" },
    ],
  },
  faq: {
    title: "Questions",
    items: [
      { question: "Is MuscleQuest free?", answer: "Yes. Every feature is free, with no ads and no subscriptions." },
      { question: "Does it work offline?", answer: "Yes. Your plans, workouts and stats are stored on your phone, so everything works without a connection. You only need the internet to sign in, back up, restore, use friends or share with your trainer. Exercise animations download the first time you open them, unless you tap Download all exercise animations in You, Settings, Data and backup." },
      { question: "Do I need an account?", answer: "No. You can skip sign-in and use every training feature. Signing in with Google, or with your email and a password, adds cloud backups, friends and training with a trainer." },
      { question: "How do backups work?", answer: "Sign in, then open You, Settings, Data and backup and tap Back up now. A backup that fails partway never replaces your last good one, and the app reminds you when your last backup is more than 30 days old and you have trained since. On a new phone, sign in with the same account and tap Restore." },
      { question: "Is there an iPhone version?", answer: "Not yet. MuscleQuest is on Android today, and an iOS version is planned." },
      { question: "Which languages does it support?", answer: "English, German, Spanish and French." },
      { question: "How do I export or delete my data?", answer: "Open You, then Settings, then Data and backup to export your workouts and measurements as CSV or JSON. If you're signed in, Delete account under Profile and account removes your account, profile, friend connections, shared data and cloud backups, and asks any trainer you were connected to to erase your data. You can also request deletion on the web.", link: { label: "Request deletion", href: "/delete-account/" } },
      { question: "Where can I get help?", answer: "The help guide covers every feature. If you're stuck, email support@musclequest.app.", link: { label: "Open the help guide", href: "/help/" } },
    ],
  },
  download: {
    title: "Your next PR starts here",
    text: "Free on Google Play. No ads, no subscription, no account needed, and it works offline.",
    imageAlt: "A weekly recap share image: 4 of 4 training days, 4 workouts, 82 sets and 49.4 t, up 54% on the previous week, with new estimated 1RM records",
  },
};
