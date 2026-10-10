/**
 * Email utility using Brevo (Sendinblue) API v3.
 * Falls back to console.log if BREVO_API_KEY is not set.
 */

const BREVO_API_KEY = process.env.BREVO_API_KEY;
const FROM_EMAIL    = process.env.FROM_EMAIL || 'noreply@inkwell.com';
const FROM_NAME     = process.env.FROM_NAME  || 'Inkwell';

/**
 * Send a transactional email via Brevo.
 * @param {string} to       - recipient email
 * @param {string} subject  - email subject
 * @param {string} html     - email body (HTML)
 */
async function sendEmail({ to, subject, html }) {
  if (!BREVO_API_KEY) {
    console.log(`📧 [DEV EMAIL] To: ${to} | Subject: ${subject}`);
    console.log(`   Body: ${html.slice(0, 200)}...`);
    return { success: true, dev: true };
  }

  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': BREVO_API_KEY,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: FROM_NAME, email: FROM_EMAIL },
        to: [{ email: to }],
        subject,
        htmlContent: html,
      }),
    });

    if (!res.ok) {
      const errData = await res.json();
      console.error('Brevo email error:', errData);
      return { success: false, error: errData };
    }

    return { success: true };
  } catch (err) {
    console.error('Email send error:', err.message);
    return { success: false, error: err.message };
  }
}

/**
 * Send a password reset email with a tokenized link.
 */
async function sendPasswordResetEmail(to, resetToken) {
  const resetUrl = `${process.env.APP_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;

  return sendEmail({
    to,
    subject: 'Inkwell — Password Reset Request',
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 30px;">
        <h2 style="color: #d32d7d;">Password Reset</h2>
        <p>You requested a password reset for your Inkwell account. Click the button below to set a new password:</p>
        <a href="${resetUrl}" style="display: inline-block; padding: 12px 28px; background: #d32d7d; color: #fff; text-decoration: none; border-radius: 8px; margin: 20px 0; font-weight: 600;">Reset Password</a>
        <p style="color: #888; font-size: 13px;">This link expires in 1 hour. If you didn't request this, you can safely ignore this email.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="color: #aaa; font-size: 11px;">© ${new Date().getFullYear()} Inkwell Technologies</p>
      </div>
    `,
  });
}

/**
 * Send a newsletter welcome email.
 */
async function sendWelcomeEmail(to) {
  return sendEmail({
    to,
    subject: 'Welcome to the Inkwell Newsletter! 🎉',
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 30px;">
        <h2 style="color: #d32d7d;">Welcome to Inkwell!</h2>
        <p>Thank you for subscribing to the Inkwell newsletter. You'll receive curated articles on technology, blogging, and career growth every week.</p>
        <p style="margin-top: 20px;">Explore our latest content:</p>
        <a href="${process.env.APP_URL || 'http://localhost:3000'}" style="display: inline-block; padding: 12px 28px; background: #d32d7d; color: #fff; text-decoration: none; border-radius: 8px; margin: 10px 0; font-weight: 600;">Visit Inkwell</a>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="color: #aaa; font-size: 11px;">© ${new Date().getFullYear()} Inkwell Technologies</p>
      </div>
    `,
  });
}

module.exports = { sendEmail, sendPasswordResetEmail, sendWelcomeEmail };
