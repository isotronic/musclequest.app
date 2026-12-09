---
title: "Training in a basement gym with no signal"
description: "How to log every set, keep the rest timer honest with the screen off and lose nothing when the app closes, in a gym where your phone has no signal."
date: 2026-12-09
draft: true
---

Plenty of good gyms are underground. Old warehouses, hotel basements, the room under a leisure centre where the squat racks live. They have heavy dumbbells, chalk and no phone signal at all.

That last part used to bother me more than it should have. I would finish a set, open my log, and watch a loading spinner while my rest ran out. Or I would type everything in, the app would quietly fail to save, and the session would be gone by the time I got upstairs.

When I built MuscleQuest, training without signal was one of the first things I tested. Here is what goes wrong in a gym like that, what the app does about it, and a few habits that help whatever you use.

## Why some apps struggle underground

An app that saves your workout to a server first has to wait for the server. With no signal, the save either hangs, fails, or sits in a queue you cannot see. Then there is the timer: phones work hard to save battery while the screen is off, and that can delay or stop anything an app tries to do in the background.

So there are two separate problems to solve: **saving your sets** and **timing your rest**. They have different answers.

## Saving your sets: keep everything on the phone

MuscleQuest stores your plans, workouts, history and stats on your phone. When you log a set, it is written there and then, with nothing to wait for. A basement with no signal is no different from a flat with wifi.

What needs a connection is short, and none of it is logging:

- **Signing in**, backing up and restoring.
- **Friends and sharing.**
- **Sending workouts to a trainer**, if you have one. Workouts logged offline wait on your phone and go out at the next sync once you are back online.
- **Exercise animations, the first time you open each one.** After that they are kept on the phone. To have them all before you go underground, open You, then Settings, then **Data and backup**, and tap **Download all exercise animations**. It is about 100 MB, so do it on wifi.

The app does not need an account for any of the training side, either. If you skip sign-in, nothing in your session needs the internet apart from those first animation downloads.

## Timing your rest with the screen off

This is the harder problem, and it is worth understanding even if you never use MuscleQuest.

To save battery, Android puts the phone into a low-power state when the screen is off and it is sitting still. Scheduled alerts can be held back until the phone wakes. Android's [developer documentation](https://developer.android.com/develop/background-work/services/alarms) says an ordinary scheduled alarm can arrive up to an hour after its time, or later while battery saving is in effect. An alert that has to fire at an exact moment needs a special permission, **Alarms & reminders**, which on recent versions of Android is not granted to newly installed apps: you allow it yourself in system settings. Some phone makers add their own battery savers on top, and those can close background apps outright; the site [Don't kill my app](https://dontkillmyapp.com/) keeps a guide for each brand.

For a 90-second rest, "within the hour" is useless. MuscleQuest deals with it in two layers.

**The workout on your lock screen.** On Android 8 and later, **Show workout on lock screen** is on by default. While you train, a notification shows your current set and the rest countdown, and you can see it without unlocking your phone. When it is on, the end of your rest is cued by a short foreground service tied to that notification, so the alert arrives on time without any extra permission.

**A scheduled alert as the fallback.** If you turn the lock screen notification off, the end of each rest is a scheduled notification instead. That is where Alarms & reminders matters. In Settings, under **Workout and rest timer**, the **Rest alerts on time** row shows whether MuscleQuest has that permission. If it says "rest alerts may arrive late", tap it and allow alarms and reminders.

A few more settings in the same place are worth a look for a gym like this:

- **Rest alert sounds on silent** plays the alert at alarm volume, so a phone on silent still tells you when to lift. Do Not Disturb still applies.
- **Vibrate when a timer ends**, for when your headphones are in.
- **Keep screen on during workout**, if you would rather leave the phone face up on the bench and skip the lock screen altogether.

None of this works if notifications are off for the app, so allow them when the app asks.

## When the app closes mid-workout

Phones close apps. You take a call, open a music app, the system clears memory, the battery dies, or the app crashes. None of that should cost you a session.

MuscleQuest saves the workout in progress on the phone as you go. If the app closes, the home screen shows your workout in progress the next time you open it, and you carry on from where you were. The same goes for a phone that restarts.

If you come back much later, more than four hours after your last set, the app asks **Pick up where you left off?** and tells you when you started and when your last set was. You can **Resume**, **Finish and save** what you did, or **Discard** it. That covers the day you got called away halfway through and forgot about the workout until the evening.

## Habits that help in any gym without signal

Most of these apply to whatever you log with:

1. **Test it at home first.** Put your phone in flight mode, start a workout, log a set, let a rest run with the screen off. Better to find a problem on your sofa than under a bar.
2. **Download what you need on wifi.** Exercise demos, music, podcasts. Anything that streams will not stream underground.
3. **Allow notifications and exact alarms** for your training app, and check it is not restricted in your phone's battery settings. The menu names differ by brand.
4. **Turn off battery saver for the session** if your phone tends to switch it on. It can delay timers and background work.
5. **Know what is next before you go down.** Check your plan and last session's numbers upstairs, so you are not relying on anything online between sets. In MuscleQuest every set starts pre-filled with what you did last time, from the phone, which is half of what you need to apply [double progression](/blog/double-progression/).
6. **Back up when you are back in signal.** Logging offline is safe, but a phone that only exists in one place is not. Make a backup or an export part of the routine every few weeks. If you are curious how that works in the app, the [help guide](/help/) and the [privacy policy](/privacy-policy/) cover what goes where.

The [free workout tracker](/free-workout-tracker/) page has the short version of what the app does.

MuscleQuest is free on Android, with no ads and no account needed.
