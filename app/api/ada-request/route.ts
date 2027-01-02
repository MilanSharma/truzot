import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createLogger } from "@/lib/logger";
import { withContext } from "@/lib/request-context";

const log = createLogger("ada-request");

// POST /api/ada-request — captures "free video walkthrough" / "top-5 fix
// checklist" requests from ADA report pages and the homepage, and emails
// them to hello@truzot.com via Resend. This is the conversation-first CTA
// replacement for cold Stripe checkout links.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INTENTS = new Set(["walkthrough", "checklist", "audit", "other"]);

export const POST = withContext(async (req: Request) => {
 try {
 const body = (await req.json()) as Record<string, unknown>;

 // Honeypot: real users never fill this
 if (typeof body.website === "string" && body.website.trim()) {
 return NextResponse.json({ success: true });
 }

 const name = String(body.name ?? "").trim().slice(0, 120);
 const email = String(body.email ?? "").trim().toLowerCase().slice(0, 200);
 const storeUrl = String(body.store_url ?? "").trim().slice(0, 300);
 const company = String(body.company ?? "").trim().slice(0, 160);
 const teamSize = String(body.team_size ?? "").trim().slice(0, 40);
 const visitors = String(body.monthly_visitors ?? "").trim().slice(0, 40);
 const timeline = String(body.timeline ?? "").trim().slice(0, 80);
 const slug = String(body.slug ?? "").trim().slice(0, 120);
 const intent = INTENTS.has(String(body.intent))
 ? String(body.intent)
 : "walkthrough";

 if (!name || !EMAIL_RE.test(email)) {
 return NextResponse.json(
 { error: "Name and a valid work email are required." },
 { status: 400 }
 );
 }

 if (!process.env.RESEND_API_KEY) {
 log.warn("RESEND_API_KEY not set; ada-request not delivered");
 return NextResponse.json({ success: true });
 }

 const resend = new Resend(process.env.RESEND_API_KEY);
 const reportLink = slug
 ? `https://www.truzot.com/ada-report/${slug}.html`
 : null;

 const rows: [string, string][] = [
 ["Name", name],
 ["Email", email],
 ["Company", company || "—"],
 ["Store URL", storeUrl || "—"],
 ["Report", reportLink ?? "—"],
 ["Intent", intent],
 ["Team size", teamSize || "—"],
 ["Monthly visitors", visitors || "—"],
 ["Timeline", timeline || "—"],
 ];

 const esc = (s: string) =>
 s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

 await resend.emails.send({
 from: "Truzot <hello@truzot.com>",
 to: "hello@truzot.com",
 subject: `[ADA request] ${intent} — ${name} (${storeUrl || slug || "direct"})`,
 html: `<div style="font-family:sans-serif;max-width:560px;margin:0 auto">
 <h2>New ADA walkthrough / checklist request</h2>
 <table style="width:100%;border-collapse:collapse">
 ${rows
 .map(
 ([k, v]) =>
 `<tr><td style="padding:8px 0;font-weight:bold;color:#333">${k}</td>` +
 `<td style="padding:8px 0">${esc(v)}</td></tr>`
 )
 .join("")}
 </table>
 <p style="color:#999;font-size:13px">Sent via truzot.com/ada-request</p>
 </div>`,
 });

 return NextResponse.json({ success: true });
 } catch (err) {
 log.error({ err }, "ada-request failed");
 return NextResponse.json(
 { error: "Something went wrong — please email hello@truzot.com directly." },
 { status: 500 }
 );
 }
});
