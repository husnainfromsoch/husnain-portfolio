import { auditForm, services, site } from "@/content/site";

/* Receives the "Book a free audit" form and emails it to Husnain through Resend.
   Settings (Vercel > Project > Settings > Environment Variables):
     RESEND_API_KEY   required, from resend.com
     AUDIT_EMAIL_TO   optional, where requests go (default: site.email)
     AUDIT_EMAIL_FROM optional, sender once a domain is verified in Resend */

const MAX = { name: 80, email: 200, service: 80, website: 300, message: 3000 };
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const fail = (status: number) => Response.json({ ok: false }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null) return fail(400);
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400);
  }

  // Hidden field that only bots fill in: pretend it worked, send nothing.
  if (body.company_fax) return Response.json({ ok: true });

  const read = (key: keyof typeof MAX) =>
    typeof body[key] === "string" ? (body[key] as string).trim() : "";
  const name = read("name").replace(/\s+/g, " ");
  const email = read("email");
  const service = read("service");
  const website = read("website");
  const message = read("message");

  const tooLong = (Object.keys(MAX) as (keyof typeof MAX)[]).some((k) => read(k).length > MAX[k]);
  const knownService =
    service === auditForm.fields.service.notSure || services.some((s) => s.title === service);
  if (!name || !message || !EMAIL.test(email) || !knownService || tooLong || body.consent !== true) {
    return fail(400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Audit form: RESEND_API_KEY is not set, so the email was not sent.");
    return fail(503);
  }

  const rows = [
    ["Name", name],
    ["Email", email],
    ["Needs help with", service],
    ["Website or social link", website || "Not given"],
    ["Message", message],
  ];

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.AUDIT_EMAIL_FROM || `${site.brand} <onboarding@resend.dev>`,
        to: [process.env.AUDIT_EMAIL_TO || site.email],
        reply_to: email, // pressing Reply answers the customer directly
        subject: `New free audit request from ${name}`,
        text: rows.map(([k, v]) => `${k}:\n${v}`).join("\n\n"),
        html: rows
          .map(
            ([k, v]) =>
              `<p style="margin:0 0 16px;font-family:sans-serif;font-size:15px;line-height:1.5"><strong>${k}</strong><br><span style="white-space:pre-wrap">${escapeHtml(v)}</span></p>`,
          )
          .join(""),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Audit form: Resend refused the email.", res.status, await res.text());
      return fail(502);
    }
  } catch (error) {
    console.error("Audit form: could not reach Resend.", error);
    return fail(502);
  }

  return Response.json({ ok: true });
}
