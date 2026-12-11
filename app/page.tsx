import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/seo";
import B2BHomepage from "@/components/B2BHomepage";
import B2BNav from "@/components/B2BNav";
import B2BFooter from "@/components/B2BFooter";
import { WebPageSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Stop AI Agent Crashes in Production | Truzot",
  description: "Training data that teaches AI agents to recover from API errors. Reduce crashes by 40%, save 20+ hours of debugging, prevent customer-facing failures.",
  alternates: { canonical: SITE_CONFIG.url },
  openGraph: {
    title: "Truzot — Stop AI Agent Crashes in Production",
    description: "Training data that teaches AI agents to recover from API errors. Reduce crashes by 40%, save 20+ hours of debugging.",
    url: SITE_CONFIG.url,
  },
};

export default function LandingPage() {
  return (
    <>
      <WebPageSchema
        name="Truzot Synthetic Training Data"
        description="Premium synthetic training data for Agentic AI. 100% schema-validated JSONL datasets with built-in error-recovery logic."
      />
      <B2BNav />
      <B2BHomepage />
      <B2BFooter />
    </>
  );
}
