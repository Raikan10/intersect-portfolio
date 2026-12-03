---
title: "A companion app for an invite-only founder retreat, shipped in seven weeks"
client: "An invite-only founder retreat in Tuscany"
sector: "Founders and communities"
function: "Customer"
industry: owners-investors
summary: "Founders at a week-long retreat fill notebooks they never read again. We built an invite-only iPhone app that turns handwritten notes and session audio into each founder's takeaways and a 90-day plan, and shipped it before the retreat began."
challenge: "Founders leave a week of sessions with handwritten notes, scattered thoughts and no plan. The organisers wanted every attendee to leave with something they would actually use."
approach: "An invite-only iPhone app: photograph handwritten notes, record group sessions with consent, and get takeaways, a 90-day plan and a retreat recap, plus an operator dashboard for the organisers."
result: "Approved on the App Store and live from the first day of the retreat. Running it live taught us where the system broke, and the fixes went in during the week."
published: 2026-12-02
services: ["ai-automation"]
principles: ["fixed-scope", "removes-steps"]
status: "Shipped, used live"
order: 9
metrics:
  - value: "~7 weeks"
    label: "from scope to App Store approval"
  - value: "3"
    label: "AI agents: handwriting, audio, synthesis"
  - value: "Day 1"
    label: "live at the retreat"
tags: ["mobile app", "handwriting recognition", "audio", "events", "founders"]
systems: ["iPhone app", "Operator dashboard"]
timeToLive: "About 7 weeks"
---

## The challenge

The organisers run invite-only retreats for founders. A week of sessions produces notebooks full of ideas that nobody reads again. They wanted each founder to leave with their own takeaways and a plan, without turning the retreat into a surveillance exercise. The brief was strict: three onboarding questions at most, one output worth coming back for, and nothing that feels like being watched.

## What we built

An iPhone app with invite-code login, so only attendees get in.

- **Notes.** Founders photograph handwritten pages. A handwriting agent cleans and transcribes them.
- **Sessions.** Group sessions are recorded with consent and turned into a clean write-up.
- **Plan.** A synthesis agent combines notes, session write-ups and the founder's own goals into takeaways and a 30/60/90-day plan.
- **Recap.** A retreat recap each founder receives at the end, and an operator dashboard for the organisers.

## What running it live taught us

The app was approved a few days before the retreat, after we switched from Apple sign-in to invite codes. During the week we found that processing several recordings at once crashed the synthesis step, so we ran them one at a time while the fix went in. Takeaway quality was the hardest part, and the organisers' feedback after the retreat fed straight into the next version.

## Status

Shipped and used at the retreat. The organisers are now planning further retreats around it.
