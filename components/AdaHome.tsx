import AdaHeader from "@/components/AdaHeader";
import AdaScanForm from "@/components/AdaScanForm";
import AdaPreviewTabs from "@/components/AdaPreviewTabs";
import AdaFaq from "@/components/AdaFaq";

const CONTACT = "mailto:hello@truzot.com?subject=ADA%20Compliance%20Audit";
const STRIPE = {
  audit: "https://book.stripe.com/5kQ6oIbY823ZdHS89VcQU02",
  protection: "https://buy.stripe.com/7sYaEYgeoaAvavGdufcQU03",
  managed: "https://buy.stripe.com/4gM8wQ1jufUP33eeyjcQU04",
};
const BUSINESS_CONTACT =
  process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ??
  "Truzot · S Jentilly Ln · Tempe, AZ 85281";

const STATS = [
  { value: "3,117+", label: "Federal ADA website lawsuits filed in 2025 (+27% YoY)" },
  { value: "$15k–25k", label: "Typical cost to defend a single lawsuit (commonly reported)" },
  { value: "$1M", label: "FTC fine against AccessiBe for false compliance claims (Apr 2025)" },
  { value: "1,416", label: "Sued companies in 2025 that already had an overlay widget installed" },
];

const FEATURES = [
  {
    title: "Real code fixes, not overlays",
    desc: "We remediate your Shopify Liquid theme, HTML, CSS, and JavaScript directly — semantic markup, focus management, ARIA, alt text, keyboard paths. Overlays don't survive a courtroom; code fixes do.",
    icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    title: "Conformance evidence log",
    desc: "Every scan, fix, and commit is timestamped into a dated audit trail — the documented, ongoing remediation program courts weigh. Dated remediation evidence supported the mootness dismissal in Jones v. Moscot.com (S.D.N.Y., Mar. 2026).",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    title: "Keyboard & screen-reader tested",
    desc: "Automated axe-core scans catch ~30-50% of WCAG issues. We manually test Tab navigation, focus traps in cart drawers, NVDA/VoiceOver flows — the barriers plaintiffs' experts target.",
    icon: "M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5",
  },
  {
    title: "Your live store is never touched",
    desc: "All fixes ship on an unpublished duplicate theme first. Automated re-scans verify no regressions before you ever click Publish. Your store never goes down.",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Free scan",
    desc: "We crawl your store's key pages — home, collection, product, cart, search — with axe-core WCAG 2.2 AA checks, keyboard-trap detection, and overlay-widget detection. You get a plain-English violation report within 24 hours.",
  },
  {
    step: "02",
    title: "Audit & fix plan",
    desc: "A prioritized remediation roadmap: which violations plaintiffs target first (cart drawers, product forms, promotional modals), what each fix involves, and what it costs. Fixed price, no hourly billing.",
  },
  {
    step: "03",
    title: "Remediate & protect",
    desc: "We fix your theme code on a duplicate theme, verify with automated + manual testing, and hand you a publish-ready theme plus a conformance evidence log. Ongoing plans re-scan weekly as your store changes.",
  },
];

const PLANS = [
  {
    name: "Free Scan",
    price: "$0",
    period: "one-time",
    desc: "See exactly what a plaintiff's lawyer would find.",
    features: [
      "WCAG 2.2 AA scan of 5+ key pages",
      "Keyboard-trap check on the cart flow",
      "Overlay-widget detection (AccessiBe/UserWay/etc.)",
      "Plain-English violation report in 24h",
    ],
    cta: "Get free scan",
    href: "#get-scan",
    highlight: false,
  },
  {
    name: "ADA Audit",
    price: "$497",
    period: "one-time",
    desc: "Know exactly what to fix, in what order, and what it costs.",
    features: [
      "Everything in Free Scan",
      "Manual keyboard + screen-reader testing",
      "Prioritized fix plan with WCAG citations",
      "30-minute walkthrough call",
      "You or your developer can use the plan directly",
      "$497 credited toward Protection month 1 if you upgrade within 30 days",
      "Audit only — remediation is scoped as a fixed-price sprint",
      "Founding customers: first 3 audits free for a logo + quote",
    ],
    cta: "Book an audit",
    href: STRIPE.audit,
    external: true,
    highlight: false,
  },
  {
    name: "Protection Plan",
    price: "$299",
    period: "/month",
    desc: "Ongoing compliance — we keep your store fixed as it changes.",
    features: [
      "Weekly automated re-scans",
      "Fix PRs for new violations shipped to a preview theme",
      "Initial remediation sprint priced from your audit",
      "Human QA sign-off before publish",
      "Dated conformance evidence log",
      "Accessible /pages/accessibility statement",
      "Cancel anytime",
    ],
    cta: "Start protection",
    href: STRIPE.protection,
    external: true,
    highlight: true,
  },
  {
    name: "Managed",
    price: "$599",
    period: "/month",
    desc: "Done-for-you compliance for high-risk catalogs.",
    features: [
      "Everything in Protection",
      "App & third-party widget remediation (Klaviyo, reviews, chat)",
      "Quarterly manual audit",
      "Priority support & compliance documentation for counsel",
    ],
    cta: "Talk to us",
    href: STRIPE.managed,
    external: true,
    highlight: false,
  },
];

const TRUST_ITEMS = [
  {
    title: "Secure payments via Stripe",
    desc: "Cards & ACH · instant tax receipt",
    icon: "M3 10h18M7 15h2m4 0h2M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    title: "7-Day Audit Guarantee",
    desc: "If the audit finds no actionable fixes, full $497 refund",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    title: "Zero Live-Site Risk",
    desc: "All changes happen on an unpublished duplicate preview theme",
    icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
  },
  {
    title: "Cancel Protection Anytime",
    desc: "No long-term lock-in, monthly billing",
    icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
  },
];

const FAQS = [
  {
    q: "Why not just use a $29/mo accessibility SaaS tool?",
    a: "Tools like AccessComply scan your site and hand you a list of issues — they don't fix your code, and their 'fixes' are often more overlay scripts. When a demand letter arrives, a scan report from a SaaS doesn't demonstrate remediation. We fix the actual theme code and maintain the dated conformance log that's become the standard defense. Different product: they're a scanner subscription, we're an engineering remediation program.",
  },
  {
    q: "Isn't an accessibility overlay (AccessiBe, UserWay) enough?",
    a: "No — and the market agrees. 1,416 companies sued in 2025 already had overlays installed, and the FTC fined AccessiBe $1M in April 2025 for claiming overlays provide compliance. Courts and plaintiffs' experts specifically test for real code-level barriers: keyboard traps in cart drawers, missing ARIA labels, unlabeled form fields. Overlays don't fix those.",
  },
  {
    q: "Will fixing my site guarantee I won't be sued?",
    a: "No one can honestly guarantee that — and be wary of anyone who does. What we provide is a documented, ongoing WCAG 2.2 AA remediation program: real code fixes, dated evidence logs, and re-scans as your store changes. Dated remediation evidence supported a mootness dismissal in Jones v. Moscot.com (S.D.N.Y., Mar. 2026) — one fact-specific ruling, not a guarantee. We are engineers, not lawyers — we don't provide legal advice.",
  },
  {
    q: "Do I need to give you access to my live store?",
    a: "Never for scanning — our crawler only reads public pages. For fixes, we work on an unpublished duplicate of your theme via Shopify collaborator access, verify everything, and you click Publish when you're satisfied. Your live store stays untouched until you approve.",
  },
  {
    q: "How long does remediation take, and what does the sprint cost?",
    a: "A typical Shopify theme audit-to-publish cycle is 1-2 weeks. Most theme remediation sprints run $500–$1,500 one-time depending on theme complexity and custom apps — quoted upfront at a fixed price after your audit, with zero hourly billing. The $299/mo Protection plan then covers ongoing monitoring and new-violation fixes.",
  },
  {
    q: "Do you work with WooCommerce too?",
    a: "Yes — the same WCAG 2.2 AA standard applies. WooCommerce remediation is quoted per-theme since plugin stacks vary more than Shopify's.",
  },
];

export default function AdaHome() {
  return (
    <div className="ada-page min-h-screen bg-[#0a0a0a] text-[#fafafa]">
      <AdaHeader />

      <main id="main-content">
        {/* Hero */}
        <section className="pt-32 pb-20 px-6 text-center" aria-labelledby="hero-heading">
          <div className="inline-flex items-center gap-2 border border-[#27272a] rounded-full px-4 py-1.5 text-sm text-[#a1a1aa] mb-8">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#a3e635]"></span>
            ADA Title III · WCAG 2.2 AA · Shopify &amp; WooCommerce
          </div>
          <h1 id="hero-heading" className="text-4xl sm:text-6xl font-bold tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
            ADA lawsuits are piling up. Your overlay widget won't save you.
          </h1>
          <p className="text-xl text-[#a1a1aa] max-w-2xl mx-auto mb-4 leading-relaxed">
            We scan your store like a plaintiff's expert does, fix the actual
            theme code — not an overlay script — and keep a dated conformance
            log that courts weigh documented, ongoing remediation for.
          </p>
          <p className="text-sm text-[#a1a1aa] max-w-2xl mx-auto mb-10">
            Free scan, report in 24h · $497 flat audit · ~3% of the $15–25k it
            costs to defend a single demand letter
          </p>
          <div id="get-scan" className="scroll-mt-24">
            <AdaScanForm />
          </div>
          <p className="mt-6 text-sm">
            <a href="#how-it-works" className="text-[#a3e635] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded">
              Or see how it works ↓
            </a>
          </p>
        </section>

        {/* Stats */}
        <section id="risk" aria-labelledby="risk-heading" className="border-y border-[#27272a] bg-[#141414] py-12 px-6">
          <h2 id="risk-heading" className="sr-only">The legal risk</h2>
          <div className="mx-auto max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-[#a3e635] mb-2">{s.value}</div>
                <div className="text-sm text-[#a1a1aa] leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-[#a1a1aa] mt-8">
            Sources:{" "}
            <a className="underline hover:text-[#fafafa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded" href="https://info.usablenet.com/2025-year-end-report-on-web-accessibility-lawsuits" target="_blank" rel="noopener noreferrer">UsableNet 2025 lawsuit report</a>,{" "}
            <a className="underline hover:text-[#fafafa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded" href="https://www.ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million" target="_blank" rel="noopener noreferrer">FTC AccessiBe order</a>,{" "}
            industry overlay-tracking data. Defense cost is a commonly reported range.
          </p>
          <div className="mx-auto max-w-4xl mt-8 rounded-xl border border-[#65a30d]/40 bg-[#141414] px-6 py-5 text-center">
            <p className="text-sm text-[#a1a1aa] mb-2">What our own scanner sees across 600+ stores scanned to date:</p>
            <p className="text-lg font-semibold text-[#fafafa]">
              ~85 WCAG violations per store on average · 52,000+ violation instances catalogued · 9,000+ rated critical · every one fixable at the theme level
            </p>
          </div>
        </section>

        {/* Why overlays fail */}
        <section aria-labelledby="overlay-heading" className="py-20 px-6">
          <div className="mx-auto max-w-4xl">
            <h2 id="overlay-heading" className="text-3xl font-bold mb-4 text-center">
              The widget market just became a legal liability
            </h2>
            <p className="text-[#a1a1aa] text-center mb-12 max-w-2xl mx-auto leading-relaxed">
              In April 2025 the FTC fined AccessiBe $1 million and barred it from
              claiming overlays deliver WCAG compliance. In 2025, 1,416
              companies that were sued already had an overlay installed. Courts
              now ask for documented, ongoing remediation — not a script tag.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="border border-[#27272a] rounded-xl p-6 bg-[#141414]">
                <h3 className="text-[#f87171] font-semibold mb-2">Overlay widgets</h3>
                <ul className="text-sm text-[#a1a1aa] space-y-2">
                  <li>· Inject a toolbar; don't fix your code</li>
                  <li>· Can't fix keyboard traps in cart drawers</li>
                  <li>· Can't add semantic labels to your forms</li>
                  <li>· Discredited by FTC; plaintiffs test for it</li>
                  <li>· $49–479/mo for false confidence</li>
                </ul>
              </div>
              <div className="border border-[#65a30d]/40 rounded-xl p-6 bg-[#141414]">
                <h3 className="text-[#a3e635] font-semibold mb-2">Truzot code remediation</h3>
                <ul className="text-sm text-[#a1a1aa] space-y-2">
                  <li>· Fixes your actual Liquid theme, HTML, CSS, JS</li>
                  <li>· Real keyboard navigation &amp; screen-reader paths</li>
                  <li>· Dated conformance evidence log</li>
                  <li>· Re-scans as your store changes</li>
                  <li>· Documented remediation courts have credited</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section aria-labelledby="features-heading" className="py-20 px-6 bg-[#141414] border-y border-[#27272a]">
          <div className="mx-auto max-w-6xl">
            <h2 id="features-heading" className="text-3xl font-bold text-center mb-4">Built for how plaintiffs test</h2>
            <p className="text-[#a1a1aa] text-center mb-12 max-w-2xl mx-auto">
              Demand-letter plaintiffs run automated scanners, then manually
              keyboard-test cart flows. We do both — plus the fixes.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {FEATURES.map((f) => (
                <div key={f.title} className="border border-[#27272a] rounded-xl p-6 bg-[#0a0a0a]">
                  <div aria-hidden="true" className="w-10 h-10 rounded-lg bg-[#a3e635]/10 flex items-center justify-center mb-4">
                    <svg className="w-5 h-5 text-[#a3e635]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={f.icon} />
                    </svg>
                  </div>
                  <h3 className="font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-[#a1a1aa] leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* See what you get */}
        <section aria-labelledby="preview-heading" className="py-20 px-6">
          <div className="mx-auto max-w-4xl">
            <h2 id="preview-heading" className="text-3xl font-bold text-center mb-4">See what you get</h2>
            <p className="text-[#a1a1aa] text-center mb-12 max-w-2xl mx-auto">
              The report your lawyer would request, the actual code we ship,
              and the audit trail that documents it all.
            </p>
            <AdaPreviewTabs />
            <p className="text-center text-sm mt-8">
              <a
                className="text-[#a3e635] underline hover:text-[#d9f99d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded"
                href="https://truzot.com/ada-report/parachutehome-com.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                See a real scan report (285 issues found on a live store) →
              </a>
            </p>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" aria-labelledby="how-heading" className="py-20 px-6 bg-[#141414] border-y border-[#27272a]">
          <div className="mx-auto max-w-5xl">
            <h2 id="how-heading" className="text-3xl font-bold text-center mb-12">From scan to protected in three steps</h2>
            <div className="space-y-8">
              {STEPS.map((s) => (
                <div key={s.step} className="flex gap-6 items-start border border-[#27272a] rounded-xl p-6 bg-[#0a0a0a]">
                  <div aria-hidden="true" className="text-4xl font-bold text-[#a3e635] shrink-0 w-16">{s.step}</div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                    <p className="text-[#a1a1aa] text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" aria-labelledby="pricing-heading" className="py-20 px-6">
          <div className="mx-auto max-w-6xl">
            <h2 id="pricing-heading" className="text-3xl font-bold text-center mb-4">Simple pricing, no hourly billing</h2>
            <p className="text-[#a1a1aa] text-center mb-8 max-w-2xl mx-auto">
              Start with a free scan. Pay only when you want the audit or the fixes.
            </p>
            <p className="text-center text-sm text-[#a1a1aa] mb-10 border border-[#27272a] rounded-lg py-3 px-4 max-w-3xl mx-auto bg-[#141414]">
              Typical path: <strong className="text-[#fafafa]">Free Scan → $497 Audit (credited 100% to Month 1) → Fixed Remediation Sprint → $299/mo Protection</strong>
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PLANS.map((p) => (
                <div
                  key={p.name}
                  className={`border rounded-xl p-6 flex flex-col ${
                    p.highlight
                      ? "border-[#a3e635] bg-[#0a0a0a] ring-1 ring-[#a3e635]/40"
                      : "border-[#27272a] bg-[#0a0a0a]"
                  }`}
                >
                  {p.highlight && (
                    <div className="text-xs font-semibold text-[#a3e635] mb-2 uppercase tracking-wide">
                      Most popular
                    </div>
                  )}
                  <h3 className="font-semibold text-lg">{p.name}</h3>
                  <div className="mt-3 mb-1">
                    <span className="text-3xl font-bold">{p.price}</span>
                    <span className="text-[#a1a1aa] text-sm"> {p.period}</span>
                  </div>
                  <p className="text-sm text-[#a1a1aa] mb-4">{p.desc}</p>
                  <ul className="text-sm text-[#a1a1aa] space-y-2 mb-6 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span aria-hidden="true" className="text-[#a3e635]">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={p.href}
                    {...("external" in p && p.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={`block text-center font-semibold py-2.5 rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] ${
                      p.highlight
                        ? "bg-[#a3e635] text-[#0a0a0a] hover:bg-[#65a30d]"
                        : "border border-[#27272a] text-[#fafafa] hover:border-[#65a30d]"
                    }`}
                  >
                    {p.cta}
                  </a>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-[#a1a1aa] mt-8 max-w-3xl mx-auto">
              WooCommerce and non-Shopify platforms quoted per engagement. Initial cleanup is a one-time sprint priced from your audit (typically $1,500–$5,000 depending on violation count for full-theme remediation; smaller targeted sprints run $500–$1,500); Protection then covers ongoing monitoring and new-violation fixes at $299/mo. Your live store is never touched without approval.
            </p>

            {/* Trust strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 max-w-5xl mx-auto">
              {TRUST_ITEMS.map((t) => (
                <div key={t.title} className="border border-[#27272a] rounded-xl p-5 bg-[#141414] text-center">
                  <svg aria-hidden="true" className="w-6 h-6 text-[#a3e635] mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={t.icon} />
                  </svg>
                  <div className="font-semibold text-sm mb-1">{t.title}</div>
                  <div className="text-xs text-[#a1a1aa] leading-snug">{t.desc}</div>
                </div>
              ))}
            </div>

            <p className="text-center text-sm text-[#a1a1aa] mt-10">
              Questions before buying? Email{" "}
              <a className="text-[#a3e635] underline hover:text-[#d9f99d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded" href={CONTACT}>
                hello@truzot.com
              </a>{" "}
              or{" "}
              <a className="text-[#a3e635] underline hover:text-[#d9f99d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded" href="mailto:hello@truzot.com?subject=ADA%20walkthrough%20request">
                book a 15-min technical walkthrough
              </a>
              .
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-heading" className="py-20 px-6 bg-[#141414] border-y border-[#27272a]">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq-heading" className="text-3xl font-bold text-center mb-12">Questions merchants ask</h2>
            <AdaFaq items={FAQS} />
          </div>
        </section>

        {/* Bottom CTA */}
        <section aria-labelledby="cta-heading" className="py-20 px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="cta-heading" className="text-3xl font-bold mb-4">Find out what plaintiffs already see</h2>
            <p className="text-[#a1a1aa] mb-8">
              Free scan. Plain-English report within 24 hours. No card, no commitment.
            </p>
            <AdaScanForm />
            <p className="text-sm text-[#a1a1aa] mt-8">
              Prefer email?{" "}
              <a className="text-[#a3e635] underline hover:text-[#d9f99d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded" href={CONTACT}>
                hello@truzot.com
              </a>
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#27272a] bg-[#0a0a0a] px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
            <div className="max-w-sm">
              <div className="flex items-center gap-2 mb-3">
                <div aria-hidden="true" className="w-7 h-7 rounded-lg bg-[#a3e635] flex items-center justify-center">
                  <span className="text-[#0a0a0a] font-bold text-xs">T</span>
                </div>
                <span className="font-semibold">TRUZOT · ADA Compliance</span>
              </div>
              <p className="text-sm text-[#a1a1aa] leading-relaxed">
                WCAG 2.2 AA theme remediation for Shopify &amp; WooCommerce.
              </p>
            </div>
            <nav aria-label="Legal" className="flex flex-col gap-2 text-sm">
              <a className="text-[#a1a1aa] hover:text-[#fafafa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded w-fit" href="/legal/privacy">Privacy Policy</a>
              <a className="text-[#a1a1aa] hover:text-[#fafafa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded w-fit" href="/legal/terms">Terms of Service</a>
              <a className="text-[#a1a1aa] hover:text-[#fafafa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded w-fit" href="/legal/refund">Refund &amp; Cancellation Policy</a>
              <a className="text-[#a1a1aa] hover:text-[#fafafa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635] rounded w-fit" href={CONTACT}>Contact — hello@truzot.com</a>
            </nav>
          </div>
          <div className="mt-10 pt-6 border-t border-[#27272a] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#a1a1aa]">
            <p>{BUSINESS_CONTACT}</p>
            <p>Tested to WCAG 2.2 AA · Engineering remediation, not legal advice</p>
          </div>
        </div>
      </footer>

      {/* Sticky mobile CTA - the form is far above the fold on small screens */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#27272a] bg-[#0a0a0a]/95 backdrop-blur px-4 py-3">
        <a
          href="#get-scan"
          className="block text-center bg-[#a3e635] text-[#0a0a0a] font-semibold py-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635]"
        >
          Get a free ADA scan
        </a>
      </div>
      {/* Spacer so the sticky bar never covers footer content */}
      <div aria-hidden="true" className="md:hidden h-16" />
    </div>
  );
}
