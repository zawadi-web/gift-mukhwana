"use client";

import React, { useState, useCallback } from "react";
import { Mail, Phone, MapPin, CheckCircle2, AlertCircle } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface FormData {
  name: string;
  email: string;
  organization: string;
  serviceNeeded: string;
  estimatedBudget: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  name: "",
  email: "",
  organization: "",
  serviceNeeded: "Custom Business System / POS",
  estimatedBudget: "Standard ($1,000 - $3,000 / KES 130k - 400k)",
  message: "",
};

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value.slice(0, 2500) }));
      setErrors((prev) => ({ ...prev, [name]: "" }));
      setSubmitError(null);
    },
    []
  );

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name.";
    if (!formData.email.trim()) newErrors.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Please enter a valid email address.";
    if (!formData.message.trim())
      newErrors.message = "Please describe what you'd like to build.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setSubmitError(
          data.error || "Could not send message. Please email or WhatsApp me directly."
        );
        return;
      }
      setSubmitSuccess(true);
    } catch {
      setSubmitError("Network error. Please email or WhatsApp me directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#FAF8F4] text-[#141416] border-t border-[#141416]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#D96B18] font-semibold">
                Contact
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141416] mt-2 mb-4">
                Start a{" "}
                <span className="font-editorial italic font-normal text-[#141416]/75">
                  conversation.
                </span>
              </h2>
              <p className="text-[#141416]/70 text-base leading-relaxed">
                Have a product idea, an internal tool to build, or a payment flow to integrate? Send a note or message me on WhatsApp.
              </p>
            </div>

            <div className="space-y-5 pt-6 border-t border-[#141416]/10">
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-[#F6F3EC] border border-[#141416]/10 text-[#D96B18] rounded-lg">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-[#141416]/55 uppercase tracking-wider">
                    Email
                  </div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-base font-semibold text-[#141416] hover:text-[#D96B18] transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-[#F6F3EC] border border-[#141416]/10 text-[#D96B18] rounded-lg">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-[#141416]/55 uppercase tracking-wider">
                    Phone &amp; WhatsApp
                  </div>
                  <a
                    href={PERSONAL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-[#141416] hover:text-[#D96B18] transition-colors"
                  >
                    {PERSONAL_INFO.phoneFormatted}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-[#F6F3EC] border border-[#141416]/10 text-[#D96B18] rounded-lg">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-[#141416]/55 uppercase tracking-wider">
                    Location
                  </div>
                  <div className="text-sm font-medium text-[#141416]/75">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#141416]/12 p-7 sm:p-10 rounded-2xl shadow-sm">
            {submitSuccess ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-500/15 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-[#141416]">Message Sent</h3>
                <p className="text-[#141416]/70 text-sm max-w-md mx-auto leading-relaxed">
                  Thanks for reaching out—I&apos;ve received your note and will reply shortly.
                </p>
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFormData(INITIAL_FORM);
                      setSubmitSuccess(false);
                    }}
                    className="btn-primary"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {submitError && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-700 text-xs">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-mono uppercase tracking-wider text-[#141416]/65 mb-2"
                  >
                    What are we building?
                  </label>
                  <select
                    id="contact-service"
                    name="serviceNeeded"
                    value={formData.serviceNeeded}
                    onChange={handleChange}
                    className="w-full p-3 bg-[#FAF8F4] border border-[#141416]/15 rounded-lg text-[#141416] text-sm focus:outline-none focus:border-[#D96B18]"
                  >
                    <option value="Custom Business System / POS">
                      Custom Business System / POS
                    </option>
                    <option value="AI & WhatsApp Assistant">
                      AI &amp; WhatsApp Assistant
                    </option>
                    <option value="Payment Gateway & FinTech (M-Pesa / Paystack)">
                      Payment Gateway &amp; FinTech (M-Pesa / Paystack)
                    </option>
                    <option value="Full-Stack Web Application">
                      Full-Stack Web Application
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-[#141416]/65 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full p-3 bg-[#FAF8F4] border border-[#141416]/15 rounded-lg text-[#141416] text-sm placeholder:text-[#141416]/35 focus:outline-none focus:border-[#D96B18]"
                    />
                    {errors.name && (
                      <span className="text-rose-600 text-xs mt-1 block">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-[#141416]/65 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      className="w-full p-3 bg-[#FAF8F4] border border-[#141416]/15 rounded-lg text-[#141416] text-sm placeholder:text-[#141416]/35 focus:outline-none focus:border-[#D96B18]"
                    />
                    {errors.email && (
                      <span className="text-rose-600 text-xs mt-1 block">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-organization"
                    className="block text-xs font-mono uppercase tracking-wider text-[#141416]/65 mb-2"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="contact-organization"
                    type="text"
                    name="organization"
                    autoComplete="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    placeholder="Optional"
                    className="w-full p-3 bg-[#FAF8F4] border border-[#141416]/15 rounded-lg text-[#141416] text-sm placeholder:text-[#141416]/35 focus:outline-none focus:border-[#D96B18]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-[#141416]/65 mb-2"
                  >
                    Project Overview *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share what you're building and your timeline..."
                    className="w-full p-3 bg-[#FAF8F4] border border-[#141416]/15 rounded-lg text-[#141416] text-sm placeholder:text-[#141416]/35 focus:outline-none focus:border-[#D96B18]"
                  />
                  {errors.message && (
                    <span className="text-rose-600 text-xs mt-1 block">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary py-3.5 text-center"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
