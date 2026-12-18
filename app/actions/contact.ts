"use server";

import { Resend } from "resend";
import { PROFILE } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site-url";

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message: string;
  submissionId: number;
  values?: ContactFormValues;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendContactMessage(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const nextSubmissionId = prevState.submissionId + 1;

  // Honeypot field for bot filtering
  const companyWebsite = formData.get("company_website");
  if (typeof companyWebsite === "string" && companyWebsite.trim().length > 0) {
    return { status: "success", message: "Message received.", submissionId: nextSubmissionId };
  }

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const values: ContactFormValues = { name, email, message };

  if (name.length < 2 || name.length > 100) {
    return {
      status: "error",
      message: "Please enter a name between 2 and 100 characters.",
      submissionId: nextSubmissionId,
      values,
    };
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: "error",
      message: "Please enter a valid email address.",
      submissionId: nextSubmissionId,
      values,
    };
  }

  if (message.length < 10 || message.length > 4000) {
    return {
      status: "error",
      message: "Message must be between 10 and 4,000 characters.",
      submissionId: nextSubmissionId,
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey || !toEmail) {
    console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL environment variables.");
    return {
      status: "error",
      message: `Email service is not configured yet. Please email ${PROFILE.email} directly.`,
      submissionId: nextSubmissionId,
      values,
    };
  }

  const subjectName = name.replace(/[\r\n]+/g, " ");
  const siteUrl = getSiteUrl();
  const siteHost = new URL(siteUrl).hostname;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");
  const safeSiteHost = escapeHtml(siteHost);

  try {
    const resend = new Resend(apiKey);
    const formattedFrom = fromEmail.includes("<")
      ? fromEmail
      : `${PROFILE.name} (${siteHost}) <${fromEmail}>`;
    const { error } = await resend.emails.send({
      from: formattedFrom,
      to: [toEmail],
      replyTo: email.replace(/[\r\n]+/g, ""),
      subject: `Message from ${subjectName} via ${siteHost}`,
      headers: {
        "X-Entity-Ref-ID": crypto.randomUUID(),
      },
      text: [
        `New message received from ${siteHost}`,
        "",
        `From: ${name} <${email}>`,
        "",
        "Message:",
        message,
        "",
        `---`,
        `Reply directly to this email to respond to ${name} (${email}).`,
      ].join("\n"),
      html: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Message from ${safeName}</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #e4e4e7;border-radius:12px;">
      <tr>
        <td style="padding:24px 28px;">
          <p style="margin:0 0 6px;font-size:12px;color:#047857;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;">
            ${safeSiteHost} · Contact Form
          </p>
          <h1 style="margin:0 0 18px;font-size:20px;line-height:1.3;color:#09090b;">
            Message from ${safeName}
          </h1>
          <p style="margin:0 0 16px;font-size:14px;line-height:1.5;color:#3f3f46;">
            <strong>Sender:</strong> ${safeName} &lt;${safeEmail}&gt;
          </p>
          <div style="padding:16px;background-color:#fafafa;border:1px solid #e4e4e7;border-radius:8px;font-size:15px;line-height:1.65;color:#18181b;">
            ${safeMessage}
          </div>
          <p style="margin:20px 0 0;font-size:12px;line-height:1.5;color:#71717a;">
            Reply directly to respond to ${safeName} (${safeEmail}).
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`,
    });

    if (error) {
      console.error("Resend API error:", error);
      return {
        status: "error",
        message: `Failed to deliver message. Please try again or email ${PROFILE.email} directly.`,
        submissionId: nextSubmissionId,
        values,
      };
    }
  } catch (err) {
    console.error("Resend request failed:", err);
    return {
      status: "error",
      message: `Failed to deliver message. Please try again or email ${PROFILE.email} directly.`,
      submissionId: nextSubmissionId,
      values,
    };
  }

  return {
    status: "success",
    message: "Message delivered — I will reply within 24 hours.",
    submissionId: nextSubmissionId,
  };
}
