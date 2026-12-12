import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { EditorialReveal } from "@/components/EditorialReveal";
import { SelectedWork } from "@/components/SelectedWork";
import { StackPhysics } from "@/components/StackPhysics";
import { TimelineDial } from "@/components/TimelineDial";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CustomCursor } from "@/components/CustomCursor";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#141416]">
      <CustomCursor />
      <Navbar />
      <Hero />
      <EditorialReveal />
      <SelectedWork />
      <StackPhysics />
      <TimelineDial />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
