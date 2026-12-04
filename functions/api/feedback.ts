// Cloudflare Pages Function: POST /api/feedback
//
// Short feedback on the site or the AI readiness assessment, sent by a
// visitor's assistant through the page's WebMCP tools after the visitor
// confirms it on the page. Contact details are optional. Stored in the same
// ENQUIRIES KV namespace under "feedback:", with the same per-IP hourly limit
// as /api/enquiry.

interface KV {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number; metadata?: unknown }): Promise<void>;
}
type Ctx = { request: Request; env: { ENQUIRIES: KV } };

const MAX_BODY = 8_000;
const RATE_LIMIT = 10;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

export const onRequestPost = async ({ request, env }: Ctx) => {
  if (!(request.headers.get("Content-Type") ?? "").includes("application/json")) return json({ ok: false, error: "Send JSON." }, 415);
  const text = await request.text();
  if (text.length > MAX_BODY) return json({ ok: false, error: "Request too large." }, 413);
  let raw: Record<string, unknown>;
  try { raw = JSON.parse(text); } catch { return json({ ok: false, error: "Could not read the request body." }, 400); }

  const str = (k: string, max: number) => (typeof raw[k] === "string" ? (raw[k] as string).trim().slice(0, max) : "");
  const message = str("message", 4000);
  if (!message) return json({ ok: false, error: "Field `message` is required." }, 400);
  const rating = Number(raw.rating);

  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const rlKey = `rl:fb:${ip}:${new Date().toISOString().slice(0, 13)}`;
  try {
    const count = Number((await env.ENQUIRIES.get(rlKey)) ?? 0);
    if (count >= RATE_LIMIT) return json({ ok: false, error: "Too many submissions this hour." }, 429);
    await env.ENQUIRIES.put(rlKey, String(count + 1), { expirationTtl: 3600 });
    const id = `${new Date().toISOString()}-${crypto.randomUUID().slice(0, 8)}`;
    await env.ENQUIRIES.put(`feedback:${id}`, JSON.stringify({
      id,
      received: new Date().toISOString(),
      message,
      rating: rating >= 1 && rating <= 5 ? Math.round(rating) : undefined,
      about: str("about", 120) || undefined,
      email: str("email", 200) || undefined,
      agent: str("agent", 120) || undefined,
      page: str("page", 300) || undefined,
      country: request.headers.get("CF-IPCountry") ?? undefined,
    }), { metadata: { kind: "feedback" } });
    return json({ ok: true, id });
  } catch {
    return json({ ok: false, error: "We could not take this right now. Please email hello@buildintersect.com instead." }, 503);
  }
};
