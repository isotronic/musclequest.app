---
title: "Programming progression for 20 clients without a spreadsheet"
description: "How to run progression across a full client list: rep ranges, fixed increments, a weekly review and clients' logs that decide the next step."
date: 2026-12-09
draft: true
---

Writing a good plan for one client is the easy part. The hard part comes three weeks later, when the plan has to move: this client's squat is ready for more weight, that client has been stuck on the same row for a month, and a third has not logged anything since Tuesday.

With five clients you can hold that in your head. With twenty you cannot. Twenty clients training three times a week, six exercises a session, is about 360 exercise entries a week, and each one carries a small decision: same again, more reps, or more weight.

The usual answer is a spreadsheet per client, a chat thread and a lot of memory. It works until it does not. Here is a way of programming progression that survives a full client list, and how I built MuscleQuest's coaching tools to carry the bookkeeping.

## Where it goes wrong

The failures are rarely about programming knowledge. They are about information.

- **The data arrives late or not at all.** A client sends a screenshot on Sunday night, or a message that says "legs went well". You cannot progress a squat from "went well".
- **The data is messy.** Wrong units, a set logged twice, the leg press written down as "machine thing".
- **Every decision is made from scratch.** Without a rule, each lift for each client becomes a judgement call, and judgement calls made at 10 pm on a Sunday are not your best ones.
- **Nobody notices a stall.** The client who repeats 60 kg for 8 for five weeks does not complain. They just stop seeing progress, and some stop coming.

## Decide the rule once, per plan

The most useful change for a large client list is to stop deciding progressions lift by lift and write the rule into the plan. For most clients that rule is double progression. Every exercise gets a rep range, say 8 to 10. The client keeps the weight and adds reps until they reach the top of the range, then the weight goes up by one step and they work back up from the bottom. I wrote about it in more detail in [Double progression: how to know when to add weight](/blog/double-progression/).

It suits coaching at scale because it is objective ("reached the top of the range" is in the log, you did not need to watch the set), it moves in small earned steps that are hard to get badly wrong, and clients understand it: "get 10 on your first sets, then we add weight".

Published guidance on progression says much the same thing: increase the load once the client can do one or two reps more than the target in two sessions running, with a smaller jump for small muscle groups and a bigger one for large ones.

You still have to choose where "the top" counts. Requiring every working set to reach it is cautious and can hold a client at one weight for weeks, because the last set is always the most tired. Looking at the first two working sets is a fair middle ground, and it is the version I use.

## Fix your increments in advance

The second half of the rule is how big a step is. Decide it once per plan, by equipment:

- **Barbell:** usually 2.5 kg.
- **Dumbbells:** the next pair up, often 2 kg.
- **Cables and machines:** one plate or pin, often 2.5 kg, but it depends on the stack.

Then override it where needed: a lateral raise may want a smaller step than the rest of the plan. Fixed increments stop a jump that drops the client below the range, or a step their gym cannot make.

## Write down what holds the weight

Decide in advance what keeps the weight where it is, even when the reps are there:

- the client rated the exercise as hard, or the last reps were a grind;
- they reported pain;
- they missed sessions, were ill or slept badly for a week.

A client who falls short at the same weight two or three sessions in a row needs a step back or a change of plan, not another attempt.

## Review by exception, on a fixed day

Once the rule does the routine work, you stop reading every set and look for what needs you:

- a progression the rule wants to make that you want to check first;
- a client who has gone quiet;
- a client who changed the plan during a session, or wants to;
- a stall: the same weight and reps for three or more sessions.

A fixed review slot, once or twice a week, works better than reacting to every message, and clients get a predictable rhythm.

## Make the log easy to keep

Everything above depends on accurate logs, and the way to get them is to make logging take less effort than not logging: the target already in the field, one tap to confirm a set, nothing to type unless something changed. A client who has to type "60" and "8" twenty times a session will round it or do it from memory in the changing room.

Deviations should be visible, too. If a client swaps the squat for a leg press because the rack was taken, you want to see a swap, not a squat that suddenly got heavier.

## How MuscleQuest's coaching does it

I built MuscleQuest as a free workout tracker, then built the coaching tools so trainers can plan in the browser while their clients train in the app. They are built around the approach above.

**Plans carry the rule.** In the plan builder you write rep ranges for every exercise, and blocks can have week-by-week targets and deload weeks. Templates can be reused across clients.

**You choose the progression mode per plan.** In Plan settings, each plan has a Progression mode:

- **Manual:** no suggestions; you progress the client by editing the plan.
- **Suggest:** the app suggests progressions to the client without waiting for you, and you see them too.
- **Approve:** suggestions wait for you to approve, edit or reject them before the client sees them.

The suggestions follow the double progression rule above: more reps while the client works through the range, and the next weight step once their first two working sets reach the top and they did not rate the exercise as hard. Reported pain holds the weight instead.

**Increments are yours.** Plan settings has increments per equipment class (barbell, dumbbell, cable, machine), and each exercise can have its own increment in its details. Suggestions use those steps.

**The review comes to you.** The client list has a **Needs you** filter for clients with something waiting, and **Start review** walks you through them one client at a time. On each client's overview, the Review panel holds their pending suggestions with Approve, Edit and Reject. A **Slipping** filter shows clients who have gone quiet or are training well under their plan.

**You see what actually happened.** Completed workouts arrive set by set, with weight, reps, effort and the client's notes. Sessions are marked with their changes from the plan, such as an exercise swapped or a set skipped, so you can tell a swap from a lift that changed.

**Clients can suggest changes, if you let them.** With the Propose plan changes permission on, a client can suggest a change to the plan after a session. You answer with Accept, which updates the plan, or Keep my plan, which leaves it as it is.

**Conversations stay with the training.** Each client has one message thread with you, beside their plan and history. From a session, an exercise row or a plan, **Message about this** starts a message with a link to it, so "your second set looked slow" arrives attached to the set it is about. Clients can do the same from a past workout in the app, and a message written without signal is sent once the phone is back online. An unread message puts the client in **Needs you**.

**Logging is quick, even offline.** Each set on the client's phone is filled in from your target, and one tap logs it. Clients log offline, and the session reaches you once the phone is back online. Plan changes reach their phone the next time they open the app.

The client side is the free MuscleQuest app on Android, with no ads.

## The short version

Progression for many clients is mostly an information problem. Give every exercise a rep range, fix your increments, write down what holds the weight, review on a fixed day, and make logging easy. Then let the logs make the routine decisions.

If you want to try it with your own clients, [MuscleQuest Coach](/coach/) has the details, pricing and early access.
