import { Resend } from "resend";

if (!process.env.RESEND_API_KEY) {
  console.warn("RESEND_API_KEY is not set. Email functionality will be disabled.");
}

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

/**
 * Send verification email
 */
export async function sendVerificationEmail(
  email: string,
  token: string
): Promise<void> {
  if (!resend) {
    console.warn("Email service not configured. Skipping email send.");
    return;
  }

  const verificationUrl = `${process.env.NEXTAUTH_URL}/auth/verify-email?token=${token}`;

  await resend.emails.send({
    from: "noreply@universitystaynetwork.com",
    to: email,
    subject: "Verify your email address",
    html: `
      <h1>Verify your email address</h1>
      <p>Click the link below to verify your email:</p>
      <a href="${verificationUrl}">${verificationUrl}</a>
      <p>This link will expire in 24 hours.</p>
    `,
  });
}

/**
 * Send stay request notification email
 */
export async function sendStayRequestNotification(
  hostEmail: string,
  guestName: string,
  message: string
): Promise<void> {
  if (!resend) {
    console.warn("Email service not configured. Skipping email send.");
    return;
  }

  await resend.emails.send({
    from: "noreply@universitystaynetwork.com",
    to: hostEmail,
    subject: `New stay request from ${guestName}`,
    html: `
      <h1>New Stay Request</h1>
      <p>You have received a new stay request from ${guestName}.</p>
      <p>Message: ${message}</p>
      <p>Please log in to your account to view and respond to this request.</p>
    `,
  });
}

