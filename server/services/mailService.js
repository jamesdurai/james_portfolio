import nodemailer from 'nodemailer';

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isSmtpConfigured() {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;
  if (SMTP_USER.includes('your_smtp_user')) return false;
  return true;
}

/**
 * Sends an email notification via Nodemailer when a new portfolio inquiry arrives.
 */
export async function sendContactNotification({
  name,
  email,
  projectType,
  budget,
  message,
  contactId,
}) {
  if (!isSmtpConfigured()) {
    return {
      sent: false,
      skipped: true,
      error: 'SMTP credentials are not configured in environment variables.',
    };
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const from =
    process.env.CONTACT_FROM_EMAIL || `"Portfolio Inquiry" <${process.env.SMTP_USER}>`;
  const to = process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER;

  const textBody = [
    `New Portfolio Inquiry (${contactId})`,
    `----------------------------------------`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Scope: ${projectType}`,
    `Budget: ${budget}`,
    ``,
    `Brief:`,
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Inter, Arial, sans-serif; background:#09090B; color:#FAFAFA; padding:24px; border-radius:12px;">
      <p style="font-family: monospace; font-size:12px; color:#BEF264; letter-spacing:0.15em; text-transform:uppercase;">
        NEW PORTFOLIO INQUIRY // ${escapeHtml(contactId)}
      </p>
      <h2 style="margin:8px 0 16px; color:#FAFAFA;">${escapeHtml(name)}</h2>
      <p style="margin:4px 0; color:#A1A1AA;"><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p style="margin:4px 0; color:#A1A1AA;"><strong>Scope:</strong> ${escapeHtml(projectType)}</p>
      <p style="margin:4px 0; color:#A1A1AA;"><strong>Budget:</strong> ${escapeHtml(budget)}</p>
      <div style="margin-top:16px; padding:16px; background:#121216; border:1px solid #27272A; border-radius:8px; white-space:pre-wrap; color:#FAFAFA;">
        ${escapeHtml(message)}
      </div>
    </div>
  `;

  await transporter.sendMail({
    from,
    to,
    replyTo: email,
    subject: `[Portfolio Brief] ${name} — ${projectType} (${budget})`,
    text: textBody,
    html: htmlBody,
  });

  return { sent: true, skipped: false, error: null };
}
