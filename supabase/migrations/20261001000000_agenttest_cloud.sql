-- AgentTest Cloud: API tokens + uploaded test-run results.
--
-- MVP model: customers' agents run in THEIR CI (GitHub Actions etc.) and
-- upload the JSON report AgentTest already produces. We store runs, compute
-- pass-rate diffs vs the base branch, and power PR comments. We never run
-- customer code and never hold their secrets — tokens are per-team bearer
-- tokens, stored hashed.

create table if not exists public.agenttest_tokens (
  token_hash text primary key,          -- sha256 hex of the bearer token
  team_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.agenttest_runs (
  id uuid primary key default gen_random_uuid(),
  team_name text not null,
  repo text not null,                   -- "owner/name"
  branch text,
  base_branch text,                     -- PR base (e.g. "main") for diffing
  pr_number integer,
  commit_sha text,
  total_tests integer not null default 0,
  passed_tests integer not null default 0,
  failed_tests integer not null default 0,
  pass_rate numeric not null default 0,
  duration_seconds numeric,
  summary jsonb,
  results jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- "latest run on this repo+branch" and "baseline on base branch"
create index if not exists agenttest_runs_repo_branch_idx
  on public.agenttest_runs (repo, branch, created_at desc);
create index if not exists agenttest_runs_repo_base_idx
  on public.agenttest_runs (repo, base_branch, created_at desc);
create index if not exists agenttest_runs_team_idx
  on public.agenttest_runs (team_name, created_at desc);

-- Service-role only: API routes use supabaseAdmin; no public/anon access.
alter table public.agenttest_tokens enable row level security;
alter table public.agenttest_runs enable row level security;
