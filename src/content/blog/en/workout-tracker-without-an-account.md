---
title: "Why your workout tracker should not need an account"
description: "Your training log is personal data. Why it should live on your phone, work offline, export cleanly, and only reach the cloud when you choose."
date: 2026-12-09
draft: true
---

A training log is a quiet thing. A few numbers after each set, a date, maybe a note that your knee felt off. After a year it is hundreds of sessions. After five it is the most complete record of your body you own: what you lifted, how much you weighed, how often you trained, and the weeks you did not.

So it is worth asking a simple question before you trust an app with it: **where does all of that actually live?**

When I started building MuscleQuest, my answer was: on the phone in your pocket, unless you decide otherwise. This post is about why, and what that means in practice.

## What an account is really for

An account is a way of keeping your data on someone else's computer and proving it is yours. There are good reasons to want that:

- **Backups**, so a lost or broken phone does not take your history with it.
- **Moving to a new phone** without starting from zero.
- **Sharing**, with friends or with a trainer.

None of those has anything to do with logging a set of squats. Writing "80 kg, 8 reps" into a phone needs a phone. If an app asks you to sign up before your first workout, it is worth wondering what the account is for, because it is not for the logging.

## Your training data is more personal than it looks

It is easy to think of a workout log as harmless. But body weight, body fat, measurements and notes about pain or sleep are health data, and the pattern of when you train says a lot about your routine.

Health and fitness apps do not have a spotless record with this kind of data. A [2021 study in The BMJ](https://doi.org/10.1136/bmj.n1248) looked at more than 15,000 free health and fitness apps on Google Play: 88% contained code that could collect user data, and more than a quarter had no privacy policy at all. The US Federal Trade Commission [reminds people](https://www.consumer.ftc.gov/blog/2021/01/does-your-health-app-protect-your-sensitive-info) that, unlike your doctor, these apps may not be covered by health privacy laws, and suggests comparing privacy protections when choosing one.

None of this means any particular app is doing something wrong. It means the safest data is data that never had to travel. If your log never leaves your phone, there is nothing on a server to leak, sell or lose.

## The four things I wanted

When I wrote down what a workout tracker should do with my data, it came to four rules:

1. **It lives on the phone.** Plans, workouts, history and measurements are stored on the device.
2. **It works offline.** A basement gym with no signal should not stop you logging a set.
3. **I can take it with me.** A proper export, in formats other software can read.
4. **Backups are my choice.** If I want a copy in the cloud, I ask for one.

## How MuscleQuest handles it

The first time you open MuscleQuest, the sign-in screen has a **Not now** button. Tap it and you go straight to the app. You can sign in later from Settings, or never.

Without an account you get every training feature: plans, logging, the rest timer, weight suggestions, stats and history. Everything is stored on your phone. Signing in, with Google or with your email and a password, adds three things: cloud backups, friends and sharing, and training with a trainer. Those are exactly the features that need a server.

I want to be precise about what still uses the internet, because "nothing ever leaves your phone" would not be true. The app downloads its own updates and the exercise animations. When something goes wrong, it sends crash and error reports so I can fix the fault; those reports do not contain your training data, and the app does not add your name or email to them. The [privacy policy](/privacy-policy/) lists every service involved and exactly what each one receives.

## Backups are your call

If you sign in, open You, then Settings, then **Data and backup**, and tap **Back up now**. The backup is stored in the EU and only your account can read it. On a new phone, sign in with the same account and tap **Restore**.

Two details matter more than they sound:

- **A failed backup never replaces your last good one.** Backups alternate between two copies, and the app only switches over once the new copy has fully uploaded. A connection that drops halfway leaves your previous backup intact.
- **The app reminds you, but does not decide for you.** If your last backup is more than 30 days old and you have trained since, a reminder appears on the home screen. If you have logged a few workouts without an account, it tells you they are only stored on this phone and offers sign-in. Tap Later to put a reminder off for two weeks; the sign-in one also has Don't remind me.

Backups are not automatic, and that is deliberate: nothing goes to the cloud unless you tap the button. The trade-off is that it is your job. If you never sign in and never export, your history exists in one place, and a phone dropped in a canal takes it with it. Which brings me to the part I think matters most.

## Export is the real test

Any app can say your data is yours. The test is whether you can walk away with it.

In MuscleQuest, open **Data and backup** and tap **Export training data**. You pick a folder on your phone, and choose one of two formats:

- **CSV** gives you two spreadsheet files: your sets and your body measurements. Open them in any spreadsheet and you can chart, sort and filter your whole history.
- **JSON** gives you one file with everything, including your plans and custom exercises.

Weights are in kilograms and distances in metres, whatever units you use in the app, so the numbers mean the same thing everywhere. Export works without an account, so it doubles as a backup you keep yourself: copy the file to a computer or a USB stick every month or so and you are covered.

If you ever delete your account, the app asks whether to keep your training history on the phone. Keep it, and you carry on using MuscleQuest without an account, as if you had never signed in.

## Questions to ask of any tracker

Whatever app you use, these are worth five minutes:

1. **Can I log a workout without signing up?** If not, find out what the account is for.
2. **Does it work with flight mode on?** Try it once at home before you rely on it in a gym.
3. **Can I export everything, in a format I can open?** A screenshot of a chart is not an export.
4. **Where do backups go, and who decides when they happen?**
5. **What does the privacy policy say is sent, and to whom?** A good one names its services.

If the answers are clear, you can trust the app with years of training. If they are vague, that tells you something too.

You can read how the rest of the app works in the [help guide](/help/), or see the short version on the [free workout tracker](/free-workout-tracker/) page.

MuscleQuest is free on Android, with no ads and no account needed.
