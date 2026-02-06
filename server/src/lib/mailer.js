import nodemailer from "nodemailer";

export function getTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) return null;

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function sendLeadNotification(lead) {
  const transport = getTransport();
  const to = process.env.NOTIFY_EMAIL;
  if (!transport || !to) return;

  const subject = `New Lead — ${lead.serviceInterest} (${lead.name})`;
  const text = [
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email || "-"}`,
    `Interest: ${lead.serviceInterest}`,
    `Goal: ${lead.goal || "-"}`,
    `Message: ${lead.message || "-"}`,
    `Source: ${lead.sourcePage || "-"}`,
    `Created: ${new Date(lead.createdAt).toLocaleString()}`,
  ].join("\n");

  await transport.sendMail({
    from: process.env.SMTP_USER,
    to,
    subject,
    text,
  });
}
