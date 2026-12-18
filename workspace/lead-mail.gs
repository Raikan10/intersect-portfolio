// Intersect lead mail: emails hello@buildintersect.com about each website enquiry.
// Runs as a Google Apps Script web app on the Workspace account, so the email is
// sent by Gmail itself. The website (functions/api/enquiry.ts) POSTs here with a
// shared secret; anything without the secret is ignored.
//
// Setup (once):
// 1. script.google.com > New project, signed in as your buildintersect.com account.
//    Paste this file in, replacing everything.
// 2. Project Settings > Script properties > Add: SECRET = (the value Claude gives you).
// 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
//    Authorize when asked, then copy the Web app URL (ends in /exec).
const TO = "hello@buildintersect.com";

function doPost(e) {
  const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  let body = {};
  try { body = JSON.parse((e && e.postData && e.postData.contents) || "{}"); } catch (err) {}
  if (!secret || body.secret !== secret) return reply({ ok: false });
  const opts = { name: "Intersect website" };
  if (/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(body.replyTo || "")) opts.replyTo = body.replyTo;
  GmailApp.sendEmail(TO, String(body.subject || "New enquiry").slice(0, 200), String(body.text || "").slice(0, 20000), opts);
  return reply({ ok: true });
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
