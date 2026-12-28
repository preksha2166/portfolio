/**
 * Contact form endpoint.
 *
 * To get messages straight to your inbox, add two environment variables in Vercel
 * (Project → Settings → Environment Variables), then redeploy:
 *   RESEND_API_KEY   — free key from https://resend.com
 *   CONTACT_TO       — the inbox that receives messages (e.g. officialpreksha2166@gmail.com)
 *   CONTACT_FROM     — optional, defaults to "Portfolio <onboarding@resend.dev>"
 *
 * Without them the endpoint answers 503 and the form opens the visitor's own
 * email app with the message pre-filled, so nothing is ever lost.
 */

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // honeypot: bots fill every field
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const company = clean(body.company, 120);
  const topic = clean(body.topic, 60);
  const message = clean(body.message, 4000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return Response.json({ error: "Please fill in your name, a valid email and a message." }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) return Response.json({ error: "Email service not configured", fallback: "mailto" }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `[Portfolio] ${topic || "New message"} — ${name}`,
      html: `<h2>${escape(topic || "New message")}</h2>
<p><b>From:</b> ${escape(name)} &lt;${escape(email)}&gt;${company ? `<br/><b>Company:</b> ${escape(company)}` : ""}</p>
<p style="white-space:pre-wrap">${escape(message)}</p>`,
    }),
  });

  if (!res.ok) return Response.json({ error: "Could not send right now." }, { status: 502 });
  return Response.json({ ok: true });
}
