import type { TermsContent } from "./types";

const support = `<a href="mailto:support@musclequest.app">support@musclequest.app</a>`;

export const terms: TermsContent = {
  meta: {
    title: "Terms of use | MuscleQuest",
    description: "The terms for using the MuscleQuest app: the free service, your account, friends and sharing, liability and the law that applies.",
  },
  title: "Terms of use",
  updated: "Last updated: 7 December 2026",
  contentsLabel: "Contents",
  intro: [
    "These terms apply when you use the <strong>MuscleQuest</strong> app, a workout tracker, and the account, backup and friends features that go with it. By using the app you agree to them. If you do not agree, please do not use the app.",
    "MuscleQuest Coach, the web app for trainers, has its own terms for trainers and their organisations. These terms are for people who use the app.",
  ],
  sections: [
    {
      id: "service",
      title: "1. The service",
      blocks: [
        { kind: "p", html: "MuscleQuest is run by Joseph Bouqdib, Apt 106, 1 Espalier Gardens, London NW6 2DQ, United Kingdom (the <a href=\"/imprint/\">legal notice</a> has the details)." },
        { kind: "p", html: "The app is free to use. We offer it as it is: we work to keep it running and correct, but we do not promise that it will always be available or free of errors. Your training data is stored on your phone, so the app works offline. Accounts, backups, friends and sharing need an internet connection." },
        { kind: "p", html: "We may change, add or remove features, and we may stop offering the app, for example for technical, legal or business reasons. If we stop offering the account and backup features, we will give notice in the app or on this website first, so you can export your data." },
      ],
    },
    {
      id: "medical",
      title: "2. Not medical advice",
      blocks: [
        { kind: "p", html: "MuscleQuest is a tool for recording and planning your training. It does not give medical advice, and it does not replace a doctor, physiotherapist or qualified trainer." },
        { kind: "p", html: "Check with a doctor before you start or change a training programme, especially if you are pregnant, have an injury or a health condition, or have not trained for a long time. Suggestions such as the weight or the number of sets to try next are estimates based on what you logged. They may not suit you on the day. You decide what you do, and you train at your own risk. Stop if something hurts or feels wrong." },
      ],
    },
    {
      id: "age",
      title: "3. Minimum age",
      blocks: [
        { kind: "p", html: `You must be at least 16 years old to create an account, share with friends or connect to a trainer. Under 16, please do not create an account. If we learn that an account belongs to someone under 16, we delete it. How we handle data of children is in the <a href="/privacy-policy/#children">privacy policy</a>.` },
      ],
    },
    {
      id: "account",
      title: "4. Your account",
      blocks: [
        { kind: "p", html: "An account is optional. You can use the app without one." },
        { kind: "ul", items: [
          "Give correct details when you create an account, and keep your sign-in details to yourself. You are responsible for what happens under your account.",
          "Tell us at " + support + " if you think someone else has used your account.",
          "You can <strong>delete your account</strong> at any time in the app, under Settings, Profile and account, or with the form on the <a href=\"/delete-account/\">delete account page</a>. Deleting it removes your account, profile, friendships, shared data and backups. You choose whether to keep the training data on your phone.",
          "We may suspend or delete an account that breaks these terms (section 5) or that was created by someone under 16.",
        ] },
        { kind: "p", html: `What we do with your data is described in the <a href="/privacy-policy/">privacy policy</a>.` },
      ],
    },
    {
      id: "friends",
      title: "5. Friends and sharing",
      blocks: [
        { kind: "p", html: "Friends and sharing are optional. You choose what you share and with whom. When you use them, you agree to the following:" },
        { kind: "ul", items: [
          "Do not share or upload anything unlawful, abusive, threatening, discriminatory, sexual or misleading, and do not harass other people or send them unwanted friend requests.",
          "Use a display name and a profile photo that you have the right to use. Do not pretend to be someone else.",
          "Do not try to get into other people's accounts or data, to overload the service, or to use it in an automated way that is not meant for it.",
        ] },
        { kind: "p", html: "We may remove content or suspend or delete an account that breaks these rules, and we may do so without notice if the breach is serious. If you think we made a mistake, write to " + support + "." },
      ],
    },
    {
      id: "content",
      title: "6. Your content",
      blocks: [
        { kind: "p", html: "Your plans, workouts, measurements, notes and other training data stay yours. We do not claim ownership of them." },
        { kind: "p", html: "To run the features you use, you give us permission to store your content and to show it where you choose to share it, for example to your friends or to your trainer. The permission is limited to providing the app, and it ends when you delete the content or your account, apart from the short period that backups need to be cleared (see the privacy policy)." },
      ],
    },
    {
      id: "liability",
      title: "7. Liability",
      blocks: [
        { kind: "p", html: "Nothing in these terms limits our liability where the law does not allow it. In particular, we are liable without limit for intent and gross negligence, for injury to life, body or health, and for anything else that cannot be limited by law, and mandatory consumer protection rights are not affected. This applies to consumers in the EU and the United Kingdom." },
        { kind: "p", html: "Apart from that, and as far as the law allows, we are liable for the free app only for damage that we cause through a breach of an essential duty (a duty on which you can rely when using the app) and then only for the damage that was foreseeable when you started using it. We are not liable for loss of data that you could have avoided by making a backup, or for injuries caused by the way you train. We recommend backing up your data regularly." },
      ],
    },
    {
      id: "changes",
      title: "8. Changes to these terms",
      blocks: [
        { kind: "p", html: "We may change these terms, for example when we add a feature or when the law changes. The date at the top shows when they last changed. If a change matters to you, for example a new restriction, we will tell you on this website and, where we can, in the app or by email, before it applies. If you do not agree with a change, you can stop using the app and delete your account." },
      ],
    },
    {
      id: "law",
      title: "9. Governing law and contact",
      blocks: [
        { kind: "p", html: "The laws of England and Wales apply to these terms and to any dispute about them. If you are a consumer, you keep the protection of the mandatory laws of the country where you live, and you may bring a claim in the courts of that country as well as in England and Wales." },
        { kind: "p", html: `Questions about these terms: ${support}.` },
      ],
    },
  ],
};
