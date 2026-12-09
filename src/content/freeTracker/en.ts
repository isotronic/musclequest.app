import type { FreeTrackerContent } from "./types";
import { home } from "../home/en";

// For the owner to review. FAQ link hrefs are English paths; the Faq component prefixes them.
export const freeTracker: FreeTrackerContent = {
  meta: {
    title: "Free workout tracker, no ads, no account | MuscleQuest",
    description:
      "MuscleQuest is a free workout tracker for Android: every feature free, no ads, no subscription and no account needed. Your training stays on your phone.",
  },
  hero: {
    title: "A free workout tracker with no ads and no account",
    lede: "MuscleQuest logs your sets, runs your plan and shows your progress. Every feature is free, there are no ads, and you can start training without signing up.",
    platformNote: "Android today. iPhone is planned.",
  },
  free: {
    title: "What free means here",
    points: [
      {
        title: "Every feature",
        text: "Plans, logging, stats, weight suggestions, backups and friends. Nothing is locked behind a paid tier.",
      },
      {
        title: "No subscription",
        text: "There is no paid version of the app to upgrade to, and no trial that runs out.",
      },
      { title: "No ads", text: "No banners, no videos between sets, and no advertising ID." },
      {
        title: "No account needed",
        text: "Skip sign-in and use every training feature. Sign in only if you want cloud backups, friends or a trainer.",
      },
    ],
  },
  founder: home.founder,
  features: {
    title: "What you get",
    items: [
      {
        title: "Fast logging",
        text: "Sets come pre-filled from last time, so most sets are one tap. The rest countdown sits on your lock screen.",
      },
      {
        title: "Plans for the days you have",
        text: "Eleven premade plans for 2 to 6 days a week, or build your own from over 1,200 exercises with animated demos.",
      },
      {
        title: "Suggestions when you want them",
        text: "Turn on weight suggestions and MuscleQuest suggests when to add weight or reps. Nothing changes without your OK.",
      },
      {
        title: "Stats you arrange yourself",
        text: "PRs, your estimated one-rep max, volume, weekly sets per muscle and a weekly recap.",
      },
      {
        title: "Works offline",
        text: "Everything is stored on your phone, so it works in a basement gym with no signal.",
      },
    ],
  },
  privacy: home.privacy,
  faq: {
    title: "Questions",
    items: [
      {
        question: "Is there a catch?",
        answer:
          "No. Every feature is free, with no ads and no subscription. The app costs little to run because your training stays on your phone, and trainers pay for the coaching tools.",
      },
      {
        question: "Do I need an account?",
        answer:
          "No. You can skip sign-in and use every training feature. Signing in with Google, or with your email and a password, adds cloud backups, friends and training with a trainer.",
      },
      {
        question: "Does it work offline?",
        answer:
          "Yes. Your plans, workouts and stats are stored on your phone, so everything works without a connection. You only need the internet to sign in, back up, restore, use friends or share with your trainer. Exercise animations download the first time you open them, unless you tap Download all exercise animations in You, Settings, Data and backup.",
      },
      { question: "Is it on iPhone?", answer: "Android today. iPhone is planned." },
      {
        question: "Can I take my data with me?",
        answer:
          "Yes. Open You, then Settings, then Data and backup to export your workouts and measurements as CSV or JSON.",
        link: { label: "Open the help guide", href: "/help/" },
      },
    ],
  },
  download: home.download,
};
