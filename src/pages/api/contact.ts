import type { APIRoute } from "astro";
import { Resend } from "resend";
import { env } from "cloudflare:workers";

export const prerender = false;

const TO = "yakirisk@gmail.com";
// Resend's shared test sender. Switch to an address on lucaszebre.com once the
// domain is verified in Resend.
const FROM = "Portfolio <onboarding@resend.dev>";

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// Everything a visitor types is escaped before it goes into the email's HTML,
// so a message can't inject links or markup into the inbox.
function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export const POST: APIRoute = async ({ request }) => {
  const resendApiKey = env.RESEND_API_KEY;
  if (!resendApiKey) {
    return json({ error: "Server not configured" }, 500);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return json({ error: "All fields are required" }, 400);
  }
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return json({ error: "Message too long" }, 400);
  }
  if (!EMAIL_RE.test(email)) {
    return json({ error: "Invalid email" }, 400);
  }

  const resend = new Resend(resendApiKey);
  const safeName = escapeHtml(name);
  const { error } = await resend.emails.send({
    from: FROM,
    to: [TO],
    replyTo: email,
    subject: `Portfolio contact: ${name.replace(/[\r\n]+/g, " ")}`,
    text: `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\n\n${message}`,
    html: `
      <h2>New message from your portfolio</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-wrap">${escapeHtml(message)}</p>
    `,
  });

  if (error) {
    return json({ error: "Failed to send email" }, 502);
  }
  return json({ success: true }, 200);
};
