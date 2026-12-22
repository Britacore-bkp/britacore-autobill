import nodemailer from "nodemailer";

const required = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASSWORD", "SMTP_FROM_EMAIL"] as const;

function getSmtpConfig() {
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length) throw new Error(`Email is not configured. Missing: ${missing.join(", ")}`);
  const port = Number(process.env.SMTP_PORT || 587);
  if (![465, 587].includes(port)) throw new Error("SMTP_PORT must be 465 or 587 for Zoho Mail.");
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  return {
    host: process.env.SMTP_HOST!,
    port,
    secure,
    auth: { user: process.env.SMTP_USER!, pass: process.env.SMTP_PASSWORD! },
    requireTLS: !secure,
  };
}

export async function sendBusinessEmail(input: { to: string; subject: string; text: string; html?: string }) {
  const config = getSmtpConfig();
  const transporter = nodemailer.createTransport(config);
  const fromName = process.env.SMTP_FROM_NAME || "Britacore Solutions";
  const fromEmail = process.env.SMTP_FROM_EMAIL!;
  return transporter.sendMail({
    from: { name: fromName, address: fromEmail },
    to: input.to,
    subject: input.subject,
    text: input.text,
    ...(input.html ? { html: input.html } : {}),
  });
}
