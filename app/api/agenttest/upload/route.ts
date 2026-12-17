import { NextRequest, NextResponse } from "next/server";
import { createHash } from "crypto";
import { supabaseAdmin } from "@/lib/supabase/admin";

// AgentTest Cloud — result ingestion.
//
// Customers run `agenttest` in their own CI and POST the exported JSON report
// here. Auth is a per-team bearer token (stored sha256-hashed in
// agenttest_tokens). We never run customer code.
//
// Response includes a `diff` vs the latest run on the base branch so the
// calling GitHub Action can post a PR comment without a second round-trip.

interface UploadBody {
  repo?: string;          // "owner/name" — required
  branch?: string;
  base_branch?: string;   // PR base branch for diffing (e.g. "main")
  pr_number?: number;
  commit_sha?: string;
  report?: {              // the JSON produced by `agenttest run --format json`
    summary?: Record<string, unknown>;
    results?: Array<Record<string, unknown>>;
    duration?: number;
    timestamp?: string;
  };
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function scenarioKey(r: Record<string, unknown>): string {
  return `${r.agent_name ?? ""}::${r.scenario_name ?? ""}`;
}

export async function POST(request: NextRequest) {
  try {
    const auth = request.headers.get("authorization") ?? "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
    if (!token) {
      return NextResponse.json({ error: "Missing bearer token" }, { status: 401 });
    }

    const { data: tokenRow } = await supabaseAdmin
      .from("agenttest_tokens")
      .select("team_name")
      .eq("token_hash", hashToken(token))
      .maybeSingle();

    if (!tokenRow) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const body = (await request.json()) as UploadBody;
    if (!body.repo || !body.report?.summary) {
      return NextResponse.json(
        { error: "Body must include repo and report.summary" },
        { status: 400 },
      );
    }

    const summary = body.report.summary;
    const results = body.report.results ?? [];
    const num = (v: unknown) => (typeof v === "number" ? v : Number(v) || 0);

    const runPayload = {
      team_name: tokenRow.team_name,
      repo: body.repo,
      branch: body.branch ?? null,
      base_branch: body.base_branch ?? null,
      pr_number: body.pr_number ?? null,
      commit_sha: body.commit_sha ?? null,
      total_tests: num(summary.total_tests),
      passed_tests: num(summary.passed_tests),
      failed_tests: num(summary.failed_tests),
      pass_rate: num(summary.pass_rate),
      duration_seconds: num(body.report.duration),
      summary,
      results,
    };

    const { data: run, error: insertError } = await supabaseAdmin
      .from("agenttest_runs")
      .insert(runPayload)
      .select("id")
      .single();

    if (insertError || !run) {
      console.error("agenttest upload insert failed:", insertError);
      return NextResponse.json({ error: "Failed to store run" }, { status: 500 });
    }

    // Baseline: latest run on the same repo + base branch (default branch runs).
    let diff = null;
    const baselineBranch = body.base_branch ?? "main";
    const { data: baseline } = await supabaseAdmin
      .from("agenttest_runs")
      .select("pass_rate, results, created_at")
      .eq("repo", body.repo)
      .eq("branch", baselineBranch)
      .neq("id", run.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (baseline) {
      const baselineRate = Number(baseline.pass_rate);
      const baseResults = (baseline.results ?? []) as Array<Record<string, unknown>>;
      const basePassed = new Set(
        baseResults.filter((r) => r.success).map(scenarioKey),
      );
      const newFailures = results
        .filter((r) => !r.success && basePassed.has(scenarioKey(r)))
        .map((r) => String(r.scenario_name ?? "unknown"));

      diff = {
        baseline_pass_rate: baselineRate,
        baseline_run_at: baseline.created_at,
        pass_rate_delta: num(summary.pass_rate) - baselineRate,
        new_failures: [...new Set(newFailures)],
      };
    }

    return NextResponse.json({ ok: true, run_id: run.id, diff });
  } catch (e) {
    console.error("agenttest upload error:", e);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
