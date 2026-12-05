// Where a visitor came from, kept in the visitor's own browser and sent only
// with an enquiry they submit. No cookies, no third parties.
//   first: the first visit we saw (kept 90 days): referrer, landing page, utm tags
//   last:  the visit that led to this session, if it differs from the first
//   pages: the pages viewed this session, in order (last 15)
const KEY = "ix-attr";
const DAY = 864e5;

type Touch = { ref?: string; landing: string; utm?: Record<string, string>; at: string };
type Stored = { first: Touch; last?: Touch };

const safe = <T>(f: () => T): T | undefined => { try { return f(); } catch { return undefined; } };

function thisTouch(): Touch | null {
  const q = new URLSearchParams(location.search);
  const utm: Record<string, string> = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ref"]) {
    const v = q.get(k);
    if (v) utm[k.replace("utm_", "")] = v.slice(0, 100);
  }
  let ref = "";
  if (document.referrer) {
    const r = safe(() => new URL(document.referrer));
    if (r && r.hostname !== location.hostname) ref = r.hostname + (r.pathname !== "/" ? r.pathname : "");
  }
  // An internal page load with no tags is not a new touch.
  if (!ref && !Object.keys(utm).length) return null;
  return { ref: ref || undefined, landing: location.pathname, utm: Object.keys(utm).length ? utm : undefined, at: new Date().toISOString() };
}

export function track() {
  const now = thisTouch();
  const stored = safe(() => JSON.parse(localStorage.getItem(KEY) || "null")) as Stored | null;
  const fresh = !stored || Date.now() - Date.parse(stored.first.at) > 90 * DAY;
  const newSession = !safe(() => sessionStorage.getItem(KEY + "-pages"));
  let next: Stored | null = stored && !fresh ? stored : null;
  if (!next) next = { first: now ?? { ref: "direct", landing: location.pathname, at: new Date().toISOString() } };
  else if (now && newSession) next.last = now;
  safe(() => localStorage.setItem(KEY, JSON.stringify(next)));
  const pages = (safe(() => JSON.parse(sessionStorage.getItem(KEY + "-pages") || "[]")) as string[] | undefined) ?? [];
  if (pages[pages.length - 1] !== location.pathname) pages.push(location.pathname);
  safe(() => sessionStorage.setItem(KEY + "-pages", JSON.stringify(pages.slice(-15))));
}

export function attribution(): string {
  const stored = safe(() => JSON.parse(localStorage.getItem(KEY) || "null"));
  const pages = safe(() => JSON.parse(sessionStorage.getItem(KEY + "-pages") || "[]"));
  return JSON.stringify({ ...(stored ?? {}), pages: pages ?? [] }).slice(0, 1500);
}
