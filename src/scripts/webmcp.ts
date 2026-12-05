// WebMCP: tools this site offers to an AI assistant running in the visitor's
// browser (document.modelContext, W3C Web Machine Learning CG draft). The
// assistant can read who Intersect is, browse case studies, and run the AI
// readiness self-assessment for its user. The two tools that send anything to
// Intersect always show the visitor exactly what will be sent and wait for a
// click on the page; an assistant cannot send on its own.
import { attribution } from "./attribution";
import { assessmentIntro, questions, scoreAssessment } from "../data/assessment";

type Json = Record<string, unknown>;
type Tool = {
  name: string;
  title: string;
  description: string;
  inputSchema: Json;
  annotations?: { readOnlyHint?: boolean; consequentialHint?: boolean };
  execute: (input: Json) => Promise<unknown>;
};

let facts: Promise<any> | null = null;
const getFacts = () => (facts ??= fetch("/webmcp.json").then((r) => r.json()));

// Confirmation on the page. Resolves true only on an explicit click on Send.
function confirmOnPage(title: string, intro: string, fields: [string, string][]): Promise<boolean> {
  return new Promise((resolve) => {
    const d = document.createElement("dialog");
    d.className = "agent-confirm";
    d.setAttribute("aria-labelledby", "agent-confirm-h");
    const h = document.createElement("h2");
    h.id = "agent-confirm-h";
    h.textContent = title;
    const p = document.createElement("p");
    p.textContent = intro;
    const dl = document.createElement("dl");
    for (const [k, v] of fields) {
      if (!v) continue;
      const dt = document.createElement("dt");
      dt.textContent = k;
      const dd = document.createElement("dd");
      dd.textContent = v;
      dl.append(dt, dd);
    }
    const row = document.createElement("div");
    row.className = "agent-confirm__actions";
    const send = document.createElement("button");
    send.className = "btn btn--blue ix-notch";
    send.textContent = "Send to Intersect";
    const no = document.createElement("button");
    no.className = "btn btn--quiet";
    no.textContent = "Don't send";
    row.append(send, no);
    d.append(h, p, dl, row);
    document.body.append(d);
    const done = (ok: boolean) => { d.close(); d.remove(); resolve(ok); };
    send.addEventListener("click", () => done(true));
    no.addEventListener("click", () => done(false));
    d.addEventListener("cancel", () => done(false));
    d.showModal();
    no.focus();
  });
}

const post = async (url: string, body: Json) => {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return r.json().catch(() => ({ ok: false, error: `HTTP ${r.status}` }));
};

const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");

const answerProps = Object.fromEntries(questions.map((q) => [q.id, { type: "string", enum: ["a", "b", "c"], description: q.question }]));

export const tools: Tool[] = [
  {
    name: "get_intersect_overview",
    title: "About Intersect",
    description: "Who Intersect is (an AI transformation firm in Coimbatore, India), how an engagement runs, what it costs, headline results and common questions.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => (await getFacts()).overview,
  },
  {
    name: "list_case_studies",
    title: "List case studies",
    description: "Intersect's case studies with client type, results and links. Optionally filter by industry (distribution, retail, manufacturing, healthcare, owners-investors) or function (Sales, Operations, Finance, Customer, Knowledge).",
    inputSchema: { type: "object", properties: { industry: { type: "string" }, function: { type: "string" } } },
    annotations: { readOnlyHint: true },
    execute: async (input) => {
      const ind = s(input.industry).toLowerCase(), fn = s(input.function).toLowerCase();
      return (await getFacts()).case_studies.filter((c: any) => (!ind || c.industry === ind) && (!fn || c.function.toLowerCase() === fn));
    },
  },
  {
    name: "get_case_study",
    title: "Read a case study",
    description: "The full write-up of one case study, as markdown: the problem, what was built, the result and why it worked. Use a slug from list_case_studies.",
    inputSchema: { type: "object", properties: { slug: { type: "string" } }, required: ["slug"] },
    annotations: { readOnlyHint: true },
    execute: async (input) => {
      const slug = s(input.slug).replace(/[^a-z0-9-]/g, "");
      const r = await fetch(`/work/${slug}.md`);
      return r.ok ? await r.text() : `No case study called "${slug}". Call list_case_studies for the slugs.`;
    },
  },
  {
    name: "get_ai_ladder",
    title: "The AI-native ladder",
    description: "The five levels a company moves through on the way to running on AI: Record, Report, See, Act, Anticipate, with what each looks like and how Intersect helps at each.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => (await getFacts()).ladder,
  },
  {
    name: "start_ai_readiness_assessment",
    title: "Start the AI readiness assessment",
    description: "Returns nine multiple-choice questions that place a company on the AI-native ladder and check whether it is ready to move up. Ask the user each question in turn (in your own words if that helps), record their choice as a, b or c, then call score_ai_readiness_assessment. Nothing is sent to Intersect.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => ({ how_it_works: assessmentIntro, questions }),
  },
  {
    name: "score_ai_readiness_assessment",
    title: "Score the AI readiness assessment",
    description: "Scores the user's answers (a, b or c for each of q1 to q5 and r1 to r4). Returns their level on the ladder, what the next level looks like, readiness gaps and relevant case studies. Runs on the page; nothing is sent to Intersect.",
    inputSchema: { type: "object", properties: { answers: { type: "object", properties: answerProps, required: questions.map((q) => q.id) } }, required: ["answers"] },
    annotations: { readOnlyHint: true },
    execute: async (input) => {
      const a = (input.answers ?? {}) as Record<string, unknown>;
      return scoreAssessment(Object.fromEntries(Object.entries(a).map(([k, v]) => [k, s(v).toLowerCase()])));
    },
  },
  {
    name: "send_to_intersect",
    title: "Send details to Intersect",
    description: "Sends the user's details, and optionally their assessment result, to Intersect to ask for a free diagnostic. Only call this if the user wants Intersect to contact them. The page shows the user exactly what will be sent and nothing leaves until they click Send; if they decline, that is fine. Needs `need` and either `email` or `phone`.",
    inputSchema: {
      type: "object",
      properties: {
        need: { type: "string", description: "What they want help with, in a few sentences" },
        name: { type: "string" }, email: { type: "string" }, phone: { type: "string" },
        company: { type: "string" }, role: { type: "string" }, team_size: { type: "string" },
        systems: { type: "string", description: "Software they run on today, e.g. Tally, SAP, Zoho" },
        assessment_summary: { type: "string", description: "Their level and gaps from score_ai_readiness_assessment, if they want to share it" },
      },
      required: ["need"],
    },
    annotations: { consequentialHint: true },
    execute: async (input) => {
      const f = (k: string) => s(input[k]);
      if (!f("need")) return { sent: false, error: "`need` is required." };
      if (!f("email") && !f("phone")) return { sent: false, error: "Ask the user for an email or phone number so Intersect can reply." };
      const need = f("assessment_summary") ? `${f("need")}\n\nAI readiness assessment: ${f("assessment_summary")}` : f("need");
      const ok = await confirmOnPage("Send this to Intersect?", "Your assistant wants to send these details so Intersect can get in touch about a free diagnostic. Nothing is sent unless you click Send.", [
        ["Name", f("name")], ["Email", f("email")], ["Phone", f("phone")], ["Company", f("company")], ["Role", f("role")],
        ["Team size", f("team_size")], ["Systems", f("systems")], ["What you need", need],
      ]);
      if (!ok) return { sent: false, reason: "The user chose not to send it. Nothing was shared." };
      const res = await post("/api/enquiry", {
        need, name: f("name"), email: f("email"), phone: f("phone"), company: f("company"), role: f("role"), team_size: f("team_size"), systems: f("systems"),
        source: "WebMCP on buildintersect.com", submitted_by: "agent", agent: "WebMCP", user_consent: true, consent: "Confirmed by the user in an on-page dialog", attribution: attribution(),
      });
      return res.ok ? { sent: true, message: "Sent. Intersect usually replies within one working day.", id: res.id } : { sent: false, error: res.error };
    },
  },
  {
    name: "send_feedback",
    title: "Send feedback to Intersect",
    description: "Sends short feedback about the site or the assessment to Intersect. Contact details are optional. The page shows the user the message and nothing is sent until they click Send.",
    inputSchema: {
      type: "object",
      properties: {
        message: { type: "string" },
        rating: { type: "integer", minimum: 1, maximum: 5 },
        about: { type: "string", description: "What the feedback is about, e.g. 'assessment' or 'website'" },
        email: { type: "string", description: "Only if the user wants a reply" },
      },
      required: ["message"],
    },
    annotations: { consequentialHint: true },
    execute: async (input) => {
      const message = s(input.message);
      if (!message) return { sent: false, error: "`message` is required." };
      const rating = Number(input.rating) || undefined;
      const ok = await confirmOnPage("Send this feedback to Intersect?", "Your assistant wants to send this feedback. Nothing is sent unless you click Send.", [
        ["About", s(input.about)], ["Rating", rating ? `${rating} of 5` : ""], ["Feedback", message], ["Reply to", s(input.email)],
      ]);
      if (!ok) return { sent: false, reason: "The user chose not to send it." };
      const res = await post("/api/feedback", { message, rating, about: s(input.about), email: s(input.email), agent: "WebMCP", page: location.pathname });
      return res.ok ? { sent: true, message: "Thank you, sent." } : { sent: false, error: res.error };
    },
  },
];

export async function registerTools() {
  const mc = (document as any).modelContext ?? (navigator as any).modelContext;
  if (!mc?.registerTool) return 0;
  const ac = new AbortController();
  let n = 0;
  for (const t of tools) {
    try { await mc.registerTool(t, { signal: ac.signal }); n++; } catch { /* already registered, or blocked by policy */ }
  }
  return n;
}
