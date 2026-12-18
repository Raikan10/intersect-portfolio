// Intersect lead mail: emails hello@buildintersect.com about each website enquiry.
// Runs as a Google Apps Script web app on the Workspace account, so the email is
// sent by Gmail itself. The website (functions/api/enquiry.ts) POSTs here with a
// shared secret; anything without the secret is ignored.
//
// Setup (once):
// 1. script.google.com > New project, signed in as the buildintersect.com account.
//    Paste this file in, replacing everything.
// 2. Run setup() once. It makes a random SECRET, keeps it in Script properties
//    and prints it to the log; put that value in the Pages secret LEAD_HOOK_SECRET.
// 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
//    Put the Web app URL (ends in /exec) in the Pages variable LEAD_HOOK_URL.
const TO = "hello@buildintersect.com";

function doPost(e) {
  const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  let body = {};
  try { body = JSON.parse((e && e.postData && e.postData.contents) || "{}"); } catch (err) {}
  if (!secret || body.secret !== secret) return reply({ ok: false });
  const opts = { name: "Intersect website" };
  if (/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(body.replyTo || "")) opts.replyTo = body.replyTo;
  MailApp.sendEmail(TO, String(body.subject || "New enquiry").slice(0, 200), String(body.text || "").slice(0, 20000), opts);
  return reply({ ok: true });
}

function setup() {
  const props = PropertiesService.getScriptProperties();
  let secret = props.getProperty("SECRET");
  if (!secret) {
    secret = Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, "");
    props.setProperty("SECRET", secret);
  }
  // Ask for the send-only permission now (MailApp cannot read the inbox).
  MailApp.getRemainingDailyQuota();
  console.log("SECRET=" + secret);
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
