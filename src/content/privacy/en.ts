import type { PrivacyContent } from "./types";

const support = `<a href="mailto:support@musclequest.app">support@musclequest.app</a>`;
const coachMail = `<a href="mailto:coach@musclequest.app">coach@musclequest.app</a>`;
const ext = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

export const privacy: PrivacyContent = {
  meta: {
    title: "Privacy policy | MuscleQuest",
    description: "Who runs MuscleQuest, what data the app, the website and MuscleQuest Coach process, why, for how long, and your rights.",
  },
  title: "Privacy policy",
  updated: "Last updated: 7 December 2026",
  contentsLabel: "Contents",
  intro: [
    "This policy explains what personal data <strong>MuscleQuest</strong> processes, why, on what legal basis, for how long, and the rights you have. It covers the MuscleQuest app, this website and MuscleQuest Coach, the web app for trainers.",
    "MuscleQuest works without an account. Your training data is stored on your phone and leaves it only if you choose to back it up, share it with friends or connect to a trainer.",
  ],
  sections: [
    {
      id: "controller",
      title: "1. Who we are",
      blocks: [
        {
          kind: "p",
          html: "MuscleQuest is run by Joseph Bouqdib, who is the controller of the personal data described in this policy, except where section 5 names a trainer's organisation as the controller.",
        },
        { kind: "p", html: "Joseph Bouqdib<br />Apt 106, 1 Espalier Gardens<br />London NW6 2DQ<br />United Kingdom" },
        { kind: "p", html: `Email: ${support}` },
        {
          kind: "p",
          html: "We are based in the United Kingdom, so the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018 apply. Because we offer MuscleQuest to people in the European Union, the EU General Data Protection Regulation (GDPR) applies to their data as well. Both number their articles the same way; \"Art.\" in this policy refers to both.",
        },
        {
          kind: "p",
          html: `We have not appointed a data protection officer, because the law does not require one for a service of this size. Send any question about your data to ${support}.`,
        },
      ],
    },
    {
      id: "purposes",
      aliases: ["information", "use"],
      title: "2. What we process and why, with the legal basis",
      blocks: [
        {
          kind: "p",
          html: "The table lists each kind of processing, its purpose and its legal basis. Where the basis is our legitimate interest (Art. 6(1)(f)), the purpose column names that interest. The details follow below the table and in the sections it points to.",
        },
        {
          kind: "table",
          caption: "Processing, purposes and legal bases",
          head: ["What we process", "Why", "Legal basis"],
          rows: [
            [
              "Using the app without an account: nothing you enter leaves your phone. When the app downloads app updates, exercise animations and app configuration, Expo and Cloudflare receive your IP address, platform and app version.",
              "To deliver the app, its updates and its exercise animations.",
              "Art. 6(1)(b): providing the app you use.",
            ],
            [
              "App launch counts by platform and app version (Expo).",
              "Our interest in knowing which app versions are in use, so we can fix and retire them.",
              "Art. 6(1)(f)",
            ],
            [
              "Your account: name, email address, profile photo, password hash, sign-in and reset codes.",
              "To create your account and sign you in.",
              "Art. 6(1)(b)",
            ],
            ["Backups of your training data.", "To restore your data on this or a new phone.", "Art. 6(1)(b)"],
            [
              "Friends: display name, profile photo, a hash of your email address, friend requests and friendships; the plans, workouts, custom exercises, workout history and strength progress you choose to share.",
              "To find friends and share what you choose with them (<a href=\"#friends\">section 4</a>).",
              "Art. 6(1)(b)",
            ],
            [
              "Body measurements you share with friends, and the body measurements, exercise feedback, recovery ratings and session notes you share with a trainer.",
              "To share them with the people you choose (<a href=\"#health\">section 3</a>).",
              "Art. 6(1)(a) with Art. 9(2)(a): your explicit consent, given by turning sharing on in the app and on the coaching consent screen.",
            ],
            [
              "Training with a trainer: the connection, your display name, the workouts and custom exercises you share, your time zone and the changes you suggest.",
              "To connect you to your trainer and share your training with them (<a href=\"#coaching\">section 5</a>).",
              "Art. 6(1)(b); for health data, your consent as in the row above.",
            ],
            [
              "Trainer accounts in MuscleQuest Coach.",
              "To give trainers their account and organisation (<a href=\"#trainers\">section 6</a>).",
              "Art. 6(1)(b); security logs and error reports Art. 6(1)(f).",
            ],
            [
              "Requests for access to MuscleQuest Coach.",
              "To review the request and set up access (<a href=\"#coach-access\">section 7</a>).",
              "Art. 6(1)(b)",
            ],
            [
              "Emails you send us: your address, your message and, from the app, the app and system version.",
              "To answer you.",
              "Art. 6(1)(b) where it concerns your account or the app; Art. 6(1)(f) for general questions, our interest in answering them.",
            ],
            [
              "Posts and votes on our feature board.",
              "Our interest in learning which features you want.",
              "Art. 6(1)(f)",
            ],
            [
              "Ratings and reviews in Google Play or the App Store.",
              "Our interest in reading and answering feedback.",
              "Art. 6(1)(f)",
            ],
            [
              "Crash reports, error reports and performance data (Bugsnag, Expo).",
              "Our interest in finding and fixing faults and keeping the app fast.",
              "Art. 6(1)(f)",
            ],
            [
              "Security: limits on friend requests, email searches, invite codes and uploads; sign-in protection; the bot check on the coach access form (Cloudflare Turnstile).",
              "Our interest in protecting the service and its users from abuse.",
              "Art. 6(1)(f)",
            ],
            [
              "Visits to this website (Cloudflare Web Analytics).",
              "Our interest in counting visits without tracking anyone.",
              "Art. 6(1)(f)",
            ],
            [
              "Deleting your account in the app.",
              "To remove your account and its data when you ask.",
              "Art. 6(1)(b)",
            ],
            [
              "Handling an erasure or other rights request, and keeping the record that we did.",
              "To carry out your request and show that we did.",
              "Art. 6(1)(c): our legal duty to answer requests about your rights.",
            ],
            [
              "Records we keep in case of a legal claim.",
              "To meet legal duties and to establish or defend legal claims.",
              "Art. 6(1)(c) or Art. 6(1)(f)",
            ],
          ],
        },
        {
          kind: "p",
          html: "Where we rely on a contract (Art. 6(1)(b)), we cannot provide that feature without the data. Nothing in MuscleQuest is decided about you by automated means that has legal or similarly significant effects.",
        },
        { kind: "h3", id: "account", html: "Your account" },
        {
          kind: "p",
          html: "An account is optional. You can sign in with Google, with Apple once MuscleQuest is on iPhone (<a href=\"#ios\">section 13</a>), or with your email address and a password. With Google, we receive your name, email address and profile photo from your Google account. With email, we store your email address, the display name you enter and your password, which is stored only as a secure hash, never in readable form. To confirm a new account or reset a password, we send a 6-digit code to your email address.",
        },
        { kind: "h3", id: "on-your-phone", html: "Your training data on your phone" },
        {
          kind: "p",
          html: "Your workouts, plans, settings and body measurements are stored on your phone. They leave it only if you create a backup, share them with friends or connect to a trainer. While you train, the app can show your current exercise, set and rest countdown in a notification that is visible on your lock screen. On Android you can turn this off in Settings, under Workout and rest timer (Show workout on lock screen).",
        },
        { kind: "h3", id: "backups", html: "Backups" },
        {
          kind: "p",
          html: "If you back up your training data, the backup is stored in Supabase Storage in the EU (Ireland), readable only by your account. We use it only to restore your data when you ask.",
        },
        { kind: "h3", id: "messages", html: "Messages to us, the feature board and ratings" },
        {
          kind: "ul",
          items: [
            "<strong>Email</strong>: if you email us, for example with \"Email the developer\" in the app, we receive your email address and your message. The app adds a line with the app version and your phone's system version (Android or iOS) to help us answer; it does not add your account or any training data. We use your email only to answer you.",
            "<strong>Feature board</strong>: \"Request or vote for new features\" in the app opens our board at musclequest.fider.io, run by Fider. What you post there, and the name you post under, is public on the board; Fider also stores the email address you sign in to the board with.",
            "<strong>Ratings</strong>: if you rate <strong>MuscleQuest</strong> from the app, the rating and any review go to Google Play or the App Store under Google's or Apple's terms. We see them as the store shows them to developers.",
          ],
        },
        { kind: "h3", id: "diagnostics", html: "Diagnostics" },
        {
          kind: "p",
          html: "To find and fix faults, the app sends error reports and performance data to Bugsnag (SmartBear), and crash reports, startup timings and unhandled errors to EAS Observe (Expo). Expo also counts app launches by platform and app version. These reports can contain:",
        },
        {
          kind: "ul",
          items: [
            "device or other IDs, such as an ID for the app installation, device identifiers and IP addresses",
            "technical data, such as device model, operating system, language, app version, app launch counts, screens viewed, and the addresses and timings of network requests",
            "diagnostics and crash data, such as crash logs, error messages, stack traces and app startup performance",
          ],
        },
        {
          kind: "p",
          html: "They may be linked to your device or app installation to help investigate a fault. They do not contain your training data, and the app does not add your name or email address to them.",
        },
        { kind: "h3", id: "app-stores", html: "App stores" },
        {
          kind: "p",
          html: "<strong>MuscleQuest</strong> is distributed through Google Play, and later the App Store. Google and Apple handle downloads, updates from the store and store reviews under their own privacy policies, and give us statistics about installs. If you have agreed on your phone to share diagnostics with app developers, they may also give us crash reports, without your name or contact details.",
        },
        { kind: "h3", id: "security", html: "Security" },
        {
          kind: "p",
          html: "We protect your data with technical and organisational measures: connections are encrypted, access rules limit each stored item to you and, for shared data, your friends or your trainer's organisation, passwords are stored only as hashes, and our database backups are encrypted. No way of sending or storing data over the internet is completely secure, so we cannot guarantee absolute security.",
        },
        { kind: "h3", id: "not-done", html: "What we don't do" },
        {
          kind: "p",
          html: "MuscleQuest does <strong>not</strong> use the advertising ID, does <strong>not</strong> track you across other companies' apps or websites, does <strong>not</strong> use your data for advertising and does <strong>not</strong> sell your personal data. We disclose data to authorities only where the law requires it or in response to a valid legal process.",
        },
      ],
    },
    {
      id: "health",
      title: "3. Health data",
      blocks: [
        {
          kind: "p",
          html: "Body weight, body fat, body circumferences, your ratings of effort and recovery, and the notes you write about a session can be data concerning health (Art. 9). They stay on your phone unless you share them.",
        },
        {
          kind: "p",
          html: "You share them only by your own choice: by turning on sharing of body measurements with friends, or by agreeing on the consent screen when you connect to a trainer. That choice is your explicit consent (Art. 9(2)(a)). You can withdraw it at any time in the app, by turning off the category, pausing sharing or disconnecting from your trainer (<a href=\"#coaching\">section 5</a>). Withdrawing does not affect what was shared before, and data already shared stays until you remove it or ask for it to be erased.",
        },
      ],
    },
    {
      id: "friends",
      aliases: ["sharing"],
      title: "4. Sharing with friends",
      blocks: [
        {
          kind: "p",
          html: "Friends and sharing are optional and need an account. Your display name and profile photo are visible to your friends, to people who search for your exact email address (only accounts with a confirmed email address can be found), and to anyone you send a friend request to or receive one from. Your email address is stored with your account and other users never see it. A one-way hash of it lets people who already know your exact address find you.",
        },
        {
          kind: "p",
          html: "Plans, workouts, custom exercises, workout history, body measurements and strength progress are shared only if you turn on sharing for that category in the app, or for a single plan or workout, and only with your friends.",
        },
        {
          kind: "p",
          html: "To prevent abuse, the number of friend requests and email searches per hour is limited, and a request that was declined can't be sent again for 30 days.",
        },
      ],
    },
    {
      id: "coaching",
      title: "5. Training with a trainer",
      blocks: [
        {
          kind: "p",
          html: "You can connect <strong>MuscleQuest</strong> to a trainer. This is optional and needs an account. When you enter a trainer's code, the trainer's organisation sees your display name and that you connected. Nothing from your training is shared until you agree on the consent screen in the app.",
        },
        { kind: "p", html: "Once you agree, the app sends this to the trainer's organisation:" },
        {
          kind: "ul",
          items: [
            "your display name, which the organisation already has from when you entered the code",
            "every workout you finish, including workouts from your own plans and quick workouts",
            "the custom exercises used in those workouts",
            "your body measurements, exercise feedback and recovery ratings",
            "your session notes",
            "your time zone",
            "the changes and exercise picks you suggest to your trainer",
          ],
        },
        {
          kind: "p",
          html: "Sharing starts on the day you connect, or from an earlier date that you choose or later agree to. This data is stored with Supabase in the EU (Ireland), as for accounts and backups.",
        },
        {
          kind: "p",
          html: "The trainer's organisation is the controller of its copy of this data; we store and process it on the organisation's behalf under a data processing agreement. Its trainers can correct records in your history, and every correction is recorded. They can keep private notes about you, which you don't see, and when they approve a suggestion (for example more or fewer sets), the plan they gave you changes to match. After you disconnect, the organisation keeps its copy under its own rules until you ask for it to be erased.",
        },
        {
          kind: "p",
          html: "A trainer can also keep records in MuscleQuest Coach for clients who don't use the app (paper clients): a name, a time zone, plans and the sessions the trainer types in from the client's printed log sheets. The organisation is the controller of these records and is responsible for telling those clients about them; we process them on its behalf.",
        },
        { kind: "p", html: "You stay in control:" },
        {
          kind: "ul",
          items: [
            "<strong>Pause sharing</strong>: open \"Your trainer\" on the home screen or the You tab (the \"Sharing with your trainer\" screen) and turn on \"Pause sharing\". Nothing is sent while paused. Your workouts are kept on your phone and sent when you resume.",
            "<strong>Ask your trainer to delete your data</strong>: on the same screen, choose \"Ask your trainer to delete your data\". This files an erasure request for the training data your trainer's organisation holds about you. The data can only be erased after the connection has ended, so disconnect as well when you want it erased. We erase it within 30 days of your request, or of the end of the connection if that comes later.",
            "<strong>Disconnect</strong>: on the same screen, choose \"Disconnect from your trainer\". This stops all sharing. Data your trainer's organisation already holds stays with it until you ask for it to be erased.",
            "<strong>Trainers you were connected to before</strong>: in Settings, open \"Profile and account\", then \"Former trainers\". It lists the trainers you were connected to and lets you choose \"Ask to delete\" for any of them. This files the same erasure request, and we erase the data within 30 days.",
            "<strong>Delete your account</strong>: deleting your <strong>MuscleQuest</strong> account ends every connection and files an erasure request automatically, also for trainers you were connected to before. We erase the data within 30 days.",
          ],
        },
        {
          kind: "p",
          html: "After an erasure, the organisation keeps only a record that a client was connected, without your name, the link to your account or your consent; the invite code you used, without the link to you; and the erasure request itself (its dates and any note your trainer left). Erased data leaves our encrypted database backups within 30 days, as older backups are deleted; this includes any copy of a backup that we store off the backup machine, which we delete by hand on the same schedule.",
        },
      ],
    },
    {
      id: "trainers",
      title: "6. Trainers using MuscleQuest Coach",
      blocks: [
        {
          kind: "p",
          html: "MuscleQuest Coach (coach.musclequest.app) is the web app in which trainers plan and follow their clients' training. For trainers' own data we are the controller. We process:",
        },
        {
          kind: "ul",
          items: [
            "your account: name, email address and, if you sign in with email, your password as a secure hash; if you sign in with Google, the name, email address and profile photo from your Google account",
            "your organisation membership and role, the invite codes you create, and your preferences, such as the theme",
            "when your organisation's owner accepted the coach terms and the data processing agreement, and which version",
            "sign-in and security records kept by our sign-in service (Supabase Auth), such as the time of a sign-in and the IP address",
            "the audit trail of your work: corrections to a client's records and decisions on their suggestions are stored with your account as the author",
            "error reports from the web app (Bugsnag), with the page and the technical details of the failure, never your request headers, cookies or query strings",
          ],
        },
        {
          kind: "p",
          html: "We send you a welcome email through Resend when your access is approved. The web app sets only the cookies it needs to work: your sign-in session, your active organisation, your theme and, while you create an account, a marker for the unfinished sign-up. A photo of a filled log sheet is read in your browser and is never uploaded.",
        },
        {
          kind: "p",
          html: "Legal basis: Art. 6(1)(b) for the account and the service, Art. 6(1)(f) for security records and error reports (our interest in a secure, working service). Your account is kept until you or your organisation ask us to delete it. The audit trail of your corrections is part of your organisation's client records, so your organisation is its controller and we keep it on its behalf as long as the record it belongs to. Your clients' data is your organisation's, processed by us on its behalf under the data processing agreement and its retention statement.",
        },
      ],
    },
    {
      id: "coach-access",
      title: "7. Requesting access to MuscleQuest Coach",
      blocks: [
        {
          kind: "p",
          html: "While MuscleQuest Coach is in its pilot, trainers ask for access through the form on <a href=\"/coach/\">musclequest.app/coach</a>. This section covers that form. Once you have a login, <a href=\"#trainers\">section 6</a> applies.",
        },
        { kind: "p", html: "<strong>What we collect.</strong> When you send the form, we store:" },
        {
          kind: "ul",
          items: [
            "your name and email address",
            "your answers to three questions: how you coach (in a gym, online or both), roughly how many clients you have, and which phones your clients mostly use",
            "your message, if you write one",
            "the campaign the visit came from, if you arrived through one of our short links (for example <code>musclequest.app/go/flyer</code>), stored as a short label such as \"flyer\"",
            "the language of the page you used (English or German)",
          ],
        },
        { kind: "p", html: "We also record when the request arrived and, once we have dealt with it, its status and our notes on it." },
        {
          kind: "p",
          html: "<strong>Why.</strong> We use these details only to review your request, set up your organisation and login, and get in touch with you about it. The campaign label tells us which flyers or ads reach trainers; it is stored with your request, not used to track you. We do not use the details for advertising and do not sell them.",
        },
        {
          kind: "p",
          html: "<strong>Legal basis.</strong> You send the form to ask us for access, so we process the details to take steps at your request before an agreement with you (Art. 6(1)(b)).",
        },
        {
          kind: "p",
          html: `<strong>How long we keep it.</strong> We keep your request until we have handled it (you have a login, or we have told you we cannot offer access yet) and then for 12 months, so we can answer questions about it and avoid asking you twice. After that we delete it. If we approve your request, we record the approval for your email address, so that your organisation and login are set up when you first sign in with that address; your account then follows <a href="#trainers">section 6</a>, and the request itself is still deleted at the end of that period. You can ask us to delete your request at any time at ${coachMail}.`,
        },
        { kind: "p", html: "<strong>Who processes it.</strong>" },
        {
          kind: "ul",
          items: [
            "<strong>Supabase</strong> (Supabase Inc.) stores the request in our database in the EU (Ireland). We read requests there.",
            "<strong>Cloudflare</strong> (Cloudflare, Inc.) runs the coach app that receives the form, can also send an email with the details of each request to our own mailbox through Cloudflare Email Sending, when that is set up, protects the form from bots with Cloudflare Turnstile, and counts page visits with Cloudflare Web Analytics.",
          ],
        },
        { kind: "p", html: "Only we read your request." },
        {
          kind: "p",
          html: `<strong>Bot protection (Cloudflare Turnstile).</strong> The form uses Cloudflare Turnstile to check that a person, not a bot, is sending it. Turnstile loads only when you come near the form (when it is about one screen away) or start using it, and not for visitors who don't. It then runs a check in your browser and sends Cloudflare technical information about your browser and device, such as your IP address, browser type and version, and signals from how the page is used. We do not receive this information: we only get a pass or fail result. Cloudflare processes it to provide and improve the bot check, as described in ${ext("https://www.cloudflare.com/turnstile-privacy-policy/", "Cloudflare's Turnstile privacy addendum")}. We rely on our legitimate interest in keeping the form free of spam and abuse (Art. 6(1)(f)).`,
        },
        {
          kind: "p",
          html: "<strong>Page visits.</strong> As on the rest of this website, Cloudflare Web Analytics counts visits to the coach page and to each short campaign link, without cookies (<a href=\"#website\">section 12</a>).",
        },
        {
          kind: "p",
          html: `<strong>Your rights.</strong> The rights in <a href="#rights">section 10</a> apply to your access request too. To see, correct or delete it, email ${coachMail}.`,
        },
      ],
    },
    {
      id: "processors",
      aliases: ["third-parties", "transfer"],
      title: "8. Service providers and transfers",
      blocks: [
        {
          kind: "p",
          html: "These providers process data for us. Those that act on our behalf do so under their data processing terms. Google, Apple and Fider also act under their own privacy policies for their own services.",
        },
        {
          kind: "table",
          caption: "Service providers, their purpose, location and transfer safeguard",
          head: ["Provider", "What for", "Where", "Safeguard"],
          rows: [
            [
              "Supabase Inc. (USA)",
              "Accounts and sign-in, backups, friends and shared data, coaching data, MuscleQuest Coach data and access requests.",
              "Stored in the EU (Ireland).",
              "Data stored in the EU. Access from outside the UK and EU: standard contractual clauses with the UK addendum.",
            ],
            [
              "Cloudflare, Inc. (USA)",
              "Exercise animations and app configuration, this website and its visit counts, the MuscleQuest Coach web app, the coach form's bot check and the email we receive for each access request.",
              "Cloudflare's worldwide network.",
              "Standard contractual clauses with the UK addendum.",
            ],
            [
              "Resend, Inc. (USA)",
              "Sending sign-in and password reset codes, and the welcome email to approved trainers.",
              "USA",
              "Standard contractual clauses with the UK addendum.",
            ],
            [
              "SmartBear Software Inc. (Bugsnag, USA)",
              "Error reports and performance data from the app and MuscleQuest Coach.",
              "USA",
              "Standard contractual clauses with the UK addendum.",
            ],
            [
              "650 Industries, Inc. (Expo, USA)",
              "App updates, app launch counts, crash reports and startup performance (EAS Update, EAS Insights, EAS Observe).",
              "USA",
              "Standard contractual clauses with the UK addendum.",
            ],
            [
              "Formspree, Inc. (USA)",
              "The account deletion form on this website.",
              "USA",
              "Standard contractual clauses with the UK addendum.",
            ],
            [
              "Fider",
              "Our feature board at musclequest.fider.io, if you use it.",
              "As set out in Fider's privacy policy.",
              "Fider's own terms.",
            ],
            [
              "Google (Google LLC, USA, and Google Ireland Ltd)",
              "Sign in with Google; Google Play, which distributes the app and gives us install statistics and crash reports.",
              "EU and USA",
              "Google's own safeguards under its privacy policy.",
            ],
            [
              "Apple (Apple Inc., USA, and its affiliates)",
              "Sign in with Apple and the App Store, once MuscleQuest is on iPhone.",
              "EU and USA",
              "Apple's own safeguards under its privacy policy.",
            ],
          ],
        },
        {
          kind: "p",
          html: "We are based in the United Kingdom. Data from the EU comes to us under the European Commission's adequacy decision for the United Kingdom, and data we store in the EU is covered by the UK's adequacy regulations for the European Economic Area. Where a provider processes data in the USA or elsewhere outside the UK and the EU, the transfer relies on the safeguard in the table: the European Commission's standard contractual clauses, with the UK International Data Transfer Addendum for UK data, or the EU-US Data Privacy Framework where the provider is certified under it. You can ask us for a copy of the safeguard at the address in <a href=\"#contact\">section 15</a>.",
        },
        {
          kind: "p",
          html: `For more information, see the privacy policies of ${ext("https://supabase.com/privacy", "Supabase")}, ${ext("https://www.cloudflare.com/privacypolicy/", "Cloudflare")}, ${ext("https://resend.com/legal/privacy-policy", "Resend")}, ${ext("https://docs.bugsnag.com/platforms/android/playstore-privacy/", "Bugsnag")}, ${ext("https://expo.dev/privacy", "Expo")}, ${ext("https://formspree.io/legal/privacy-policy/", "Formspree")}, ${ext("https://www.fider.io/legal/privacy", "Fider")}, ${ext("https://policies.google.com/privacy", "Google")} and ${ext("https://www.apple.com/legal/privacy/", "Apple")}.`,
        },
        { kind: "h3", id: "firebase", html: "Versions before 2.0 (Google Firebase)" },
        {
          kind: "p",
          html: "Versions of MuscleQuest before 2.0 used Google Firebase for accounts, backups, shared data, usage analytics and crash reports. Version 2.0 moved accounts, backups and shared data to Supabase without any action from you, and versions 1.6 and 1.7 now ask you to update. Older versions keep using Firebase until you update, and for a short time we keep copying what they save to Supabase. After that, the data in Firebase is locked so that no app can read or change it, and kept only as a safety copy until our Supabase setup has automated backups of its own; then it is deleted. If you delete your account, we also delete your data from that copy.",
        },
      ],
    },
    {
      id: "retention",
      title: "9. How long we keep data",
      blocks: [
        {
          kind: "ul",
          items: [
            "<strong>Data on your phone</strong>: until you delete it in the app or uninstall the app. We never receive it unless you back it up or share it.",
            "<strong>Your account and profile</strong>: until you delete your account. <a href=\"/delete-account/\">Deleting your account</a> in the app immediately removes your account, profile, friendships, shared data and backups. You choose whether to keep the training data on your phone. If you can't use the app, the form on that page takes up to 30 days.",
            "<strong>Backups</strong>: until you delete your account. Backup files left behind by a deleted account are removed automatically within about a day.",
            "<strong>Shared data</strong>: until you remove it in the app or delete your account. Turning off sharing for a category stops its items being shared automatically but does not remove what is already shared; use \"Delete all shared data\" in the app for that. Copies that friends have already added to their own library stay on their devices.",
            "<strong>Declined friend requests</strong>: the record that blocks a new request is deleted after the 30 days.",
            "<strong>Limits on requests</strong>: the counters behind the limits on invite codes and uploads hold only an account ID and a count, and are deleted within two days.",
            "<strong>Data shared with a trainer</strong>: kept by the trainer's organisation for the coaching relationship plus 3 years, unless it decides otherwise, or until you ask for it to be erased; we erase it within 30 days of your request, and when the organisation asks us to or closes its account (<a href=\"#coaching\">section 5</a>).",
            "<strong>Trainer accounts</strong>: until you or your organisation ask us to delete them (<a href=\"#trainers\">section 6</a>).",
            "<strong>Access requests for MuscleQuest Coach</strong>: 12 months after we have handled them (<a href=\"#coach-access\">section 7</a>).",
            "<strong>Emails and deletion requests</strong>: 2 years after the last message in the conversation, so we can answer follow-up questions and show that we handled a request.",
            "<strong>Diagnostics</strong>: error reports and diagnostics already sent to Bugsnag and Expo are kept for the retention period of our plan with each provider, then deleted by them. They are not removed when you delete your account.",
            "<strong>Database backups</strong>: we keep encrypted backups of our database and backup storage for up to 30 days, so we can recover from a technical failure. When you delete your account, or when data a trainer held about you is erased, that data leaves these backups within 30 days, as older backups are deleted. This includes any copy of a backup that we store off the backup machine, which we delete by hand on the same schedule.",
          ],
        },
        {
          kind: "p",
          html: "Once MuscleQuest is on iPhone, if you signed in with Apple, deleting your account also asks Apple to revoke MuscleQuest's access to your Apple ID (<a href=\"#ios\">section 13</a>). If you were connected to a trainer, deleting your account also asks for the data your trainer's organisation holds to be erased (<a href=\"#coaching\">section 5</a>).",
        },
      ],
    },
    {
      id: "rights",
      title: "10. Your rights",
      blocks: [
        { kind: "p", html: "You have the right to:" },
        {
          kind: "ul",
          items: [
            "<strong>access</strong> the personal data we hold about you and get a copy (Art. 15)",
            "have inaccurate data <strong>corrected</strong> (Art. 16)",
            "have your data <strong>erased</strong> (Art. 17)",
            "<strong>restrict</strong> how we use your data (Art. 18)",
            "receive your data in a portable format, or have it sent to another provider (<strong>data portability</strong>, Art. 20)",
            "<strong>withdraw your consent</strong> at any time, without affecting what we did before you withdrew it (Art. 7(3))",
            "not be subject to a decision based solely on automated processing (Art. 22); MuscleQuest makes no such decisions",
          ],
        },
        {
          kind: "p",
          html: "<strong>Right to object (Art. 21).</strong> Where we process your data on the basis of our legitimate interests (Art. 6(1)(f)), you have the right to object at any time, on grounds relating to your particular situation. We then stop, unless we have compelling legitimate grounds that override your interests, rights and freedoms, or need the data to establish, exercise or defend legal claims.",
        },
        {
          kind: "p",
          html: `<strong>How to use your rights.</strong> Much of this you can do in the app: export your training data (Settings, Data and backup, Export training data), delete shared data, pause or end sharing with a trainer, and delete your account. For anything else, email ${support}. We answer within one month, and may ask you to confirm that the account is yours.`,
        },
        {
          kind: "p",
          html: `<strong>Complaints.</strong> You can complain to a data protection supervisory authority. Ours is the UK Information Commissioner's Office (ICO), ${ext("https://ico.org.uk/make-a-complaint/", "ico.org.uk/make-a-complaint")}. If you live in the European Union, you can also complain to the data protection authority where you live (${ext("https://www.edpb.europa.eu/about-edpb/our-members_en", "list of EU authorities")}). We would be glad to hear from you first, so we can try to put it right.`,
        },
      ],
    },
    {
      id: "children",
      title: "11. Children",
      blocks: [
        {
          kind: "p",
          html: `MuscleQuest is meant for people aged 16 and over. Don't create an account, share with friends or connect to a trainer if you are under 16. If we learn that an account belongs to someone under 16, we delete it. If you are a parent and think your child has given us data, email ${support}.`,
        },
      ],
    },
    {
      id: "website",
      title: "12. This website",
      blocks: [
        {
          kind: "ul",
          items: [
            "<strong>Hosting</strong>: this website is served by Cloudflare. To deliver a page, Cloudflare processes your IP address and the technical details your browser sends.",
            "<strong>Visit counts</strong>: Cloudflare Web Analytics counts page views. It does not use cookies and does not track you across sites. It processes your IP address while the page loads but does not store it as an identifier for you.",
            "<strong>Account deletion form</strong>: if you use the form on the <a href=\"/delete-account/\">account deletion page</a>, the name, email address and message you enter, and the page's language, are sent to us through Formspree so we can process your request.",
            "<strong>Coach access form</strong>: Cloudflare Turnstile, the bot check on the form on the coach page, loads only when you come near the form or start using it (<a href=\"#coach-access\">section 7</a>).",
            "<strong>Cookies</strong>: this website sets no cookies of its own.",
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
          html: "MuscleQuest is not yet available on iPhone. When it is, the following applies as well:",
        },
        {
          kind: "ul",
          items: [
            "<strong>Sign in with Apple</strong>: we receive the name and email address you choose to share. Apple sends the name only the first time you sign in, and if you choose Hide My Email, we receive a relay address from Apple (ending in @privaterelay.appleid.com) instead of your real one. Friends can then find you only by that relay address.",
            "<strong>Deleting your account</strong>: if you signed in with Apple, the app asks you to confirm with Apple once more and then asks Apple to revoke MuscleQuest's access to your Apple ID. You can also stop using Sign in with Apple for MuscleQuest at any time in your iPhone's Apple ID settings.",
            "<strong>App Store</strong>: Apple distributes the app, handles downloads, updates and reviews under its own privacy policy, and gives us install statistics and, if you agreed to share diagnostics with app developers, crash reports.",
            "<strong>Advertising identifier</strong>: MuscleQuest does not use the advertising identifier (IDFA) and does not track you.",
            "<strong>Lock screen</strong>: the lock screen shows the rest alert, and you control notification previews in the iPhone's Settings.",
          ],
        },
      ],
    },
    {
      id: "changes",
      title: "14. Changes to this policy",
      blocks: [
        {
          kind: "p",
          html: "We update this policy when MuscleQuest or the law changes, and change the date at the top. If a change needs your consent, for example to share new kinds of data with a trainer, we ask for it in the app first.",
        },
      ],
    },
    {
      id: "contact",
      aliases: ["contact-us"],
      title: "15. Contact",
      blocks: [
        {
          kind: "p",
          html: `For any question about this policy or your data, email ${support}, or write to Joseph Bouqdib, Apt 106, 1 Espalier Gardens, London NW6 2DQ, United Kingdom. For MuscleQuest Coach access requests, email ${coachMail}.`,
        },
      ],
    },
  ],
};
