import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { WorkShowcase } from "@/components/WorkShowcase";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CustomCursor } from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Selected Work | Gift Mukhwana",
  description:
    "Interactive showcase of live production software, WhatsApp AI assistants, privacy-first health platforms, offline POS engines, and M-Pesa checkouts by Gift Mukhwana.",
};

export default function WorkPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#141416]">
      <CustomCursor />
      <Navbar />

      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 pt-36 pb-24">
        <header className="max-w-3xl pb-12">
          <div className="text-xs font-mono uppercase tracking-widest text-[#D96B18] font-semibold mb-4">
            Selected Work · 2024—2026
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#141416] leading-[1.04]">
            Shipped systems &amp;{" "}
            <span className="font-editorial italic font-normal text-[#141416]/75">
              live products.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#141416]/70 mt-5 leading-relaxed">
            Every system below is in active production. Preview the product reels, switch slides, or launch any platform live.
          </p>
        </header>

        <WorkShowcase />
      </div>

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
