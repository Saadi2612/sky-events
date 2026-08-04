"use server";

import { budgetOptions, serviceOptions, site } from "@/lib/site";

export type InquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  /** Field-level messages keyed by input name. */
  errors?: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates an inquiry and delivers it.
 *
 * Delivery is wired to Resend and only fires when RESEND_API_KEY and
 * INQUIRY_TO are present. Without them the inquiry is written to the server log
 * and the visitor is told to email directly — better than a green tick over a
 * message that went nowhere. See README for setup.
 */
export async function submitInquiry(
  _prev: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();

  const name = get("name");
  const email = get("email");
  const phone = get("phone");
  const service = get("service");
  const budget = get("budget");
  const message = get("message");
  const honeypot = get("company");

  // Bots fill every field, including the hidden one. Silently accept.
  if (honeypot) return { status: "success", message: "Thank you." };

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter a name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email.";
  if (phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a reachable phone number.";
  if (!serviceOptions.includes(service as (typeof serviceOptions)[number]))
    errors.service = "Please choose a service.";
  if (budget && !budgetOptions.includes(budget as (typeof budgetOptions)[number]))
    errors.budget = "Please choose a budget range.";
  if (message.length > 4000) errors.message = "Please keep this under 4000 characters.";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Some details need another look.",
      errors,
    };
  }

  const body = [
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Phone:   ${phone}`,
    `Service: ${service}`,
    `Budget:  ${budget || "Undisclosed"}`,
    "",
    message || "(no message)",
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO ?? site.email;
  const from = process.env.INQUIRY_FROM;

  if (!apiKey || !from) {
    console.warn(
      "[inquiry] RESEND_API_KEY / INQUIRY_FROM not set — inquiry not emailed:\n" +
        body,
    );
    return {
      status: "error",
      message: `The form isn't connected to a mailbox yet. Please email ${site.email} or call ${site.phone}.`,
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New inquiry — ${service} — ${name}`,
        text: body,
      }),
    });

    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  } catch (err) {
    console.error("[inquiry] delivery failed", err);
    return {
      status: "error",
      message: `That didn't send. Please email ${site.email} or call ${site.phone}.`,
    };
  }

  return {
    status: "success",
    message: "Inquiry received. The studio replies within one working day.",
  };
}
