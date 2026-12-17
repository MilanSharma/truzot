import type { Metadata } from "next";
import AgentTestHome from "@/components/AgentTestHome";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = {
  title: "AgentTest by Truzot — Test AI Agents Before They Fail",
  description:
    "AgentTest is the open-source framework by Truzot for testing AI agents. Define scenarios, run them against any Python callable, and catch failures before they reach production. pytest-native, zero dependencies, MIT licensed.",
  alternates: { canonical: SITE_CONFIG.url },
  openGraph: {
    title: "AgentTest — Test AI Agents Before They Fail",
    description:
      "Open-source framework for testing AI agents. pytest-native, custom evaluators, retries, JUnit reports. By Truzot.",
    url: SITE_CONFIG.url,
  },
};

export default function LandingPage() {
  return <AgentTestHome />;
}
