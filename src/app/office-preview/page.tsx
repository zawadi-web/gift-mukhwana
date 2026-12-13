import type { Metadata } from "next";
import { OfficeExperience } from "@/components/office/OfficeExperience";

export const metadata: Metadata = {
  title: "3D Office Stage C Preview | Gift Mukhwana",
  description:
    "Isolated Stage C preview of the procedural 3D architectural office and scroll-synchronized workspace assembly.",
};

export default function OfficePreviewPage() {
  return (
    <main className="min-h-screen bg-[#D7C8B6]">
      <OfficeExperience />
    </main>
  );
}
