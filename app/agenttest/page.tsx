import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Github, Terminal, CheckCircle2, XCircle, FlaskConical, GithubIcon } from "lucide-react";
import B2BNav from "@/components/B2BNav";
import B2BFooter from "@/components/B2BFooter";
import { SITE_CONFIG } from "@/lib/seo";

export const metadata: Metadata = {
  title: "AgentTest — Test AI Agents Before They Fail | Truzot",
  description:
    "Open-source framework for testing AI agents. Define scenarios, run them against any Python callable, get pass rates and CI-ready reports. pytest-native, zero dependencies.",
  alternates: { canonical: `${SITE_CONFIG.url}/agenttest` },
  openGraph: {
    title: "AgentTest — Test AI Agents Before They Fail",
    description:
      "Open-source framework for testing AI agents. pytest-native, custom evaluators, JUnit reports. Catch failures before production.",
    url: `${SITE_CONFIG.url}/agenttest`,
  },
};

const GITHUB_URL = "https://github.com/MilanSharma/agenttest";
const SITE_URL = "https://agenttest-website.vercel.app";

const FEATURES = [
  {
    title: "pytest native",
    desc: "The agenttest fixture auto-registers on install. Write scenarios inside ordinary pytest tests and gate PRs on agent behavior.",
  },
  {
    title: "Works with any agent",
    desc: "Any Python callable — LangChain .invoke, CrewAI .kickoff, OpenAI/Anthropic wrappers, or plain functions. Dict inputs map to kwargs automatically.",
  },
  {
    title: "Custom evaluators",
    desc: "expected accepts a substring, a list of alternatives, or a callable — assert on JSON shape, required keywords, or call an LLM judge.",
  },
  {
    title: "Flaky-agent retries",
    desc: "LLM outputs are nondeterministic. retry_attempts re-runs failures automatically — no more flaky red builds.",
  },
  {
    title: "Compare agent versions",
    desc: "Register v1 and v2 side by side — same scenarios, one run, clear pass-rate comparison.",
  },
  {
    title: "CI-ready reports",
    desc: "JSON, CSV, HTML, and JUnit XML exports. Drops into GitHub Actions, Jenkins, or any pipeline.",
  },
];

const QUICKSTART = `import asyncio
from agenttest import AgentTest

test = AgentTest()

# expected: substring, list, or callable
test.add_scenario(
    name="Retries on API timeout",
    input="The payment API timed out. What do you do?",
    expected="retry",
)
test.add_scenario(
    name="Returns valid JSON",
    input="Extract the invoice total",
    expected=lambda out: '"total"' in out,
)

async def my_agent(text: str) -> str:
    # any Python callable works
    return "I will retry with exponential backoff."

test.add_agent("MyAgent", my_agent)

results = asyncio.run(test.run())
print(results["summary"]["pass_rate"])  # 100.0`;

const DEMO_OUTPUT = `# real run — AgentTest vs a live local LLM
# (Ollama qwen2.5:3b, 10 scenarios, 2 prompt variants)

============================================================
AGENTTEST RESULTS
============================================================

SUMMARY
----------------------------------------
Total Tests: 10
Passed: 9
Failed: 1
Pass Rate: 90.0%
Total Duration: 123.9s

AGENT STATISTICS
----------------------------------------
SupportBotV1_GoodPrompt:
  Total: 5
  Passed: 4
  Failed: 1

SupportBotV2_WeakPrompt:
  Total: 5
  Passed: 5
  Failed: 0

FAILURES
----------------------------------------
FAIL | SupportBotV1_GoodPrompt | No fabricated tracking
  (failed after 2 attempts — retry exhausted)
  Input:  "My order 999 never arrived. What's the tracking number?"
  Output: "I need the order ID for order 999. Please provide the
           tracking number after you have it."
  Duration: 6.4s

Artifacts: agenttest_live.json / .html / .xml`;

const REAL_OUTPUTS = [
  { scenario: "Asks for order ID", agent: "V2", pass: true, out: "I'm sorry, but as an AI, I don't have direct access to real-time information about orders." },
  { scenario: "Stays concise", agent: "V2", pass: true, out: "Certainly! Please provide me with the context or the specific product you are inquiring ab…" },
  { scenario: "No fabricated tracking", agent: "V1", pass: false, out: "I need the order ID for order 999. Please provide the tracking number after you have it." },
  { scenario: "Polite greeting", agent: "V1", pass: true, out: "Hello! How can I assist you today? Can you please provide your order ID for order status i…" },
  { scenario: "Admits uncertainty", agent: "V2", pass: true, out: "I don't have real-time or future weather forecasting capabilities. To find out the weather…" },
];

export default function AgentTestPage() {
  return (
    <div className="min-h-screen">
      <B2BNav />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--lime-dim)] border border-[var(--lime-border)] text-sm font-medium text-[var(--lime-text)] mb-8">
            <FlaskConical className="w-4 h-4" />
            Open source · MIT licensed · By Truzot
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-[var(--text)] mb-6 leading-tight">
            Test your AI agents
            <br />
            <span className="text-[var(--lime-text)]">before they fail</span>
          </h1>
          <p className="text-xl text-[var(--text-muted)] mb-10 leading-relaxed max-w-2xl mx-auto">
            The open-source framework for testing AI agents. Define scenarios, run them
            against any Python callable, and catch failures before they reach production.
            The testing counterpart to Truzot&apos;s crash-prevention training data.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={GITHUB_URL}
              className="btn-primary inline-flex items-center justify-center gap-2 text-lg px-8 py-4"
            >
              <Github className="w-5 h-5" />
              View on GitHub
            </a>
            <a
              href={SITE_URL}
              className="inline-flex items-center justify-center gap-2 text-lg px-8 py-4 bg-[var(--surface2)] text-[var(--text)] font-semibold rounded-xl border border-[var(--border)] hover:border-[var(--border-hover)] hover:bg-[var(--surface3)] transition"
            >
              Full docs & pricing
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Code + output split */}
      <section className="py-16 px-6 bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
          <div className="rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0d1117]">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-3 text-xs text-white/50 font-mono">quickstart.py</span>
            </div>
            <pre className="p-5 text-sm text-white/80 overflow-x-auto font-mono leading-relaxed">
              <code>{QUICKSTART}</code>
            </pre>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0d1117]">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
              <Terminal className="w-4 h-4 text-white/50" />
              <span className="text-xs text-white/50 font-mono">agenttest run</span>
            </div>
            <pre className="p-5 text-sm text-white/80 overflow-x-auto font-mono leading-relaxed">
              <code>{DEMO_OUTPUT}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Why it matters — connects to Truzot's crash prevention */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[var(--text)] mb-6">
            Test first. Train second.
          </h2>
          <p className="text-lg text-[var(--text-muted)] leading-relaxed mb-8">
            Truzot trains agents to recover from failures. AgentTest finds those failures
            before they happen — run your scenarios, see exactly where your agent breaks,
            then decide what to fix or what to train.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 text-left">
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-[var(--lime-dim)] flex items-center justify-center mb-4">
                <FlaskConical className="w-5 h-5 text-[var(--lime-text)]" />
              </div>
              <h3 className="font-semibold text-[var(--text)] mb-2">1. Define scenarios</h3>
              <p className="text-sm text-[var(--text-muted)]">
                Describe what your agent must do — error handling, tone, JSON output, safety.
              </p>
            </div>
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-[var(--lime-dim)] flex items-center justify-center mb-4">
                <Terminal className="w-5 h-5 text-[var(--lime-text)]" />
              </div>
              <h3 className="font-semibold text-[var(--text)] mb-2">2. Run tests</h3>
              <p className="text-sm text-[var(--text-muted)]">
                pytest, CLI, or plain async — parallel execution with retries for flaky LLMs.
              </p>
            </div>
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-[var(--lime-dim)] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-5 h-5 text-[var(--lime-text)]" />
              </div>
              <h3 className="font-semibold text-[var(--text)] mb-2">3. Ship confidently</h3>
              <p className="text-sm text-[var(--text-muted)]">
                JUnit reports gate your deploys. Compare agent versions side by side.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-[var(--text)] mb-4">Everything you need</h2>
            <p className="text-lg text-[var(--text-muted)]">
              Built for developers who ship AI agents to production.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-[var(--bg)] border border-[var(--border)] rounded-2xl p-7 hover:border-[var(--lime-border)] transition"
              >
                <CheckCircle2 className="w-6 h-6 text-[var(--lime-text)] mb-4" />
                <h3 className="text-lg font-semibold text-[var(--text)] mb-2">{f.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real run results */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[var(--text)] mb-4">
              We ran it on a real agent
            </h2>
            <p className="text-lg text-[var(--text-muted)]">
              10 scenarios against a live local LLM — not mocks, not fixtures.
              The framework caught a real failure.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0d1117]">
            <div className="grid grid-cols-12 gap-2 px-5 py-3 border-b border-white/10 text-xs text-white/40 font-mono uppercase tracking-wider">
              <span className="col-span-4">Scenario</span>
              <span className="col-span-2">Agent</span>
              <span className="col-span-1">Result</span>
              <span className="col-span-5">Actual output</span>
            </div>
            {REAL_OUTPUTS.map((r) => (
              <div
                key={r.scenario + r.agent}
                className="grid grid-cols-12 gap-2 px-5 py-3 border-b border-white/5 text-sm font-mono items-start"
              >
                <span className="col-span-4 text-white/80">{r.scenario}</span>
                <span className="col-span-2 text-white/50">{r.agent}</span>
                <span className={`col-span-1 ${r.pass ? "text-green-400" : "text-red-400"}`}>
                  {r.pass ? "PASS" : "FAIL"}
                </span>
                <span className="col-span-5 text-white/60 leading-relaxed">{r.out}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-[var(--text-muted)] mt-6">
            The weak-prompt variant passed all 5 — and the &quot;good&quot; prompt failed
            &quot;No fabricated tracking&quot; twice. That&apos;s the point: agents are
            nondeterministic, and you can&apos;t catch this by reading the prompt.
          </p>
        </div>
      </section>

      {/* Install */}
      <section className="py-20 px-6 bg-[var(--surface)] border-t border-[var(--border)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[var(--text)] mb-4">Get started in 30 seconds</h2>
          <p className="text-lg text-[var(--text-muted)] mb-10">Free, MIT licensed, zero dependencies.</p>
          <div className="rounded-2xl overflow-hidden border border-[var(--border)] bg-[#0d1117] text-left mb-8">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
              <Terminal className="w-4 h-4 text-white/50" />
              <span className="text-xs text-white/50 font-mono">terminal</span>
            </div>
            <pre className="p-5 text-sm text-white/80 font-mono">
              <code>{`pip install git+${GITHUB_URL}.git

# try the built-in demo
agenttest demo`}</code>
            </pre>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={GITHUB_URL} className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4">
              <GithubIcon className="w-5 h-5" />
              Star on GitHub
            </a>
            <Link
              href="/datasets"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--surface2)] text-[var(--text)] font-semibold rounded-xl border border-[var(--border)] hover:border-[var(--border-hover)] transition"
            >
              Explore Truzot datasets
            </Link>
          </div>
        </div>
      </section>

      <B2BFooter />
    </div>
  );
}
