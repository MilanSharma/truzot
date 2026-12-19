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

    const { error } = await supabaseAdmin.from("ada_scan_requests").insert({
      store_url: url.startsWith("http") ? url : `https://${url}`,
      email,
      source: String(body.source ?? "ada_landing").slice(0, 50),
    });
    if (error) {
      log.error(`insert failed: ${error.message}`);
      return NextResponse.json({ error: "Could not save request" }, { status: 500 });
    }

    // Acknowledge the merchant and notify us so the scan actually gets run.
    // Email failure must never fail the request - the row is already saved.
    const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;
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
