import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { createLogger } from "@/lib/logger";
import { sendAdaScanAckEmail, sendAdaScanNotificationEmail } from "@/lib/email";

const log = createLogger("ada-scan");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Bare domain or domain with path - rejects whitespace, schemes other than
// http(s), and strings that merely contain a dot.
const URL_RE = /^(https?:\/\/)?(www\.)?[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+(\/\S*)?$/i;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const url = String(body.url ?? "").trim().slice(0, 300);
    const email = String(body.email ?? "").trim().slice(0, 200);
    const honeypot = String(body.company_website ?? "").trim();

    // Honeypot: real users never see this field - bots fill it. Pretend
    // success so the bot moves on, but store nothing.
    if (honeypot) {
      return NextResponse.json({ success: true });
    }

    if (!url || !email) {
      return NextResponse.json({ error: "Store URL and email are required" }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Enter a valid work email" }, { status: 400 });
    }
    if (!URL_RE.test(url)) {
      return NextResponse.json({ error: "Enter a valid store URL (e.g. yourstore.com)" }, { status: 400 });
    }

    const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;

    // Abuse guard: every accepted submission sends email to the submitted
    // address, so an unthrottled endpoint is an email-bombing vector against
    // arbitrary victims (and burns our sender reputation). Cap at 3 requests
    // per address per 24h and silently dedupe repeat submissions for the
    // same store. Fail open on query errors - never block a real signup.
    try {
      const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const { data: recent, error: guardErr } = await supabaseAdmin
        .from("ada_scan_requests")
        .select("store_url")
        .eq("email", email)
        .gte("created_at", since)
        .limit(20);
      if (!guardErr && recent) {
        const isDuplicate = recent.some((r) => r.store_url === normalizedUrl);
        if (isDuplicate || recent.length >= 3) {
          log.warn(`ada-scan throttled: ${email}`);
          return NextResponse.json({ success: true });
        }
      }
    } catch (e) {
      log.error(`rate-limit check failed: ${String(e)}`);
    }

    const { error } = await supabaseAdmin.from("ada_scan_requests").insert({
      store_url: normalizedUrl,
      email,
      source: String(body.source ?? "ada_landing").slice(0, 50),
    });
    if (error) {
      log.error(`insert failed: ${error.message}`);
      return NextResponse.json({ error: "Could not save request" }, { status: 500 });
    }

    // Acknowledge the merchant and notify us so the scan actually gets run.
    // Email failure must never fail the request - the row is already saved.
    try {
      await Promise.all([
        sendAdaScanAckEmail(email, normalizedUrl),
        sendAdaScanNotificationEmail(normalizedUrl, email),
      ]);
    } catch (e) {
      log.error(`scan emails failed: ${String(e)}`);
    }
    return NextResponse.json({ success: true });
  } catch (e) {
    log.error(`unexpected: ${String(e)}`);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
