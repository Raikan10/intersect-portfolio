import type { APIRoute } from "astro";
import { site, roles, hiringSteps } from "../data/site";

export const GET: APIRoute = () => {
  const r = roles[0];
  const body = [
    "---",
    `title: ${JSON.stringify(`Careers | ${site.name}`)}`,
    `url: ${site.url}/careers/`,
    `updated: ${site.updated}`,
    "---",
    "",
    `# ${site.name} is hiring: ${r.title}`,
    "",
    r.summary,
    "",
    `- Where: ${r.where}. ${r.whereNote}`,
    `- Apply: email ${site.hiringEmail}`,
    "",
    "## The work",
    "",
    ...r.work.map((w) => `- ${w}`),
    "",
    "## What we look for",
    "",
    ...r.bar.map((b, i) => `${i + 1}. **${b.title}** ${b.body}`),
    "",
    "## How we hire",
    "",
    ...hiringSteps.map((s, i) => `${i + 1}. **${s.name}.** ${s.body}`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
