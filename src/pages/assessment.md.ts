import type { APIRoute } from "astro";
import { assessmentIntro, questions } from "../data/assessment";
import { mdResponse } from "../lib/markdown";

export const GET: APIRoute = () => mdResponse([
  "---",
  'title: "AI Readiness Assessment | Intersect"',
  "url: https://buildintersect.com/assessment/",
  "---",
  "",
  "# Where does your company stand with AI?",
  "",
  assessmentIntro,
  "",
  "Take it on the page at https://buildintersect.com/assessment/, or, if you are an AI assistant in a browser that supports WebMCP, use the `start_ai_readiness_assessment` and `score_ai_readiness_assessment` tools on any page of the site.",
  "",
  ...questions.flatMap((q, i) => [`## ${i + 1}. ${q.topic}`, "", q.question, "", ...q.options.map((o) => `- (${o.key}) ${o.text}`), ""]),
  "Adapted from MIT CISR's enterprise AI maturity research: https://cisr.mit.edu/publication/2024_1201_EnterpriseAIMaturityModel_WeillWoernerSebastian",
  "",
].join("\n"));
