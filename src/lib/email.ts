import { Resend } from "resend";

if (!process.env.RESEND_API_KEY) {
  console.warn("RESEND_API_KEY is not set. Email functionality will be disabled.");
}

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const FROM_EMAIL = process.env.EMAIL_FROM || "TeamPulse <noreply@teampulse.app>";

export async function sendEmail({
  to,
  subject,
  html,
  text,
}: {
  to: string | string[];
  subject: string;
  html?: string;
  text?: string;
}) {
  if (!resend) {
    console.warn("Email service not configured. Skipping email:", { to, subject });
    return { success: false, error: "Email service not configured" };
  }

  try {
    const result = await resend.emails.send({
      from: FROM_EMAIL,
      to: Array.isArray(to) ? to : [to],
      subject,
      html: html || text,
      text,
    } as any);

    return { success: true, data: result };
  } catch (error) {
    console.error("Failed to send email:", error);
    return { success: false, error };
  }
}

// Email Templates
export function getWelcomeEmail(userName: string) {
  return {
    subject: "Welcome to TeamPulse! 🎯",
    html: `
      <h1>Welcome to TeamPulse, ${userName}!</h1>
      <p>We're excited to have you on board. TeamPulse helps your team align on strategic goals and track progress with AI-powered insights.</p>
      <h2>Get Started:</h2>
      <ul>
        <li>Create your first quarterly goal</li>
        <li>Break it down into monthly plans</li>
        <li>Add weekly tasks to make progress</li>
        <li>Get AI insights every Monday</li>
      </ul>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/goals">Create Your First Goal</a></p>
    `,
  };
}

export function getWeeklyDigestEmail(userName: string, digest: string) {
  return {
    subject: `Your Weekly Pulse - ${new Date().toLocaleDateString()}`,
    html: `
      <h1>Your Weekly Pulse</h1>
      <p>Hi ${userName},</p>
      <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
        ${digest.replace(/\n/g, "<br>")}
      </div>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">View Dashboard</a></p>
      <hr>
      <p style="color: #666; font-size: 12px;">
        To unsubscribe from weekly digests, 
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/settings/notifications">update your preferences</a>.
      </p>
    `,
  };
}

export function getDeadlineReminderEmail(
  userName: string,
  itemType: "goal" | "plan" | "task",
  itemTitle: string,
  dueDate: Date,
  itemUrl: string
) {
  const daysUntil = Math.ceil((dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  const urgency = daysUntil <= 1 ? "⚠️ Due Tomorrow" : `Due in ${daysUntil} days`;

  return {
    subject: `${urgency}: ${itemTitle}`,
    html: `
      <h1>${urgency}</h1>
      <p>Hi ${userName},</p>
      <p>Your ${itemType} "<strong>${itemTitle}</strong>" is due on ${dueDate.toLocaleDateString()}.</p>
      <p><a href="${itemUrl}">View ${itemType}</a></p>
    `,
  };
}

export function getGoalAtRiskEmail(
  userName: string,
  goalTitle: string,
  reason: string,
  recommendations: string[],
  goalUrl: string
) {
  return {
    subject: `⚠️ Goal At Risk: ${goalTitle}`,
    html: `
      <h1>Goal At Risk</h1>
      <p>Hi ${userName},</p>
      <p>Your goal "<strong>${goalTitle}</strong>" has been flagged as at risk.</p>
      <p><strong>Reason:</strong> ${reason}</p>
      <h3>Recommendations:</h3>
      <ul>
        ${recommendations.map((rec) => `<li>${rec}</li>`).join("")}
      </ul>
      <p><a href="${goalUrl}">Review Goal</a></p>
    `,
  };
}

export function getPasswordResetEmail(resetLink: string) {
  return {
    subject: "Reset Your TeamPulse Password",
    html: `
      <h1>Reset Your Password</h1>
      <p>Click the link below to reset your password. This link will expire in 1 hour.</p>
      <p><a href="${resetLink}">Reset Password</a></p>
      <p>If you didn't request this, you can safely ignore this email.</p>
    `,
  };
}

export function getInvitationEmail(
  inviterName: string,
  workspaceName: string,
  inviteLink: string
) {
  return {
    subject: `${inviterName} invited you to ${workspaceName} on TeamPulse`,
    html: `
      <h1>You've been invited!</h1>
      <p>${inviterName} has invited you to join <strong>${workspaceName}</strong> on TeamPulse.</p>
      <p><a href="${inviteLink}">Accept Invitation</a></p>
    `,
  };
}
