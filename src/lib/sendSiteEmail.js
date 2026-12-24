"use client";

import emailjs from "@emailjs/browser";
import { getEmailJsConfig, withEmailJsDefaults } from "lib/emailjsConfig";

export async function sendSiteEmail(templateParams) {
  const { serviceId, templateId, publicKey } = getEmailJsConfig();
  const params = withEmailJsDefaults(templateParams);

  const result = await emailjs.send(
    serviceId,
    templateId,
    params,
    publicKey
  );

  if (result?.status && result.status !== 200) {
    throw new Error("Failed to send email.");
  }

  return result;
}

/**
 * Prefer browser EmailJS; if the client cannot reach EmailJS (ad blocker,
 * quota, network), POST to /api/leads with clientSent: false so the server
 * can send. On client success, still notify /api/leads (clientSent: true)
 * for webhooks without re-sending mail.
 */
export async function sendSiteEmailWithFallback(templateParams, leadPayload) {
  try {
    await sendSiteEmail(templateParams);
    await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...leadPayload, clientSent: true }),
    }).catch(() => {});
    return { clientSent: true };
  } catch (clientError) {
    // Browser could not reach EmailJS (ad blocker, quota, network). Let the server send.
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...leadPayload, clientSent: false }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      throw new Error(
        json.error || clientError.message || "Failed to send. Try WhatsApp instead."
      );
    }
    return { clientSent: false };
  }
}
