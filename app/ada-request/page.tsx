"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const INTENTS = [
 { value: "walkthrough", label: "Free 2-min video walkthrough of my top 3 checkout barriers" },
 { value: "checklist", label: "Free top-5 priority fix checklist" },
 { value: "audit", label: "Talk about the audit / remediation" },
];

const TEAM_SIZES = ["Just me", "2–10", "11–50", "51–200", "200+"];
const VISITORS = ["Under 10k/mo", "10k–100k/mo", "100k–1M/mo", "1M+/mo", "Not sure"];
const TIMELINES = [
 "Right now — active need",
 "Next 1–3 months",
 "3–6 months",
 "Just exploring",
];

// Pull the "Top issues hitting real shoppers" line out of the static
// report HTML so the form can show the prospect THEIR finding.
function useReportTopIssue(slug: string) {
 const [issue, setIssue] = useState<string | null>(null);
 useEffect(() => {
 if (!slug) return;
 fetch(`/ada-report/${encodeURIComponent(slug)}.html`)
 .then((r) => (r.ok ? r.text() : Promise.reject()))
 .then((html) => {
 const m = html.match(/Top issues hitting real shoppers:<\/b>\s*([^<]+)/);
 setIssue(m ? m[1].trim() : null);
 })
 .catch(() => setIssue(null));
 }, [slug]);
 return issue;
}

function RequestForm() {
 const sp = useSearchParams();
 const slug = sp.get("store") || sp.get("slug") || "";
 const topIssue = useReportTopIssue(slug);
 const [intent, setIntent] = useState(sp.get("intent") || "walkthrough");
 const [storeUrl, setStoreUrl] = useState("");
 const [company, setCompany] = useState("");
 const [teamSize, setTeamSize] = useState("");
 const [visitors, setVisitors] = useState("");
 const [timeline, setTimeline] = useState("");
 const [name, setName] = useState("");
 const [email, setEmail] = useState("");
 const [website, setWebsite] = useState(""); // honeypot
 const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

 async function submit(e: React.FormEvent) {
 e.preventDefault();
 setState("sending");
 try {
 const res = await fetch("/api/ada-request", {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify({
 name, email, store_url: storeUrl, company, slug, intent, website,
 team_size: teamSize, monthly_visitors: visitors, timeline,
 }),
 });
 if (!res.ok) throw new Error();
 setState("done");
 try {
 const sid = sessionStorage.getItem("tz-fn") || "";
 fetch("/api/track-funnel", {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify({
 event: "ada_walkthrough_request",
 sessionId: sid || undefined,
 metadata: { slug, kind: intent },
 }),
 });
 } catch {}
 } catch {
 setState("error");
 }
 }

 if (state === "done") {
 return (
 <div className="border border-[#65a30d]/40 rounded-xl p-8 bg-[#141414] text-center">
 <p className="text-xl font-semibold mb-2">Got it — talk soon.</p>
 <p className="text-[#a1a1aa] text-sm">
 We&apos;ll review your store and reply within one business day with
 next steps. Check your inbox for a confirmation.
 </p>
 </div>
 );
 }

 const inputCls =
 "w-full bg-[#0a0a0a] border border-[#27272a] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#a3e635]";
 const labelCls = "block text-sm font-medium mb-2";

 return (
 <form onSubmit={submit} className="border border-[#27272a] rounded-xl p-6 sm:p-8 bg-[#141414] space-y-5">
 {slug && (
 <div className="rounded-lg border border-[#65a30d]/30 bg-[#65a30d]/5 p-4">
 <p className="text-sm text-[#a1a1aa] mb-1">
 Your scan: <span className="text-[#a3e635] font-mono">{slug}</span>
 </p>
 {topIssue ? (
 <p className="text-sm text-[#fafafa]">
 Top issue our scanner found:{" "}
 <span className="text-[#a3e635]">{topIssue}</span>
 </p>
 ) : (
 <p className="text-sm text-[#a1a1aa]">Loading your scan summary…</p>
 )}
 </div>
 )}
 <div>
 <label className={labelCls}>What would you like?</label>
 <div className="space-y-2">
 {INTENTS.map((i) => (
 <label key={i.value} className="flex items-start gap-3 text-sm text-[#a1a1aa] cursor-pointer">
 <input type="radio" name="intent" value={i.value}
 checked={intent === i.value} onChange={() => setIntent(i.value)}
 className="mt-1 accent-[#a3e635]" />
 {i.label}
 </label>
 ))}
 </div>
 </div>
 <div className="grid sm:grid-cols-2 gap-4">
 <div>
 <label htmlFor="store" className={labelCls}>
 Store URL {slug ? <span className="text-[#a1a1aa] font-normal">(optional — we have your scan)</span> : null}
 </label>
 <input id="store" type="url" value={storeUrl} onChange={(e) => setStoreUrl(e.target.value)}
 placeholder="https://yourstore.com" className={inputCls} />
 </div>
 <div>
 <label htmlFor="company" className={labelCls}>Company</label>
 <input id="company" value={company} onChange={(e) => setCompany(e.target.value)}
 placeholder="Your store / brand name" className={inputCls} />
 </div>
 </div>
 <div className="grid sm:grid-cols-3 gap-4">
 <div>
 <label htmlFor="team" className={labelCls}>Team size</label>
 <select id="team" value={teamSize} onChange={(e) => setTeamSize(e.target.value)} className={inputCls}>
 <option value="">Select…</option>
 {TEAM_SIZES.map((t) => <option key={t}>{t}</option>)}
 </select>
 </div>
 <div>
 <label htmlFor="visitors" className={labelCls}>Monthly visitors</label>
 <select id="visitors" value={visitors} onChange={(e) => setVisitors(e.target.value)} className={inputCls}>
 <option value="">Select…</option>
 {VISITORS.map((v) => <option key={v}>{v}</option>)}
 </select>
 </div>
 <div>
 <label htmlFor="timeline" className={labelCls}>Timeline</label>
 <select id="timeline" value={timeline} onChange={(e) => setTimeline(e.target.value)} className={inputCls}>
 <option value="">Select…</option>
 {TIMELINES.map((t) => <option key={t}>{t}</option>)}
 </select>
 </div>
 </div>
 <div className="grid sm:grid-cols-2 gap-4">
 <div>
 <label htmlFor="name" className={labelCls}>Name</label>
 <input id="name" required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
 </div>
 <div>
 <label htmlFor="email" className={labelCls}>Work email</label>
 <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
 </div>
 </div>
 <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)}
 tabIndex={-1} autoComplete="off" aria-hidden="true"
 className="absolute opacity-0 pointer-events-none h-0 w-0" />
 {state === "error" && (
 <p className="text-sm text-[#f87171]">Something went wrong. Email us directly at hello@truzot.com.</p>
 )}
 <button type="submit" disabled={state === "sending"}
 className="w-full bg-[#a3e635] text-[#0a0a0a] font-semibold py-3 rounded-lg hover:bg-[#65a30d] transition disabled:opacity-60">
 {state === "sending" ? "Sending…" : "Request it — free, no obligation"}
 </button>
 <p className="text-xs text-[#a1a1aa] text-center">
 We reply within one business day. No card, no commitment.
 </p>
 </form>
 );
}

export default function AdaRequestPage() {
 return (
 <div className="ada-page min-h-screen bg-[#0a0a0a] text-[#fafafa]">
 <div className="pt-32 pb-20 px-6">
 <div className="mx-auto max-w-xl">
 <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4">
 See the exact breakage first — free
 </h1>
 <p className="text-[#a1a1aa] text-center mb-10">
 A 2-minute video walkthrough of your store&apos;s top checkout barriers,
 or the plain-English top-5 fix checklist. Recorded on your actual site.
 </p>
 <Suspense fallback={<div className="text-center text-[#a1a1aa]">Loading…</div>}>
 <RequestForm />
 </Suspense>
 <p className="text-center text-sm mt-8">
 <a href="/" className="text-[#a3e635] underline">← Back to truzot.com</a>
 </p>
 </div>
 </div>
 </div>
 );
}
