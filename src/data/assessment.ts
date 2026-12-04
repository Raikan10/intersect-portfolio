// The AI readiness self-assessment that the site's WebMCP tools offer to a
// visitor's own AI assistant. Two parts, the way a diagnostic is run:
//   1. Where you are on the ladder (one question per level, Record to Anticipate).
//   2. Whether you are ready to move (process, ownership, data access, adoption).
// Scoring runs in the browser. Nothing is sent to Intersect unless the visitor
// later chooses to send it.
import { ladder } from "./site";

type Option = { key: "a" | "b" | "c"; text: string };
type Question = { id: string; part: "ladder" | "readiness"; level?: number; topic: string; question: string; options: Option[] };

export const assessmentIntro =
  "Nine multiple-choice questions, about five minutes. The first five place the company on the AI-native ladder (Record, Report, See, Act, Anticipate); the last four check whether it is ready to move up a level. Answer for the company as it works today, not as it is meant to work. Scoring happens on the page; nothing is sent to Intersect unless you choose to send it.";

export const questions: Question[] = [
  { id: "q1", part: "ladder", level: 1, topic: "Record", question: "Where do orders, invoices, calls and customer details live today?", options: [
    { key: "a", text: "Mostly on paper, WhatsApp or personal spreadsheets" },
    { key: "b", text: "Partly in a system (Tally, an ERP or a CRM), partly outside it" },
    { key: "c", text: "Almost everything is entered in a system of record" },
  ] },
  { id: "q2", part: "ladder", level: 2, topic: "Report", question: "How does leadership get the monthly numbers (the MIS)?", options: [
    { key: "a", text: "There is no regular MIS; numbers are pulled when someone asks" },
    { key: "b", text: "Someone compiles it by hand in Excel, and it takes days" },
    { key: "c", text: "It is produced from the systems with little or no manual work" },
  ] },
  { id: "q3", part: "ladder", level: 3, topic: "See", question: "Can managers see today's sales, stock or collections without asking anyone?", options: [
    { key: "a", text: "No, they wait for a report or call someone" },
    { key: "b", text: "Some dashboards exist, but they are partial, late or rarely opened" },
    { key: "c", text: "Yes, live dashboards that people use every day" },
  ] },
  { id: "q4", part: "ladder", level: 4, topic: "Act", question: "When a routine event happens (a payment goes overdue, stock runs low, a lead comes in), what triggers the follow-up?", options: [
    { key: "a", text: "A person notices it and acts by hand" },
    { key: "b", text: "Some alerts or automations exist, but people still do the work" },
    { key: "c", text: "Software acts on written rules; people handle only the exceptions" },
  ] },
  { id: "q5", part: "ladder", level: 5, topic: "Anticipate", question: "How are buying, dispatch and staffing planned?", options: [
    { key: "a", text: "On experience and judgement" },
    { key: "b", text: "Spreadsheet forecasts built from past data" },
    { key: "c", text: "Models forecast demand and propose plans; people review and approve" },
  ] },
  { id: "r1", part: "readiness", topic: "Process clarity", question: "Could someone write down, step by step, how your most time-consuming process actually runs today?", options: [
    { key: "a", text: "No, it lives in people's heads and varies by person" },
    { key: "b", text: "Roughly, with plenty of exceptions" },
    { key: "c", text: "Yes, it is written down and mostly followed" },
  ] },
  { id: "r2", part: "readiness", topic: "Ownership", question: "Is there a named leader who owns process change and can make decisions on it?", options: [
    { key: "a", text: "No one owns it" },
    { key: "b", text: "Someone does it alongside their main job" },
    { key: "c", text: "Yes, with the authority and a budget to act" },
  ] },
  { id: "r3", part: "readiness", topic: "Data access", question: "Can you get data out of your main systems (exports, database access or an API)?", options: [
    { key: "a", text: "No, or only through the vendor, slowly" },
    { key: "b", text: "Exports only, by hand" },
    { key: "c", text: "Yes, direct access or an API" },
  ] },
  { id: "r4", part: "readiness", topic: "Adoption", question: "The last time a new tool was introduced, did the team actually use it?", options: [
    { key: "a", text: "Mostly not; people went back to the old way" },
    { key: "b", text: "Partly, in some teams" },
    { key: "c", text: "Yes, it became the normal way of working" },
  ] },
];

// Case studies that show the step from each level to the next.
const examples: Record<number, string[]> = {
  1: ["retail-chain-process-redesign", "tally-credit-control"],
  2: ["manufacturer-sales-mis"],
  3: ["manufacturer-sales-mis", "retail-chain-process-redesign"],
  4: ["tally-credit-control", "brand-claims-automation", "voice-lead-qualification", "activation-check-runner"],
  5: ["dealer-sales-copilot", "company-brain"],
};

const pts = { a: 0, b: 1, c: 2 } as const;

export type Answers = Record<string, string>;

export function scoreAssessment(answers: Answers) {
  const missing = questions.filter((q) => !(answers[q.id] in pts)).map((q) => q.id);
  if (missing.length) return { ok: false as const, error: `Answer every question with "a", "b" or "c". Missing or invalid: ${missing.join(", ")}.` };
  const score = (id: string) => pts[answers[id] as keyof typeof pts];

  // Level = how many rungs, from the bottom, are in place. Report counts once
  // a regular MIS exists, even by hand (that is what level 2 means on the
  // ladder); every other rung needs the "c" answer.
  const rungs = questions.filter((q) => q.part === "ladder");
  const need = (i: number) => (i === 1 ? 1 : 2);
  let level = 0;
  while (level < rungs.length && score(rungs[level].id) >= need(level)) level++;
  const next = level < 5 ? ladder[level] : null;
  const movingInto = next && score(rungs[level].id) === need(level) - 1 && score(rungs[level].id) > 0;
  const skipped = rungs.slice(level + 1).filter((q, k) => score(q.id) >= need(level + 1 + k)).map((q) => q.topic);

  const readinessQs = questions.filter((q) => q.part === "readiness");
  const readiness = readinessQs.reduce((s, q) => s + score(q.id), 0);
  const readinessBand =
    readiness <= 3 ? "Foundations first: fix ownership and process clarity before buying any AI."
    : readiness <= 6 ? "Ready for one focused first project with a measurable target."
    : "Ready to run several projects and scale what works.";
  const gaps = readinessQs.filter((q) => score(q.id) === 0).map((q) => q.topic);

  return {
    ok: true as const,
    level,
    level_name: level === 0 ? "Before Record" : ladder[level - 1].name,
    level_means: level === 0 ? "Core work is not yet captured in a system, so there is little for AI to work on." : ladder[level - 1].what,
    moving_into: movingInto ? next!.name : null,
    next_level: next ? { name: next.name, what_it_looks_like: next.what, first_step: next.us } : null,
    note_on_skipped_levels: skipped.length
      ? `Some work already happens at higher levels (${skipped.join(", ")}), but it rests on a lower level that is not finished. Fixing the lower level first usually makes the higher one pay off.`
      : null,
    readiness_score: `${readiness} of 8`,
    readiness: readinessBand,
    readiness_gaps: gaps,
    example_case_studies: (next ? examples[level + 1] : examples[5]).map((slug) => `https://buildintersect.com/work/${slug}/`),
    about_the_ladder: "Adapted from MIT CISR's enterprise AI maturity research: https://cisr.mit.edu/publication/2024_1201_EnterpriseAIMaturityModel_WeillWoernerSebastian",
    what_next: "Use this on your own, or share it with Intersect for a free diagnostic: the send_to_intersect tool shows you exactly what would be sent before anything leaves the page.",
  };
}
