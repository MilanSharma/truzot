import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { createLogger } from "@/lib/logger";

const log = createLogger("ada-scan");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const url = String(body.url ?? "").trim().slice(0, 300);
    const email = String(body.email ?? "").trim().slice(0, 200);

    if (!url || !email) {
      return NextResponse.json({ error: "Store URL and email are required" }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Enter a valid work email" }, { status: 400 });
    }
    const normalized = url.includes(".") ? url : "";
    if (!normalized) {
      return NextResponse.json({ error: "Enter a valid store URL" }, { status: 400 });
    }

    const { error } = await supabaseAdmin.from("ada_scan_requests").insert({
      store_url: normalized.startsWith("http") ? normalized : `https://${normalized}`,
      email,
      source: String(body.source ?? "ada_landing").slice(0, 50),
    });
    if (error) {
      log.error(`insert failed: ${error.message}`);
      return NextResponse.json({ error: "Could not save request" }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch (e) {
    log.error(`unexpected: ${String(e)}`);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
