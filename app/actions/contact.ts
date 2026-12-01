"use server";

import { Resend } from "resend";
import { PROFILE } from "@/data/portfolio";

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

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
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
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `Portfolio Contact <${fromEmail}>`,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio Inquiry] ${subjectName}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: ui-sans-serif, system-ui, sans-serif; line-height: 1.6; color: #18181b;">
          <h2 style="margin-bottom: 12px;">New Portfolio Message</h2>
          <p><strong>From:</strong> ${safeName} (${safeEmail})</p>
          <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
          <p>${safeMessage}</p>
        </div>
      `,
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
