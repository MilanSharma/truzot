import type { Metadata } from "next";
import AdaHeader from "@/components/AdaHeader";
import { SITE_CONFIG } from "@/lib/seo";

const TITLE = "Accessibility Overlays vs Code Remediation — Truzot";
const DESCRIPTION =
  "AccessiBe, UserWay and EqualWeb inject a widget; they don't fix your code. Here's an honest comparison of overlay widgets, scan-only tools, and real WCAG code remediation for Shopify and WooCommerce stores.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_CONFIG.url}/compare/accessibility-widgets` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_CONFIG.url}/compare/accessibility-widgets` },
};

const ROWS: { feature: string; overlay: string; scanner: string; truzot: string }[] = [
  { feature: "Fixes your actual code", overlay: "No — sits on top", scanner: "No — lists issues", truzot: "Yes — theme code fixes" },
  { feature: "Keyboard & screen-reader paths", overlay: "Partial at best", scanner: "Detects only", truzot: "Tested + fixed" },
  { feature: "Cart / checkout barriers", overlay: "Rarely", scanner: "Flags them", truzot: "Fixed first — revenue path" },
  { feature: "Ongoing monitoring", overlay: "Claims yes", scanner: "Yes (alerts)", truzot: "Weekly re-scans + fixes" },
  { feature: "Documented remediation record", overlay: "No", scanner: "Report only", truzot: "Dated conformance log" },
  { feature: "Legal track record", overlay: "FTC fined AccessiBe $1M (2025)", scanner: "n/a", truzot: "Engineering, not legal advice" },
];

export default function ComparePage() {
 return (
 <div className="ada-page min-h-screen bg-[#0a0a0a] text-[#fafafa]">
 <AdaHeader />
 <main className="pt-32 pb-20 px-6">
 <div className="mx-auto max-w-4xl">
 <h1 className="text-3xl sm:text-5xl font-bold mb-6">
 Overlays, scanners, and real fixes — an honest comparison
 </h1>
 <p className="text-[#a1a1aa] text-lg mb-12 max-w-3xl">
 If you&apos;re comparing accessibility options for your store, here is
 what each category actually does — including ours, and where it falls
 short. We&apos;re engineers, not lawyers; this is not legal advice.
 </p>

 <div className="overflow-x-auto border border-[#27272a] rounded-xl mb-12">
 <table className="w-full text-sm">
 <thead>
 <tr className="border-b border-[#27272a] text-left">
 <th className="p-4 font-semibold"> </th>
 <th className="p-4 font-semibold text-[#f87171]">Overlay widgets<br /><span className="text-xs font-normal text-[#a1a1aa]">AccessiBe · UserWay · EqualWeb</span></th>
 <th className="p-4 font-semibold text-[#fbbf24]">Scan-only tools<br /><span className="text-xs font-normal text-[#a1a1aa]">Dashboards &amp; plugins</span></th>
 <th className="p-4 font-semibold text-[#a3e635]">Truzot<br /><span className="text-xs font-normal text-[#a1a1aa]">Code remediation</span></th>
 </tr>
 </thead>
 <tbody>
 {ROWS.map((r) => (
 <tr key={r.feature} className="border-b border-[#27272a] last:border-0">
 <td className="p-4 font-medium">{r.feature}</td>
 <td className="p-4 text-[#a1a1aa]">{r.overlay}</td>
 <td className="p-4 text-[#a1a1aa]">{r.scanner}</td>
 <td className="p-4 text-[#fafafa]">{r.truzot}</td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>

 <div className="grid sm:grid-cols-2 gap-6 mb-12">
 <div className="border border-[#27272a] rounded-xl p-6 bg-[#141414]">
 <h2 className="font-semibold mb-3">Why overlays keep getting sued-through</h2>
 <p className="text-sm text-[#a1a1aa] leading-relaxed">
 An overlay injects a toolbar over a page that is still inaccessible
 underneath. Screen readers still read the original DOM. In 2025,
 1,416 companies that were sued already had an overlay installed, and
 the FTC fined AccessiBe $1M and opened a refund program for license
 buyers in December 2026. A widget is not a remediation program.
 </p>
 </div>
 <div className="border border-[#27272a] rounded-xl p-6 bg-[#141414]">
 <h2 className="font-semibold mb-3">What we actually do</h2>
 <p className="text-sm text-[#a1a1aa] leading-relaxed">
 We scan your store, record a free 2-minute video walkthrough of your
 top checkout barriers, then — if you want it — fix the theme code on
 an unpublished duplicate, verify it, and keep a dated conformance
 log as your store changes. You see the breakage before you pay
 anything.
 </p>
 </div>
 </div>

 <div className="text-center space-y-4">
 <a href="/#get-scan" className="inline-block bg-[#a3e635] text-[#0a0a0a] font-semibold px-8 py-3 rounded-lg hover:bg-[#65a30d] transition">
 Get a free scan of your store
 </a>
 <p className="text-sm text-[#a1a1aa]">
 Or{" "}
 <a className="text-[#a3e635] underline" href="/ada-request?intent=walkthrough">
 request the free video walkthrough
 </a>{" "}
 of your top 3 checkout barriers.
 </p>
 </div>
 </div>
 </main>
 <footer className="border-t border-[#27272a] px-6 py-8 text-center text-xs text-[#a1a1aa]">
 Truzot is an engineering service, not a law firm. WCAG 2.2 AA remediation
 for Shopify &amp; WooCommerce. Not legal advice.
 </footer>
 </div>
 );
}
