import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { RateCardCalculator } from "@/components/RateCardCalculator";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CustomCursor } from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Services & Rate Card | Gift Mukhwana",
  description:
    "Transparent software development rates, service packages, and an interactive project quote calculator in KES, USD, EUR, and GBP.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#141416]">
      <CustomCursor />
      <Navbar />

      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 pt-36 pb-24">
        {/* Page Header */}
        <header className="max-w-3xl pb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-[#D96B18] font-semibold mb-4">
            Rate Card &amp; Scope Builder
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#141416] leading-[1.04]">
            Services &amp;{" "}
            <span className="font-editorial italic font-normal text-[#141416]/75">
              engagements.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#141416]/70 mt-5 leading-relaxed">
            A transparent overview of packages and an interactive calculator—add any feature below to see your estimated budget update live.
          </p>
        </header>

        <RateCardCalculator />
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
