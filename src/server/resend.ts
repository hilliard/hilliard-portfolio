import { Resend } from 'resend';
import { profile } from '../data/profile';

const resendApiKey = process.env.RESEND_API_KEY || import.meta.env.RESEND_API_KEY;

export const resend = resendApiKey ? new Resend(resendApiKey) : null;

export interface ContactEmailResult {
  success: boolean;
  id?: string;
  mock?: boolean;
  error?: string;
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendContactEmail(data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}): Promise<ContactEmailResult> {
  const recipient = process.env.CONTACT_TO_EMAIL || import.meta.env.CONTACT_TO_EMAIL || profile.email;
  const sender =
    process.env.CONTACT_FROM_EMAIL ||
    import.meta.env.CONTACT_FROM_EMAIL ||
    'onboarding@resend.dev';
  const appName = process.env.APP_NAME || import.meta.env.APP_NAME || 'Hilliard Portfolio';

  if (!resend) {
    console.warn('[Resend] RESEND_API_KEY not configured; email not sent.', {
      to: recipient,
      from: sender,
      replyTo: data.email,
      subject: data.subject || `New Contact from ${appName}`,
    });
    return { success: false, mock: true, error: 'RESEND_API_KEY is not configured.' };
  }

  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeSubject = escapeHtml(data.subject || 'Portfolio Inquiry');
  const safeMessage = escapeHtml(data.message);
  const safeAppName = escapeHtml(appName);

  try {
    const result = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: data.email,
      subject: data.subject
        ? `[${appName}] ${data.subject}`
        : `[${appName}] Inquiry from ${data.name}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject || 'N/A'}\n\nMessage:\n${data.message}`,
      html: `
        <div style="font-family: monospace; background: #0f172a; color: #f8fafc; padding: 24px; border-radius: 8px;">
          <h2 style="color: #f59e0b; margin-top: 0;">New Contact Inquiry: ${safeAppName}</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #38bdf8;">${safeEmail}</a></p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border: 1px solid #1e293b; margin: 20px 0;" />
          <div style="white-space: pre-wrap; background: #020617; padding: 16px; border-radius: 6px; color: #e2e8f0;">${safeMessage}</div>
        </div>
      `,
    });

    if (result.error) {
      console.error('Resend API returned an error:', result.error);
      return { success: false, error: result.error.message || 'Resend API error' };
    }

    return { success: true, id: result.data?.id };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('Failed to send email via Resend:', err);
    return { success: false, error: message };
  }
}
