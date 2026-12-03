"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { trackEvent, AnalyticsEvents } from "utils/analytics";
import { getAttribution } from "utils/attribution";
import { sendSiteEmail } from "lib/sendSiteEmail";
import { buildLeadTemplateParams } from "lib/leadMessage";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Compact service-page inquiry form.
 * Reuses the same EmailJS + /api/leads path as /contact and ShortLeadForm.
 */
export default function ServiceInquiryForm({
  serviceLabel = "Custom software",
  leadSource = "service_inquiry",
  heading = "Request a Quote / Book a 15-min Architecture Call",
  submitLabel = "Request a quote",
  note = "Jaipur office · we reply by email or WhatsApp, usually the same day.",
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [attribution, setAttribution] = useState({});
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    projectIdea: "",
    website: "",
  });

  useEffect(() => {
    setAttribution(getAttribution());
  }, []);

  const onChange = (event) => {
    const { name, value } = event.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();

    if (data.website) {
      toast.success("Thanks. We will get back to you shortly.");
      return;
    }

    const name = data.name.trim();
    const email = data.email.trim();
    const phone = data.phone.trim();
    const projectIdea = data.projectIdea.trim();

    if (!name || !projectIdea) {
      toast.error("Please enter your name and a brief requirement.");
      return;
    }

    if (!email && !phone) {
      toast.error("Please enter a work email or a phone / WhatsApp number.");
      return;
    }

    if (email && !EMAIL_RE.test(email)) {
      toast.error("Please enter a valid work email.");
      return;
    }

    if (phone && phone.replace(/\D/g, "").length < 10) {
      toast.error("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const leadPayload = {
        name,
        company: "Not provided",
        email: email || "",
        phone: phone || "Not provided",
        projectIdea: `${projectIdea}\n\n[Service page: ${serviceLabel}]`,
        serviceInterest: serviceLabel,
        budgetRange: "",
        timeline: "",
        website: "",
        leadSource,
        ...attribution,
      };

      await sendSiteEmail(buildLeadTemplateParams(leadPayload));

      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...leadPayload,
          clientSent: true,
        }),
      }).catch(() => {});

      trackEvent(AnalyticsEvents.GENERATE_LEAD, {
        method: leadSource,
        service_interest: serviceLabel,
        page_path:
          typeof window !== "undefined" ? window.location.pathname : "",
      });

      router.push(`/thank-you?from=${encodeURIComponent(leadSource)}`);
    } catch (error) {
      toast.error(error.message || "Failed to send. Try WhatsApp instead.");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    "w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-theme-blue font-medium focus:outline-none focus:ring-2 focus:ring-theme-purple/40";

  return (
    <form
      id="lead-form"
      onSubmit={submit}
      className="relative scroll-mt-28 bg-white rounded-3xl border border-gray-100 shadow-xl p-6 sm:p-7"
      aria-labelledby="service-inquiry-heading"
    >
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-theme-purple mb-2">
        Quote · 15-min architecture call
      </p>
      <h2
        id="service-inquiry-heading"
        className="text-xl sm:text-2xl font-black text-theme-blue mb-2 leading-snug"
      >
        {heading}
      </h2>
      <p className="text-sm text-gray-500 font-light mb-5">
        Service:{" "}
        <span className="font-semibold text-theme-blue">{serviceLabel}</span>
      </p>

      <div
        aria-hidden="true"
        className="absolute left-[-9999px] opacity-0 h-0 overflow-hidden"
      >
        <label htmlFor="service-inquiry-website">Website</label>
        <input
          id="service-inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={data.website}
          onChange={onChange}
        />
      </div>

      <div className="space-y-3">
        <div>
          <label htmlFor="service-inquiry-name" className="sr-only">
            Your name
          </label>
          <input
            id="service-inquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={data.name}
            onChange={onChange}
            className={fieldClass}
            required
          />
        </div>
        <div>
          <label htmlFor="service-inquiry-email" className="sr-only">
            Work email
          </label>
          <input
            id="service-inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Work email"
            value={data.email}
            onChange={onChange}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="service-inquiry-phone" className="sr-only">
            Phone or WhatsApp
          </label>
          <input
            id="service-inquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Phone / WhatsApp"
            value={data.phone}
            onChange={onChange}
            className={fieldClass}
          />
        </div>
        <p className="text-xs text-gray-400 -mt-1">
          Provide a work email or a phone / WhatsApp number (or both).
        </p>
        <div>
          <label htmlFor="service-inquiry-brief" className="sr-only">
            Brief requirement
          </label>
          <textarea
            id="service-inquiry-brief"
            name="projectIdea"
            rows={3}
            placeholder="Brief requirement (users, modules, deadline)"
            value={data.projectIdea}
            onChange={onChange}
            className={`${fieldClass} resize-y min-h-[5.5rem]`}
            required
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 rounded-full bg-theme-purple text-white font-bold shadow-lg shadow-theme-purple/25 hover:bg-dark-theme-purple disabled:opacity-60 transition-colors"
        >
          {submitting ? "Sending..." : submitLabel}
        </button>
        {note ? (
          <p className="text-xs text-gray-400 text-center font-light leading-relaxed">
            {note}
          </p>
        ) : null}
      </div>
    </form>
  );
}
