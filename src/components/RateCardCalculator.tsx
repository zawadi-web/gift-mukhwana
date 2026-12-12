"use client";

import React, { useState, useMemo } from "react";
import {
  SERVICE_PACKAGES,
  CALCULATOR_PROJECT_TYPES,
  CALCULATOR_FEATURES,
  CURRENCY_OPTIONS,
} from "@/data/servicesData";
import { Check, CheckCircle2, AlertCircle, ArrowDownRight, MessageSquare } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";

export const RateCardCalculator: React.FC = () => {
  const { scrollTo } = useSmoothScroll();

  // Calculator state
  const [selectedTypeId, setSelectedTypeId] = useState<string>("website");
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Currency converter state
  const [kesInput, setKesInput] = useState<string>("30000");
  const [currencyCode, setCurrencyCode] = useState<"USD" | "EUR" | "GBP">("USD");

  const selectedType = useMemo(
    () =>
      CALCULATOR_PROJECT_TYPES.find((t) => t.id === selectedTypeId) ??
      CALCULATOR_PROJECT_TYPES[0],
    [selectedTypeId]
  );

  const addonsTotal = useMemo(() => {
    return CALCULATOR_FEATURES.reduce(
      (sum, f) => (selectedFeatureIds.includes(f.id) ? sum + f.priceKes : sum),
      0
    );
  }, [selectedFeatureIds]);

  const totalKes = selectedType.basePriceKes + addonsTotal;
  const minEstimate = Math.round(totalKes * 0.85);
  const maxEstimate = Math.round(totalKes * 1.15);

  const toggleFeature = (id: string) => {
    setSelectedFeatureIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setSubmitted(false);
  };

  const handleSelectPackage = (calculatorTypeId: string) => {
    setSelectedTypeId(calculatorTypeId);
    setSubmitted(false);
    scrollTo("calculator", -90);
  };

  const activeCurrency =
    CURRENCY_OPTIONS.find((c) => c.code === currencyCode) ?? CURRENCY_OPTIONS[0];
  const numericKes = Math.max(0, Number(kesInput) || 0);
  const convertedAmount = (numericKes / activeCurrency.kesPerUnit).toFixed(2);

  const selectedFeatureLabels = CALCULATOR_FEATURES.filter((f) =>
    selectedFeatureIds.includes(f.id)
  ).map((f) => `${f.label} (+${f.priceKes.toLocaleString()} KES)`);

  const whatsappEstimateUrl = `https://wa.me/254769047490?text=${encodeURIComponent(
    `Hi Gift, I configured an estimate on your Rate Card:\n• Project Type: ${selectedType.label} (${selectedType.basePriceKes.toLocaleString()} KES)\n• Add-ons: ${
      selectedFeatureLabels.length ? selectedFeatureLabels.join(", ") : "None"
    }\n• Estimated Range: ${minEstimate.toLocaleString()} - ${maxEstimate.toLocaleString()} KES`
  )}`;

  const handleProposalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubmitError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: email.split("@")[0],
          email,
          organization: "Rate Card Proposal Request",
          serviceNeeded: selectedType.label,
          estimatedBudget: `${minEstimate.toLocaleString()} - ${maxEstimate.toLocaleString()} KES`,
          message: `Formal proposal request from Rate Card Calculator.\n\nProject Type: ${selectedType.label} (Base ${selectedType.basePriceKes.toLocaleString()} KES)\nSelected Features: ${
            selectedFeatureLabels.length ? selectedFeatureLabels.join(", ") : "None"
          }\nBase + Add-ons Total: ${totalKes.toLocaleString()} KES\nEstimated Range (±15%): ${minEstimate.toLocaleString()} - ${maxEstimate.toLocaleString()} KES`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setSubmitError(
          data.error || "Could not submit proposal request. Please try WhatsApp."
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Network error. Please try sending via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-24">
      {/* ── 1. Service Packages (3-Column Grid) ── */}
      <section aria-labelledby="packages-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#141416]/12 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#D96B18] font-semibold">
              Transparent Rates
            </span>
            <h2
              id="packages-heading"
              className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141416] mt-2"
            >
              Service{" "}
              <span className="font-editorial italic font-normal text-[#141416]/75">
                packages.
              </span>
            </h2>
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#141416]/55">
            All baselines in KES
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICE_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-2xl border border-[#141416]/12 bg-[#FAF8F4] p-7 flex flex-col justify-between hover:border-[#D96B18]/60 transition-colors"
            >
              <div>
                <h3 className="text-xl font-bold text-[#141416]">{pkg.title}</h3>
                <div className="text-sm font-mono font-semibold text-[#D96B18] mt-2 pb-5 border-b border-[#141416]/10">
                  {pkg.priceLabel}
                </div>

                <ul className="space-y-3 py-6">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[#141416]/80"
                    >
                      <Check className="w-4 h-4 text-[#D96B18] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelectPackage(pkg.calculatorTypeId)}
                className="w-full py-3 px-4 rounded-full bg-[#141416] hover:bg-[#D96B18] text-[#FAF8F4] text-xs font-mono uppercase tracking-wider font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Select &amp; Configure</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── 2. Custom Project Calculator + Currency Converter ── */}
      <section
        id="calculator"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Custom Project Calculator (8 cols) */}
        <div className="lg:col-span-8 rounded-2xl border border-[#141416]/12 bg-[#FAF8F4] p-7 sm:p-10 space-y-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#D96B18] font-semibold">
              Interactive Quote Builder
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#141416] mt-1.5">
              Custom Project Calculator
            </h2>
            <p className="text-sm text-[#141416]/65 mt-2">
              Choose a base architecture and add features—your estimate updates live.
            </p>
          </div>

          {/* Step 1: Project Type */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider font-bold text-[#141416]">
              1. Project Type
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {CALCULATOR_PROJECT_TYPES.map((type) => {
                const active = type.id === selectedTypeId;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => {
                      setSelectedTypeId(type.id);
                      setSubmitted(false);
                    }}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#D96B18] bg-white shadow-sm ring-1 ring-[#D96B18]"
                        : "border-[#141416]/12 bg-white/50 hover:border-[#141416]/30"
                    }`}
                  >
                    <div className="text-sm font-bold text-[#141416]">
                      {type.label}
                    </div>
                    <div className="text-xs font-mono font-semibold text-[#D96B18] mt-1">
                      {type.basePriceKes.toLocaleString()} KES
                    </div>
                    <div className="text-[11px] text-[#141416]/60 mt-1.5 leading-snug">
                      {type.description}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Core Features */}
          <div className="space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider font-bold text-[#141416]">
              2. Core Features (Select all that apply)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CALCULATOR_FEATURES.map((feat) => {
                const checked = selectedFeatureIds.includes(feat.id);
                return (
                  <label
                    key={feat.id}
                    htmlFor={`feature-${feat.id}`}
                    className={`flex items-center justify-between gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      checked
                        ? "border-[#D96B18] bg-white shadow-sm"
                        : "border-[#141416]/12 bg-white/50 hover:border-[#141416]/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        id={`feature-${feat.id}`}
                        name={`feature-${feat.id}`}
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleFeature(feat.id)}
                        className="w-4 h-4 accent-[#D96B18] cursor-pointer shrink-0"
                      />
                      <span className="text-sm font-medium text-[#141416]">
                        {feat.label}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-[#D96B18] font-semibold whitespace-nowrap">
                      +{feat.priceKes.toLocaleString()} KES
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Live Estimate Range Display */}
          <div className="rounded-xl bg-[#ECE7DC] border border-[#141416]/12 p-6 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-widest text-[#141416]/65 font-semibold">
                Estimated Budget Range (±15%)
              </span>
              <span className="text-xs font-mono text-[#141416]/60">
                Base {selectedType.basePriceKes.toLocaleString()} + Add-ons{" "}
                {addonsTotal.toLocaleString()} = {totalKes.toLocaleString()} KES
              </span>
            </div>
            <div className="text-3xl sm:text-4xl font-bold font-mono text-[#D96B18]">
              {minEstimate.toLocaleString()} – {maxEstimate.toLocaleString()} KES
            </div>
            <p className="text-xs text-[#141416]/65">
              Preliminary estimate. A formal proposal is provided after reviewing your exact scope.
            </p>
          </div>

          {/* Step 3: Email & Submit */}
          {submitted ? (
            <div className="rounded-xl bg-white border border-emerald-500/30 p-6 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-sm font-bold text-[#141416]">
                  Proposal Request Sent
                </div>
                <p className="text-xs text-[#141416]/70">
                  I&apos;ve received your configured estimate ({minEstimate.toLocaleString()} –{" "}
                  {maxEstimate.toLocaleString()} KES) and will reply to {email} shortly.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleProposalSubmit} className="space-y-4">
              <label
                htmlFor="proposal-email"
                className="block text-xs font-mono uppercase tracking-wider font-bold text-[#141416]"
              >
                3. Your Email Address
              </label>
              <p className="text-xs text-[#141416]/65">
                Enter your email to receive a formal proposal based on this configuration.
              </p>

              {submitError && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-700 text-xs">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="proposal-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubmitError(null);
                  }}
                  placeholder="your.email@example.com"
                  className="flex-1 p-3.5 bg-white border border-[#141416]/15 rounded-full text-sm text-[#141416] placeholder:text-[#141416]/35 focus:outline-none focus:border-[#D96B18]"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3.5 rounded-full bg-[#141416] hover:bg-[#D96B18] text-[#FAF8F4] text-xs font-mono uppercase tracking-wider font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {submitting ? "Sending..." : "Submit for Formal Proposal"}
                </button>
              </div>

              <div className="pt-1">
                <a
                  href={whatsappEstimateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#141416]/70 hover:text-[#D96B18] transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Or send this exact estimate on WhatsApp →</span>
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Right: Currency Converter Sidebar (4 cols) */}
        <aside className="lg:col-span-4 rounded-2xl border border-[#141416]/12 bg-[#FAF8F4] p-7 space-y-6 lg:sticky lg:top-28">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#D96B18] font-semibold">
                Reference
              </span>
              <h3 className="text-xl font-bold text-[#141416] mt-1">
                Currency Converter
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setKesInput(String(totalKes))}
              className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-[#141416]/15 hover:border-[#D96B18] text-[#141416]/75 hover:text-[#D96B18] transition-colors cursor-pointer"
            >
              Sync Estimate
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="kes-amount"
                className="block text-xs font-mono uppercase tracking-wider text-[#141416]/65 mb-1.5"
              >
                Amount (KES)
              </label>
              <input
                id="kes-amount"
                type="number"
                min={0}
                value={kesInput}
                onChange={(e) => setKesInput(e.target.value)}
                className="w-full p-3 bg-white border border-[#141416]/15 rounded-lg text-sm font-mono text-[#141416] focus:outline-none focus:border-[#D96B18]"
              />
            </div>

            <div>
              <label
                htmlFor="convert-currency"
                className="block text-xs font-mono uppercase tracking-wider text-[#141416]/65 mb-1.5"
              >
                Convert To
              </label>
              <select
                id="convert-currency"
                value={currencyCode}
                onChange={(e) =>
                  setCurrencyCode(e.target.value as "USD" | "EUR" | "GBP")
                }
                className="w-full p-3 bg-white border border-[#141416]/15 rounded-lg text-sm text-[#141416] focus:outline-none focus:border-[#D96B18]"
              >
                {CURRENCY_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl bg-[#ECE7DC] border border-[#141416]/10 p-5">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#141416]/60">
              Estimated Amount
            </div>
            <div className="text-2xl font-bold font-mono text-[#141416] mt-1">
              {convertedAmount} {activeCurrency.code}
            </div>
          </div>

          <p className="text-[11px] text-[#141416]/60 leading-relaxed">
            Estimates use indicative exchange rates (1 USD = 150 KES, 1 GBP = 200 KES). Final proposals are billed in KES or agreed USD equivalent.
          </p>
        </aside>
      </section>
    </div>
  );
};
