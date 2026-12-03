---
title: "An AI receptionist that learned a dental practice's tone before it was allowed to reply"
client: "Private dental practices in the UK"
sector: "Healthcare"
function: "Customer"
industry: healthcare
summary: "Patients message dental practices on WhatsApp at all hours. We built a receptionist that answers, books and reschedules inside the practice's own booking system, and earns its way from watching to suggesting to replying on its own."
challenge: "Patient enquiries arrive on WhatsApp in the evening and at weekends, when reception is closed. Missed messages are missed patients."
approach: "A WhatsApp receptionist connected to the practice management system, rolled out in three modes: watch only, suggest replies for a person to approve, then reply on its own."
result: "Live at a practice since August 2026 and £12,000 (about ₹13 lakh) in additional bookings so far. Reviewing about 44 real conversations with the reception team showed one main failure, wrong fees, which a rulebook of evaluations now checks before every change."
published: 2026-12-02
services: ["ai-automation"]
principles: ["standard-vs-exceptions", "adoption"]
status: "Live"
order: 5
metrics:
  - value: "£12,000"
    label: "additional bookings (about ₹13 lakh)"
  - value: "3 modes"
    label: "watch, suggest, then reply"
  - value: "~44"
    label: "live conversations reviewed with reception"
tags: ["customer response", "WhatsApp", "healthcare", "human in the loop", "evaluations"]
systems: ["WhatsApp", "Practice management and booking system"]
timeToLive: "Live since August 2026"
withPeople: "Anything outside the receptionist's rules goes to the reception team with the conversation attached."
---

## The challenge

Patients message their dental practice on WhatsApp, often in the evening or at the weekend. Reception sees those messages the next morning, after the patient has booked somewhere else. The practice also has rules a new receptionist takes weeks to learn: which dentist sees which plan, which slots are kept for emergencies, and what each treatment costs.

## What we built

A receptionist on the practice's own WhatsApp number that answers questions, books, reschedules and qualifies new patients, working directly in the practice management system. When something falls outside its rules, it hands over to a person with the conversation attached.

## How it earns trust

The practice decides how much the receptionist can do.

1. **Watch.** It reads conversations and learns how the practice talks. It sends nothing.
2. **Suggest.** It drafts every reply and a person approves it. This is where most practices start.
3. **Reply.** It answers on its own once the knowledge base is checked and the team is comfortable.

## What we learned

We sat with the head of reception and went through about 44 live conversations line by line. The main complaint was not tone or speed. It was fees, mostly for hygiene appointments, where the practice has about seven price variants. That became a rule set the receptionist is tested against before any change goes live.

## Status

Live and handled day to day by our team. The practice has taken £12,000 (about ₹13 lakh) in additional bookings through it so far.
