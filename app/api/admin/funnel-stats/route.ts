import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { createLogger } from "@/lib/logger";
import { withContext } from "@/lib/request-context";

const log = createLogger("funnel-stats");

/**
 * Read-only funnel stats for the ADA report beacon.
 *
 * The beacon (public/ada-report/*.html) writes ada_report_view,
 * ada_report_engagement and ada_report_cta_click rows into funnel_events
 * via /api/track-funnel. This endpoint aggregates them so we can see
 * email -> view -> click conversion without dashboard access.
 *
 * Bot filtering: email-security link scanners (Microsoft Defender/SafeLinks,
 * Proofpoint, Mimecast, Barracuda) and headless crawlers fetch report URLs
 * with non-browser user agents. We classify each view as:
 *   - bot:      UA matches a known scanner/bot pattern
 *   - engaged:  the same session also fired engagement (10s dwell or 25%
 *               scroll) or a CTA click - the strongest human signal
 *   - browser:  remaining views with a normal browser UA (unconfirmed)
 *
 * Security: Bearer FUNNEL_STATS_TOKEN (falls back to CRON_SECRET).
 */

const BOT_UA =
  /safelinks|proofpoint|mimecast|barracuda|googleimageproxy|crawl|spider|slurp|bingpreview|facebookexternalhit|twitterbot|linkedinbot|whatsapp|telegrambot|headless|phantom|puppeteer|playwright|selenium|curl|wget|python-requests|httpclient|okhttp|java\/|go-http|axios|node-fetch|uptimerobot|pingdom|statuscake|datadog|newrelic|archive\.org|wayback/i;

const BROWSER_UA = /mozilla|applewebkit|chrome|safari|firefox|edg\//i;

export const GET = withContext(async (req: Request) => {
 const authHeader = req.headers.get("authorization");
 const token =
 process.env.FUNNEL_STATS_TOKEN || process.env.CRON_SECRET;

 if (!token || authHeader !== `Bearer ${token}`) {
 return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
 }

 const days = Math.min(
 Math.max(parseInt(new URL(req.url).searchParams.get("days") || "14", 10) || 14, 1),
 90
 );
 const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

 const { data, error } = await supabaseAdmin
 .from("funnel_events")
 .select("event, session_id, metadata, created_at")
 .gte("created_at", since)
 .in("event", [
   "ada_report_view",
   "ada_report_engagement",
   "ada_report_cta_click",
   "ada_walkthrough_request",
 ]);

 if (error) {
 log.error({ err: error }, "funnel_events query failed");
 return NextResponse.json({ error: "Query failed" }, { status: 500 });
 }

 // Sessions that showed real engagement (dwell/scroll/click) - a view in
 // one of these sessions is a confirmed human view.
 const engagedSessions = new Set<string>();
 const engagedSlugs = new Map<string, number>();
 const clicksBySlug = new Map<string, number>();
 let walkthroughRequests = 0;
 const requestsBySlug = new Map<string, number>();
 for (const row of data ?? []) {
 if (row.event === "ada_report_engagement" ||
     row.event === "ada_report_cta_click") {
 engagedSessions.add(row.session_id);
 }
 const slug =
 (row.metadata as Record<string, unknown> | null)?.slug;
 const key = typeof slug === "string" ? slug : "unknown";
 if (row.event === "ada_walkthrough_request") {
 walkthroughRequests += 1;
 requestsBySlug.set(key, (requestsBySlug.get(key) ?? 0) + 1);
 continue;
 }
 if (row.event === "ada_report_cta_click") {
 clicksBySlug.set(key, (clicksBySlug.get(key) ?? 0) + 1);
 }
 if (row.event === "ada_report_engagement") {
 engagedSlugs.set(key, (engagedSlugs.get(key) ?? 0) + 1);
 }
 }

 let rawViews = 0;
 let botViews = 0;
 let engagedViews = 0;
 let browserViews = 0;
 let unknownViews = 0; // pre-UA-stamping rows have no ua in metadata
 const viewsBySlug = new Map<string, number>();
 const humanViewsBySlug = new Map<string, number>();
 for (const row of data ?? []) {
 if (row.event !== "ada_report_view") continue;
 rawViews += 1;
 const meta = row.metadata as Record<string, unknown> | null;
 const slug = typeof meta?.slug === "string" ? meta.slug : "unknown";
 const ua = typeof meta?.ua === "string" ? meta.ua : "";
 const isBot = BOT_UA.test(ua);
 const isEngaged = engagedSessions.has(row.session_id);
 if (isEngaged) engagedViews += 1;
 else if (!ua) unknownViews += 1;
 else if (isBot) botViews += 1;
 else if (BROWSER_UA.test(ua)) browserViews += 1;
 else botViews += 1; // non-browser UA -> treat as bot
 viewsBySlug.set(slug, (viewsBySlug.get(slug) ?? 0) + 1);
 if (isEngaged) {
 humanViewsBySlug.set(slug, (humanViewsBySlug.get(slug) ?? 0) + 1);
 }
 }

 const top = (m: Map<string, number>, n = 25) =>
 [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);

 return NextResponse.json({
 windowDays: days,
 since,
 totals: {
 ada_report_view: rawViews,
 ada_report_view_engaged: engagedViews,
 ada_report_view_bot_or_unknown: botViews,
 ada_report_view_no_ua_legacy: unknownViews,
 ada_report_view_browser_unconfirmed: browserViews,
 ada_report_engagement: [...engagedSlugs.values()].reduce((a, b) => a + b, 0),
 ada_report_cta_click: [...clicksBySlug.values()].reduce((a, b) => a + b, 0),
 ada_walkthrough_request: walkthroughRequests,
 },
 note:
 "view_engaged = same session scrolled 25% or stayed 10s or clicked a CTA. " +
 "bot_or_unknown = security scanners / non-browser UAs. browser_unconfirmed " +
 "= normal browser UA but no engagement signal yet.",
 topViewedSlugs: top(viewsBySlug),
 topHumanViewedSlugs: top(humanViewsBySlug),
 topClickedSlugs: top(clicksBySlug),
 topRequestSlugs: top(requestsBySlug),
 uniqueSlugsViewed: viewsBySlug.size,
 uniqueSlugsClicked: clicksBySlug.size,
 });
});
