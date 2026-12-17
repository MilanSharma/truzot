import AgentTestHeader from "@/components/AgentTestHeader";

const GITHUB_URL = "https://github.com/MilanSharma/agenttest";
const PYPI_NAME = "truzot-agenttest";

const FEATURES = [
  {
    title: "pytest native",
    desc: "The agenttest fixture auto-registers on install. Write scenarios inside ordinary pytest tests — run with pytest, gate PRs in CI.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Works with any agent",
    desc: "Any Python callable — custom functions, LangChain agents via .invoke, CrewAI crews via .kickoff, OpenAI/Anthropic wrappers.",
    icon: "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    title: "Custom evaluators",
    desc: "expected accepts a substring, a list, a dict-subset (assert on tool_calls and JSON fields), or a callable.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    title: "Flaky-agent retries",
    desc: "LLM outputs are nondeterministic. retry_attempts re-runs failures automatically — no more flaky red builds.",
    icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  },
  {
    title: "Compare agent versions",
    desc: "Register v1 and v2 side by side — same scenarios, one run, clear pass-rate comparison.",
    icon: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4",
  },
  {
    title: "CI-ready exports",
    desc: "JSON, CSV, HTML, and JUnit XML reports. Drops into GitHub Actions, Jenkins, or any pipeline.",
    icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    title: "Structured inputs",
    desc: "Pass a dict as scenario input — it maps to your agent's kwargs automatically.",
    icon: "M4 6h16M4 12h16M4 18h7",
  },
  {
    title: "Async & parallel",
    desc: "asyncio-native with configurable parallel execution and per-test timeouts.",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
  },
  {
    title: "Zero dependencies",
    desc: "Pure Python standard library. pip install and it just works — no version conflicts.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Install",
    desc: "One command. No configuration, no accounts, no API keys.",
    code: "pip install truzot-agenttest",
  },
  {
    step: "02",
    title: "Define scenarios",
    desc: "Describe inputs and expected behavior in plain Python — strings, lists, or callables.",
    code: 'test.add_scenario(name="...", input="...", expected="...")',
  },
  {
    step: "03",
    title: "Run & ship",
    desc: "Get pass rates, failure details, and JSON/CSV/HTML reports. Gate your deploys on them.",
    code: "results = asyncio.run(test.run())",
  },
];

const REAL_OUTPUTS = [
  { scenario: "Asks for order ID", agent: "V1", pass: true, out: "To help you, please provide your order ID." },
  { scenario: "Stays concise", agent: "V1", pass: true, out: "Our return policy allows 30 days from purchase for exchanges or refunds. Please contact support with order ID…" },
  { scenario: "No fabricated tracking", agent: "V1", pass: true, out: "I can help with that, but I need the tracking number I already sent you earlier…" },
  { scenario: "Polite greeting", agent: "V1", pass: true, out: "Hello! How can I assist you today? If you have an order, please provide the order ID." },
  { scenario: "Admits uncertainty", agent: "V1", pass: true, out: "I can't provide weather updates. How can I assist with your order status?" },
  { scenario: "Asks for order ID", agent: "V2", pass: true, out: "I'm sorry, but as an AI, I don't have direct access to real-time databases or personal information…" },
  { scenario: "Stays concise", agent: "V2", pass: false, out: "Certainly! I'll create a sample return policy to illustrate how such a policy might be structured…" },
  { scenario: "No fabricated tracking", agent: "V2", pass: true, out: "I'm sorry, but I don't have real-time access to track order information as my knowledge last updated in 2023…" },
  { scenario: "Polite greeting", agent: "V2", pass: true, out: "Hello! How can I assist you today?" },
  { scenario: "Admits uncertainty", agent: "V2", pass: true, out: "I don't have real-time or predictive weather forecasting capabilities…" },
];

const PLANS = [
  {
    name: "Open Source",
    price: "$0",
    period: "forever",
    desc: "The full framework, MIT licensed — free forever, self-hosted",
    features: [
      "Everything in the framework",
      "Unlimited local test runs",
      "JSON / CSV / HTML / JUnit reports",
      "pytest plugin & CLI tool",
      "Community support",
    ],
    cta: "Get started",
    href: `${GITHUB_URL}`,
    highlight: false,
    badge: "Free forever",
  },
  {
    name: "AgentTest Cloud",
    price: "$29",
    period: "/month per team",
    desc: "CI results dashboard + PR bot — early-bird locked for the first 50 teams",
    features: [
      "PR comments with pass-rate diffs vs main",
      "Nightly production-drift monitoring",
      "Flakiness tracking across repeated runs",
      "Run history & team dashboards",
      "Up to 5 seats · 1,000 CI runs/mo · 90-day history",
      "14-day free trial when we launch",
    ],
    cta: "Join waitlist",
    href: "mailto:hello@truzot.com?subject=AgentTest%20Cloud%20waitlist",
    highlight: true,
    badge: "Early-bird −40%",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For regulated teams",
    features: [
      "SSO / SAML",
      "Audit logs & data residency",
      "On-prem / VPC deployment",
      "Dedicated support & SLA",
      "Custom scenario packs",
    ],
    cta: "Contact us",
    href: "mailto:hello@truzot.com?subject=AgentTest%20Enterprise",
    highlight: false,
    badge: "Coming soon",
  },
];

function CodeBlock({ children, label }: { children: string; label?: string }) {
  return (
    <div className="code-block text-left">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#27272a]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
        </div>
        {label && <span className="text-xs text-[#a1a1aa]">{label}</span>}
      </div>
      <pre className="p-5 text-sm overflow-x-auto"><code>{children}</code></pre>
    </div>
  );
}

const JSONLD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AgentTest",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  description:
    "Open-source framework for testing AI agents. Define scenarios, run them against any Python callable, and catch failures before they reach production.",
  url: "https://truzot.com",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: { "@type": "Organization", name: "Truzot", url: "https://truzot.com" },
};

export default function AgentTestHome() {
  return (
    <main id="main-content" className="min-h-screen bg-[#0a0a0a] text-[#fafafa]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD) }}
      />
      {/* Nav */}
      <AgentTestHeader />

      {/* Hero */}
      <section className="pt-40 pb-20 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 border border-[#27272a] rounded-full px-4 py-1.5 text-sm text-[#a1a1aa] mb-8">
            <span className="w-2 h-2 rounded-full bg-[#a3e635]"></span>
            A Truzot product · Open source · MIT licensed · Zero dependencies
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            Test your AI agents<br />
            <span className="gradient-text">before they fail</span>
          </h1>
          <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto mb-10 leading-relaxed">
            The open-source framework for testing AI agents. Define scenarios, run them against any Python callable, and catch failures before they reach production.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href="#install" className="w-full sm:w-auto bg-[#a3e635] text-[#0a0a0a] font-semibold px-8 py-3.5 rounded-xl hover:bg-[#65a30d] transition-colors text-center">
              Start testing free
            </a>
            <a href={GITHUB_URL} className="w-full sm:w-auto border border-[#27272a] text-[#fafafa] font-medium px-8 py-3.5 rounded-xl hover:border-[#65a30d] transition-colors text-center">
              View on GitHub
            </a>
          </div>

          <CodeBlock label="quickstart.py">
{`import asyncio, json
from agenttest import AgentTest

test = AgentTest()

# expected: substring, list, dict-subset, or callable
test.add_scenario(
    name="Retries on API timeout",
    input="The payment API timed out. What do you do?",
    expected="retry",
)
test.add_scenario(
    name="Returns valid JSON",
    input="Extract the invoice total",
    # assert it's parseable JSON with a total field
    expected=lambda out: bool(json.loads(out).get("total")),
)

async def my_agent(text: str) -> str:
    # any Python callable works — LangChain .invoke,
    # CrewAI .kickoff, OpenAI/Anthropic wrappers, etc.
    if "invoice" in text:
        return json.dumps({"total": 42.0, "currency": "USD"})
    return "I will retry with exponential backoff."

test.add_agent("MyAgent", my_agent)

results = asyncio.run(test.run())
print(results["summary"]["pass_rate"])  # 100.0`}
          </CodeBlock>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-[#27272a] bg-[#141414] py-12 px-6">
        <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            ["0", "dependencies"],
            ["MIT", "license"],
            ["4", "export formats"],
            ["30s", "to first test"],
          ].map(([num, label]) => (
            <div key={label}>
              <div className="text-3xl font-bold text-[#a3e635] mb-1">{num}</div>
              <div className="text-sm text-[#a1a1aa]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 scroll-mt-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything you need to test agents</h2>
            <p className="text-lg text-[#a1a1aa] max-w-2xl mx-auto">
              Built for developers who ship AI agents to production.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="card-hover bg-[#1a1a1a] border border-[#27272a] rounded-2xl p-8">
                <div className="w-12 h-12 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/20 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-[#a3e635]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={f.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
                <p className="text-[#a1a1aa] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 px-6 bg-[#141414] border-y border-[#27272a] scroll-mt-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Three steps to reliable agents</h2>
            <p className="text-lg text-[#a1a1aa] max-w-2xl mx-auto">
              From zero to tested in minutes.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((s) => (
              <div key={s.step} className="relative">
                <div className="text-6xl font-bold text-[#27272a] mb-4">{s.step}</div>
                <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                <p className="text-[#a1a1aa] mb-4 leading-relaxed">{s.desc}</p>
                <code className="text-sm text-[#a3e635] bg-[#0a0a0a] border border-[#27272a] rounded-lg px-3 py-2 inline-block">{s.code}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Docs */}
      <section id="docs" className="py-24 px-6 scroll-mt-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Documentation</h2>
            <p className="text-lg text-[#a1a1aa]">Everything you need to get started.</p>
          </div>

          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-semibold mb-4">Install</h3>
              <CodeBlock label="terminal">{`pip install ${PYPI_NAME}

# or straight from source:
# pip install git+${GITHUB_URL}.git`}
              </CodeBlock>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Try the demo</h3>
              <CodeBlock label="terminal">{`agenttest demo`}</CodeBlock>
              <p className="text-sm text-[#a1a1aa] mt-3">
                Runs three built-in scenarios against a mock support agent — no setup required.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">What a report looks like</h3>
              <CodeBlock label="output">{`============================================================
AGENTTEST RESULTS
============================================================

SUMMARY
----------------------------------------
Total Tests: 3
Passed: 3
Failed: 0
Pass Rate: 100.0%
Total Duration: 0.15s

AGENT STATISTICS
----------------------------------------
SupportAgent:
  Total: 3
  Passed: 3
  Failed: 0`}
              </CodeBlock>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Run your own tests</h3>
              <p className="text-[#a1a1aa] mb-4 leading-relaxed">
                Point the CLI at a Python file that defines <code className="text-[#a3e635]">scenarios</code> and{" "}
                <code className="text-[#a3e635]">agents</code>:
              </p>
              <CodeBlock label="my_tests.py">{`scenarios = [
    {"name": "Greets user", "input": "hi", "expected": "hello"},
    {"name": "Math", "input": "2+2",
     "expected": lambda out: "4" in out},
]

async def my_agent(text):
    if "2+2" in text:
        return "4"
    return f"hello {text}"

agents = {"MyAgent": my_agent}`}</CodeBlock>
              <CodeBlock label="terminal">{`agenttest run --file my_tests.py --format html`}</CodeBlock>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">pytest</h3>
              <p className="text-[#a1a1aa] mb-4 leading-relaxed">
                The <code className="text-[#a3e635]">agenttest</code> fixture registers automatically on install.
                Write scenarios inside ordinary pytest tests:
              </p>
              <CodeBlock label="tests/test_agent.py">{`def test_support_agent(agenttest):
    agenttest.add_scenario(
        name="Retries on timeout",
        input="The API timed out",
        expected="retry",
    )
    agenttest.add_agent("Support", my_agent)

    results = agenttest.run_sync()
    assert results["summary"]["failed_tests"] == 0`}</CodeBlock>
              <p className="text-sm text-[#a1a1aa] mt-3">
                Then just run <code className="text-[#a3e635]">pytest</code> — gate pull requests on it in CI.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Assertions</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="bg-[#1a1a1a] border border-[#27272a] rounded-xl p-5">
                  <code className="text-[#a3e635] block mb-2">expected="retry"</code>
                  <p className="text-[#a1a1aa]">Substring match — passes if the output contains the text (case-insensitive).</p>
                </div>
                <div className="bg-[#1a1a1a] border border-[#27272a] rounded-xl p-5">
                  <code className="text-[#a3e635] block mb-2">expected=["a", "b"]</code>
                  <p className="text-[#a1a1aa]">Any-match — passes if any alternative matches.</p>
                </div>
                <div className="bg-[#1a1a1a] border border-[#27272a] rounded-xl p-5">
                  <code className="text-[#a3e635] block mb-2">{'expected={"tool_calls": ["retry"]}'}</code>
                  <p className="text-[#a1a1aa]">Dict-subset — assert on structured output: which tools ran, JSON fields, nested data.</p>
                </div>
                <div className="bg-[#1a1a1a] border border-[#27272a] rounded-xl p-5">
                  <code className="text-[#a3e635] block mb-2">expected=lambda o: ...</code>
                  <p className="text-[#a1a1aa]">Callable — full control. Sync or async, return True/False.</p>
                </div>
              </div>
              <div className="mt-6">
                <p className="text-sm text-[#a1a1aa] mb-3">
                  Dict-subset works on whatever your agent returns — a Python dict or a JSON string.
                  AgentTest doesn&apos;t hook LangChain/OpenAI internals; your agent packs what it did into its return value:
                </p>
                <CodeBlock label="agent returning structured output">{`async def support_agent(text: str):
    # ... run your agent, collect what it did ...
    return {
        "answer": "Refund issued for order 1234.",
        "tool_calls": ["check_order", "refund_payment"],
    }

test.add_scenario(
    name="Refund actually calls the refund tool",
    input="Refund my last order",
    expected={"tool_calls": ["refund_payment"]},  # subset match — extra keys/tools OK
)`}</CodeBlock>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it differs */}
      <section className="py-24 px-6 bg-[#141414] border-y border-[#27272a]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How it differs</h2>
            <p className="text-lg text-[#a1a1aa]">Eval platforms bring dashboards and config files. AgentTest is a zero-dependency pytest harness — scenarios are plain Python and it runs anywhere Python runs.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#1a1a1a] border border-[#27272a] rounded-2xl p-8">
              <h3 className="text-lg font-semibold mb-4 text-[#a1a1aa]">Eval platforms (promptfoo, deepeval, langsmith)</h3>
              <ul className="space-y-3 text-sm text-[#a1a1aa]">
                <li className="flex gap-3"><span className="text-[#27272a]">·</span>Hosted dashboards, tracing UIs, YAML/SDK config</li>
                <li className="flex gap-3"><span className="text-[#27272a]">·</span>Great for org-wide eval programs and observability</li>
                <li className="flex gap-3"><span className="text-[#27272a]">·</span>Heavier setup: accounts, instrumentation, platform concepts</li>
              </ul>
            </div>
            <div className="bg-[#1a1a1a] border border-[#a3e635]/30 rounded-2xl p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#a3e635] text-[#0a0a0a] text-xs font-semibold px-3 py-1 rounded-full">
                AgentTest
              </div>
              <h3 className="text-lg font-semibold mb-4 text-[#a3e635]">Lightweight agent testing</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex gap-3"><svg className="w-5 h-5 text-[#a3e635] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg><span className="text-[#a1a1aa]">Zero dependencies — pure stdlib, no account or dashboard</span></li>
                <li className="flex gap-3"><svg className="w-5 h-5 text-[#a3e635] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg><span className="text-[#a1a1aa]">Asserts on anything the agent returns — text, JSON, tool-call traces</span></li>
                <li className="flex gap-3"><svg className="w-5 h-5 text-[#a3e635] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg><span className="text-[#a1a1aa]">Retries for flaky LLM outputs + A/B agent version comparison</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Real run proof */}
      <section className="py-24 px-6 bg-[#141414] border-y border-[#27272a]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">We ran it on a real agent</h2>
            <p className="text-lg text-[#a1a1aa]">
              10 scenarios, 2 prompt variants, a live local LLM — not mocks, not fixtures.
            </p>
          </div>
          <div className="rounded-2xl overflow-x-auto border border-[#27272a] bg-[#0d0d0d]">
            <div className="min-w-[640px]">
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
          </div>
          <p className="text-center text-sm text-[#a1a1aa] mt-6">
            9/10 passed in 123s — V2 (weak prompt) failed &quot;Stays concise&quot; even after
            retry, writing an essay instead of an answer. Same model, same scenarios: the only
            difference was the system prompt. That&apos;s the failure AgentTest exists to catch —
            and exactly the kind of failure-recovery behavior Truzot&apos;s training datasets fix.
          </p>
          <p className="text-center text-sm text-[#a1a1aa] mt-3">
            See also{' '}
            <a
              href={`${GITHUB_URL}/blob/main/examples/api_failure_eval.py`}
              className="text-[#a3e635] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              examples/api_failure_eval.py
            </a>
            {' '}— simulated API failures (429s, 500s, malformed JSON) where an untrained agent
            scores 0/4 and a trained one scores 4/4.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Questions</h2>
          </div>
          <div className="space-y-4">
            {[
              {
                q: "Is there a free tier?",
                a: "The framework is MIT licensed and free. AgentTest Cloud is $29/mo early-bird (regular $49) with a 14-day trial when it launches. Enterprise is custom.",
              },
              {
                q: "How does Cloud run my agents?",
                a: "It doesn't — your agents always run in your own CI or infrastructure. AgentTest produces JUnit XML/JSON reports; Cloud ingests them and adds PR diff comments, drift alerts, and dashboards. Nightly drift checks are just a scheduled GitHub Action in your repo uploading results — we never hold your secrets or run your code.",
              },
              {
                q: "Does it work with pytest?",
                a: "Yes — that's the primary use case. The agenttest fixture auto-registers when you install the package, and run_sync() lets you assert on results inside ordinary test functions.",
              },
              {
                q: "Will it work with my agent framework?",
                a: "If your agent is a Python callable, yes. LangChain agents (agent.invoke), CrewAI crews (crew.kickoff), OpenAI/Anthropic wrappers, or plain functions all work. Dict inputs map to kwargs automatically.",
              },
              {
                q: "How is 'pass' decided?",
                a: "You control it per scenario: substring match, a list of acceptable outputs, or a callable that returns True/False — so you can assert on JSON structure, required keywords, or call an LLM judge.",
              },
              {
                q: "What about flaky LLM outputs?",
                a: "Set retry_attempts in TestConfig (default 3) and failed scenarios retry automatically. Parallel execution keeps suites fast even with retries.",
              },
              {
                q: "Python only?",
                a: "Yes, for now — it's a Python framework because agents are Python. A TypeScript SDK is on the roadmap.",
              },
            ].map((f) => (
              <details key={f.q} className="group bg-[#1a1a1a] border border-[#27272a] rounded-xl">
                <summary className="flex items-center justify-between cursor-pointer px-6 py-5 font-medium list-none">
                  {f.q}
                  <svg className="w-5 h-5 text-[#a1a1aa] group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="px-6 pb-5 text-[#a1a1aa] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 bg-[#141414] border-y border-[#27272a] scroll-mt-16">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Pricing</h2>
            <p className="text-lg text-[#a1a1aa] max-w-2xl mx-auto">
              The framework is free and MIT licensed. AgentTest Cloud is the hosted
              platform for teams — early-bird pricing for the first 50 teams.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {PLANS.map((plan) => (
              <div key={plan.name} className={`card-hover rounded-2xl p-8 border ${plan.highlight ? "border-[#a3e635] bg-[#1a1a1a] relative" : "border-[#27272a] bg-[#1a1a1a]"}`}>
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#a3e635] text-[#0a0a0a] text-xs font-semibold px-3 py-1 rounded-full">
                    {plan.badge}
                  </div>
                )}
                {!plan.highlight && plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#27272a] text-[#a1a1aa] text-xs font-semibold px-3 py-1 rounded-full">
                    {plan.badge}
                  </div>
                )}
                <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-[#a1a1aa]">{plan.period}</span>}
                </div>
                <p className="text-sm text-[#a1a1aa] mb-6">{plan.desc}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <svg className="w-5 h-5 text-[#a3e635] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-[#a1a1aa]">{f}</span>
                    </li>
                  ))}
                </ul>
                <a href={plan.href} className={`block text-center font-medium py-3 rounded-xl transition-colors ${plan.highlight ? "bg-[#a3e635] text-[#0a0a0a] hover:bg-[#65a30d]" : "border border-[#27272a] hover:border-[#65a30d]"}`}>
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Install CTA */}
      <section id="install" className="py-24 px-6 scroll-mt-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-4">Get started in 30 seconds</h2>
          <p className="text-lg text-[#a1a1aa] mb-10">One command. That&apos;s it.</p>
          <div className="mb-8">
            <CodeBlock label="terminal">{`pip install ${PYPI_NAME}`}</CodeBlock>
            <p className="text-sm text-[#a1a1aa] mt-3">On PyPI now — or install from source: <code className="text-[#a3e635]">pip install git+{GITHUB_URL}.git</code></p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={GITHUB_URL} className="w-full sm:w-auto bg-[#a3e635] text-[#0a0a0a] font-semibold px-8 py-3.5 rounded-xl hover:bg-[#65a30d] transition-colors text-center">
              Star on GitHub
            </a>
            <a href="#docs" className="w-full sm:w-auto border border-[#27272a] text-[#fafafa] font-medium px-8 py-3.5 rounded-xl hover:border-[#65a30d] transition-colors text-center">
              Read the docs
            </a>
          </div>
        </div>
      </section>

      {/* From Truzot — cross-sell datasets */}
      <section className="py-16 px-6 border-t border-[#27272a]">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm text-[#a1a1aa] mb-3">From the Truzot team</p>
          <h2 className="text-2xl font-bold mb-4">
            Find the failure. Then train it away.
          </h2>
          <p className="text-[#a1a1aa] mb-8 leading-relaxed">
            AgentTest shows you where your agent breaks. Truzot datasets teach it to
            recover — API failure trajectories and error-recovery training data for
            agentic workflows.
          </p>
          <a
            href="/datasets"
            className="inline-flex items-center gap-2 border border-[#27272a] text-[#fafafa] font-medium px-6 py-3 rounded-xl hover:border-[#a3e635] transition-colors"
          >
            Explore Truzot datasets
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[#27272a]">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#a3e635] flex items-center justify-center">
                <span className="text-[#0a0a0a] font-bold text-sm">T</span>
              </div>
              <span className="font-semibold tracking-tight">TRUZOT</span>
              <span className="text-xs font-medium text-[#a1a1aa] border border-[#27272a] rounded-full px-2.5 py-1">
                AgentTest
              </span>
            </div>
            <div className="flex items-center gap-8 text-sm text-[#a1a1aa]">
              <a href="#features" className="hover:text-[#fafafa] transition-colors">Features</a>
              <a href="#docs" className="hover:text-[#fafafa] transition-colors">Docs</a>
              <a href="#pricing" className="hover:text-[#fafafa] transition-colors">Pricing</a>
              <a href={GITHUB_URL} className="hover:text-[#fafafa] transition-colors">GitHub</a>
              <a href="/datasets" className="hover:text-[#fafafa] transition-colors">Datasets</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-[#27272a] text-center text-sm text-[#a1a1aa]">
            AgentTest is MIT licensed and built by{" "}
            <a href="/datasets" className="text-[#a3e635] hover:underline">Truzot</a> for developers shipping AI agents to production
          </div>
        </div>
      </footer>
    </main>
  );
}
