import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/seo";
import B2BNav from "@/components/B2BNav";
import B2BFooter from "@/components/B2BFooter";
import DatasetsContent from "@/components/DatasetsContent";

export const metadata: Metadata = {
  title: "Agent Crash Prevention Datasets — Truzot",
  description: "Training data that teaches AI agents to recover from API errors. Reduce crashes by 40%, save debugging time, prevent customer-facing failures.",
  alternates: { canonical: `${SITE_CONFIG.url}/datasets` },
};

export default function DatasetsPage() {
  return (
    <div className="min-h-screen">
      <B2BNav />

      <main className="pt-32 pb-20 px-6">
        <DatasetsContent />
      </main>

      <B2BFooter />
    </div>
  );
}
