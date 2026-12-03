---
title: "A consultation scribe for a hospital where every note is still on paper"
client: "A multi-speciality hospital in South India"
sector: "Healthcare"
function: "Operations"
industry: healthcare
summary: "Doctors write on paper and staff re-type medicines and tests afterwards. We are building a scribe that listens to the consultation in Tamil and English and drafts the notes, running on the hospital's own servers so patient data never leaves the building."
challenge: "No device in the consultation rooms, notes and prescriptions on paper, and staff re-keying them into the hospital system. Patient data cannot leave the hospital."
approach: "Start with a recorder, not AI. A tablet and microphone record the consultation against the patient's token number, and transcription runs on the hospital's own server."
result: "In progress. The recorder is installed in the first consultation room. Level one, an automatic summary, will be checked against the doctors' own written notes before anything else is built."
published: 2026-12-02
services: ["ai-readiness-assessment", "ai-automation"]
principles: ["messy-processes", "when-not-to-build"]
status: "In progress"
order: 10
metrics:
  - value: "0"
    label: "devices in consultation rooms at the start"
  - value: "On-site"
    label: "transcription, data stays in the hospital"
  - value: "4 levels"
    label: "summary, doctor's format, prescription, orders"
tags: ["healthcare", "speech to text", "Tamil", "on-premise", "clinical notes"]
systems: ["Tablet and microphone recorder", "Transcription on the hospital's own server"]
---

## The challenge

The hospital asked for an AI scribe. On the first visit we found that there was no device of any kind in the consultation rooms. Doctors write on paper, and staff key in the medicines and tests afterwards. Consultations happen in Tamil and English, and sometimes Hindi, Malayalam or Telugu. Patient data cannot leave the hospital.

## What we are doing

The first job was not AI. It was getting a recorder into the room.

- A tablet with a wireless microphone records each consultation against the patient's token number, inside the hospital's own system.
- Recordings go to a server in the hospital. Transcription and summaries run there.
- The hospital's team builds the screens where the doctor reviews, edits and signs off.

## Four levels, one at a time

1. An automatic summary of the consultation.
2. A summary in the doctor's own format and headings.
3. A drafted prescription.
4. Drafted orders for labs and imaging.

Level one has to match the doctors' existing written notes, which we photograph and compare against, before level two starts.

## Status

In progress. The numbers above describe the starting point and the plan, not results.
