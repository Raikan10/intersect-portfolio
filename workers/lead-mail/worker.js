// intersect-lead-mail: emails Ajay when the site receives an enquiry.
// Called only through the Pages project's LEADMAIL service binding (no public
// route). The send_email binding EMAIL is locked to one verified destination
// address, set at deploy time (binding destination_address and var TO), so this
// Worker cannot email anyone else.
import { EmailMessage } from "cloudflare:email";

const FROM = "leads@buildintersect.com";
const b64 = (s) => {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
};
const okEmail = (s) => typeof s === "string" && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(s) && s.length < 200;

export default {
  async fetch(request, env) {
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
    const { subject = "New enquiry", text = "", replyTo } = await request.json();
    const headers = [
      `From: Intersect website <${FROM}>`,
      `To: <${env.TO}>`,
      `Subject: =?UTF-8?B?${b64(String(subject).slice(0, 200))}?=`,
      `Message-ID: <${crypto.randomUUID()}@buildintersect.com>`,
      `Date: ${new Date().toUTCString()}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=utf-8",
      "Content-Transfer-Encoding: base64",
    ];
    if (okEmail(replyTo)) headers.push(`Reply-To: <${replyTo}>`);
    const raw = `${headers.join("\r\n")}\r\n\r\n${b64(String(text).slice(0, 20000)).replace(/.{76}/g, "$&\r\n")}\r\n`;
    try {
      await env.EMAIL.send(new EmailMessage(FROM, env.TO, raw));
      return Response.json({ ok: true });
    } catch (e) {
      return Response.json({ ok: false, error: String(e?.message ?? e) }, { status: 500 });
    }
  },
};
