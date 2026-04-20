import { NextResponse } from "next/server";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const fromEmail = process.env.RESEND_FROM_EMAIL ?? "CoreRock <onboarding@resend.dev>";

function parseRecipients() {
  const raw = process.env.CONTACT_FORM_RECIPIENTS ?? "";
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function POST(request: Request) {
  const recipients = parseRecipients();
  if (recipients.length === 0) {
    return NextResponse.json(
      { ok: false, error: "missing-recipients" },
      { status: 500 },
    );
  }

  if (!resendApiKey) {
    return NextResponse.json(
      { ok: false, error: "missing-resend-key" },
      { status: 500 },
    );
  }

  let body: Record<string, string>;
  try {
    body = (await request.json()) as Record<string, string>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid-json" }, { status: 400 });
  }

  const required = [
    "fullName",
    "role",
    "company",
    "email",
    "phone",
    "topic",
    "message",
    "locale",
  ];
  for (const key of required) {
    if (!body[key]?.trim()) {
      return NextResponse.json({ ok: false, error: `missing-${key}` }, { status: 400 });
    }
  }

  const resend = new Resend(resendApiKey);
  const subject = `[CoreRock] Novo contato — ${body.company}`;
  const html = `
    <h2>Novo contato — CoreRock</h2>
    <p><strong>Idioma:</strong> ${body.locale}</p>
    <p><strong>Nome:</strong> ${body.fullName}</p>
    <p><strong>Cargo:</strong> ${body.role}</p>
    <p><strong>Empresa:</strong> ${body.company}</p>
    <p><strong>E-mail:</strong> ${body.email}</p>
    <p><strong>Telefone:</strong> ${body.phone}</p>
    <p><strong>Tema:</strong> ${body.topic}</p>
    <p><strong>Contexto:</strong><br/>${body.message.replace(/\n/g, "<br/>")}</p>
  `;

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: recipients,
    replyTo: body.email,
    subject,
    html,
  });

  if (error) {
    return NextResponse.json({ ok: false, error: "send-failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
