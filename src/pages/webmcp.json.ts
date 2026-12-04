// Facts behind the site's WebMCP tools (src/scripts/webmcp.ts), built from the
// same sources as the pages so an assistant gets the same answers a reader does.
import type { APIRoute } from "astro";
import { site, services, process, gate, faqs, ladder, industryPages, proof } from "../data/site";
import { getWork } from "../lib/markdown";

export const GET: APIRoute = async () => {
  const work = await getWork();
  const body = {
    overview: {
      name: site.name,
      what: site.description,
      tagline: site.tagline,
      based_in: `${site.location.city}, ${site.location.region}, ${site.location.countryName}`,
      works_in: site.areaServed,
      contact: { page: `${site.url}/contact/`, email: site.email },
      how_an_engagement_runs: process.map((p) => ({ stage: p.name, duration: p.duration, you_get: p.youGet })),
      go_no_go: gate,
      services: services.map((s) => ({ name: s.name, what: s.short, duration: s.duration, price: s.price })),
      results: proof.map((p) => ({ result: `${p.value}: ${p.label}`, case_study: `${site.url}/work/${p.work}/` })),
      faqs,
    },
    ladder: ladder.map((l, i) => ({ level: i + 1, name: l.name, what_it_looks_like: l.what, how_intersect_helps: l.us })),
    industries: industryPages.map((p) => ({ id: p.id, title: p.title, intro: p.intro, common_problems: p.problems, first_project: p.firstProject, url: `${site.url}/industries/${p.id}/` })),
    case_studies: work.map((w) => ({
      slug: w.id,
      title: w.data.title,
      client: w.data.client,
      industry: w.data.industry,
      function: w.data.function,
      summary: w.data.summary,
      results: w.data.metrics.map((m) => `${m.value} ${m.label}`),
      status: w.data.status,
      url: `${site.url}/work/${w.id}/`,
    })),
  };
  return new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json; charset=utf-8" } });
};
