import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { createLogger } from "@/lib/logger";
import { withContext } from "@/lib/request-context";

const log = createLogger("funnel-stats");

/**
 * Read-only funnel stats for the ADA report beacon.
 *
 * The beacon (public/ada-report/*.html) writes ada_report_view and
 * ada_report_cta_click rows into funnel_events via /api/track-funnel.
 * This endpoint aggregates them so we can see email -> view -> click
 * conversion without dashboard access.
 *
 * Security: Bearer FUNNEL_STATS_TOKEN (falls back to CRON_SECRET).
 */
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
 .select("event, metadata, created_at")
 .gte("created_at", since)
 .in("event", ["ada_report_view", "ada_report_cta_click"]);

 if (error) {
 log.error({ err: error }, "funnel_events query failed");
 return NextResponse.json({ error: "Query failed" }, { status: 500 });
 }

 const byEvent: Record<string, number> = {};
 const viewsBySlug = new Map<string, number>();
 const clicksBySlug = new Map<string, number>();
 for (const row of data ?? []) {
 byEvent[row.event] = (byEvent[row.event] ?? 0) + 1;
 const slug = (row.metadata as Record<string, unknown> | null)?.slug;
 const key = typeof slug === "string" ? slug : "unknown";
 if (row.event === "ada_report_view") {
 viewsBySlug.set(key, (viewsBySlug.get(key) ?? 0) + 1);
 } else {
 clicksBySlug.set(key, (clicksBySlug.get(key) ?? 0) + 1);
 }
 }

 const top = (m: Map<string, number>, n = 25) =>
 [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);

 return NextResponse.json({
 windowDays: days,
 since,
 totals: byEvent,
 topViewedSlugs: top(viewsBySlug),
 topClickedSlugs: top(clicksBySlug),
 uniqueSlugsViewed: viewsBySlug.size,
 uniqueSlugsClicked: clicksBySlug.size,
 });
});
