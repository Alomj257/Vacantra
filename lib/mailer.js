import nodemailer from 'nodemailer';

// SMTP mail sender. Works with Gmail (app password), Brevo, Zoho, Mailgun SMTP, Amazon SES SMTP, etc.
// Set MAIL_DRY_RUN=1 to print emails to the server console instead of sending them (for testing).
export const mailConfigured = () => Boolean(process.env.MAIL_DRY_RUN === '1' || (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS));

let transport;
function getTransport() {
  if (transport) return transport;
  if (process.env.MAIL_DRY_RUN === '1') {
    transport = nodemailer.createTransport({ jsonTransport: true });
  } else {
    const port = Number(process.env.SMTP_PORT) || 587;
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      pool: true,
      maxConnections: 3,
    });
  }
  return transport;
}

export const fromAddress = (siteName = 'Vacantra') => process.env.MAIL_FROM || `${siteName} <${process.env.SMTP_USER}>`;

export async function sendMail({ to, subject, html, text, headers }) {
  const info = await getTransport().sendMail({ from: fromAddress(), to, subject, html, text, headers });
  if (process.env.MAIL_DRY_RUN === '1') console.log('[mail:dry-run]', to, '|', subject);
  return info;
}
