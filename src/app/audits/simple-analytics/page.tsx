import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { StarRating } from "@/components/star-rating";
import { getSimpleAnalyticsAudit } from "@/data/audits/simple-analytics";
import { API_TO_DIM, CHEAPEST_EXPERIMENTS, LEVELS } from "@/lib/scoring";

export const metadata: Metadata = {
  title: "Simple Analytics Audit — Real Brand Rule-Engine Score",
  description:
    "First real brand audit on Prospect Stars: Simple Analytics scored strictly with the fixed six-dimension rule engine using public Open Startup, TrustMRR, pricing, Tranco, and Hacker News evidence.",
};

function EvidenceBadge({ level }: { level: string }) {
  const cls =
    level === "有来源链接"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
      : level === "用户自填"
        ? "bg-blue-50 text-blue-700 ring-blue-700/10"
        : level === "推算"
          ? "bg-amber-50 text-amber-800 ring-amber-600/20"
          : "bg-rose-50 text-rose-700 ring-rose-600/20";

  return (
    <span
      className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset ${cls}`}
    >
      Evidence: {level}
    </span>
  );
}

export default function SimpleAnalyticsAuditPage() {
  const audit = getSimpleAnalyticsAudit();
  const preDist = audit.preScore.dims["收益"].dist;

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <Link href="/" className="underline underline-offset-2 hover:text-foreground">
          Scorer home
        </Link>
        <span>/</span>
        <Link href="/audits" className="underline underline-offset-2 hover:text-foreground">
          Brand audits
        </Link>
        <span>/</span>
        <span className="text-foreground">{audit.brandName}</span>
      </nav>

      {/* Header + Overall Engine Score */}
      <header className="mb-10 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">Real Brand Audit #{audit.auditNumber}</Badge>
          <span className="text-xs text-muted-foreground">
            Published {audit.publishedAt} · Fixed rule engine (no LLM scoring)
          </span>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h1 className="font-display text-3xl tracking-tight text-ink sm:text-5xl">
              {audit.brandName}
            </h1>
            <p className="max-w-2xl text-base text-foreground/85 sm:text-lg">
              {audit.tagline}{" "}
              <a
                href={audit.brandUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm underline underline-offset-2 hover:text-star"
              >
                simpleanalytics.com ↗
              </a>
            </p>
          </div>
          <div className="shrink-0 rounded-xl border border-border/80 bg-white/70 px-4 py-3">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
              Engine overall score
            </p>
            <StarRating value={audit.nowScore.total} size="lg" />
          </div>
        </div>

        <div className="rounded-xl border border-star/40 bg-star/[0.05] p-4 text-sm text-foreground/90">
          <strong className="text-ink">Engine verdict:</strong> {audit.nowVerdict}
        </div>
      </header>

      {/* Why this brand & data snapshot */}
      <section className="mb-10 space-y-4 rounded-2xl border border-border/80 bg-white/65 p-6">
        <h2 className="font-display text-2xl text-ink">
          Why Simple Analytics &amp; What Public Data Was Used
        </h2>
        <p className="text-sm leading-relaxed text-foreground/85">
          We picked Simple Analytics for Audit #1 because it publishes primary-source operating
          metrics on its{" "}
          <a
            href="https://dashboard.simpleanalytics.com/open"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-star"
          >
            Open Startup dashboard
          </a>{" "}
          and has independent Stripe-verified billing data on{" "}
          <a
            href="https://trustmrr.com/startup/simple-analytics"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-star"
          >
            TrustMRR
          </a>
          , transparent self-serve pricing, a same-tier peer with verified $1M ARR (Plausible
          Analytics), public Tranco traffic rankings, and documented Hacker News customer feedback.
          That lets all six dimensions run on real, auditable evidence without guessing numbers.
        </p>

        <div className="grid gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-border/70 bg-background/70 p-3">
            <p className="text-xs text-muted-foreground">Open Startup ARR</p>
            <p className="mt-1 font-mono text-lg font-semibold text-ink">$580.1k</p>
            <p className="text-[11px] text-muted-foreground">~$48.3k MRR · 1,276 customers</p>
          </div>
          <div className="rounded-lg border border-border/70 bg-background/70 p-3">
            <p className="text-xs text-muted-foreground">TrustMRR (Stripe)</p>
            <p className="mt-1 font-mono text-lg font-semibold text-ink">$36,756/mo</p>
            <p className="text-[11px] text-muted-foreground">1,244 active subs · #63 rank</p>
          </div>
          <div className="rounded-lg border border-border/70 bg-background/70 p-3">
            <p className="text-xs text-muted-foreground">Entry Paid Tier</p>
            <p className="mt-1 font-mono text-lg font-semibold text-ink">$15/mo</p>
            <p className="text-[11px] text-muted-foreground">Free hobby plan also exists</p>
          </div>
          <div className="rounded-lg border border-border/70 bg-background/70 p-3">
            <p className="text-xs text-muted-foreground">Tranco Global Rank</p>
            <p className="mt-1 font-mono text-lg font-semibold text-ink">#73,333</p>
            <p className="text-[11px] text-muted-foreground">Peer Plausible: #4,167</p>
          </div>
        </div>

        <div className="rounded-lg border border-amber-500/30 bg-amber-500/[0.06] p-3.5 text-xs leading-relaxed text-amber-950">
          <strong>Disclosed data gaps (nothing invented):</strong>
          <ul className="mt-1 list-disc space-y-1 pl-4">
            {audit.dataGaps.map((gap) => (
              <li key={gap}>{gap}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Six-dimension scoring breakdown */}
      <section className="mb-10 space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-display text-2xl text-ink">
            Six-Dimension Rule Engine Breakdown
          </h2>
          <span className="text-xs text-muted-foreground">
            Computed directly by <code className="rounded bg-muted px-1">src/lib/scoring/stars.ts</code>
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {audit.dimensionsNow.map((dim) => (
            <div
              key={dim.apiKey}
              className="space-y-3 rounded-xl border border-border/80 bg-white/65 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-medium text-foreground">
                      {dim.uiLabel}{" "}
                      <span className="text-xs font-normal text-muted-foreground">
                        ({dim.dimKey})
                      </span>
                    </h3>
                    <EvidenceBadge level={dim.evidenceLevel} />
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Weight {(dim.weight * 100).toFixed(0)}%
                    {dim.insufficient ? " · insufficient (counted as 2★)" : ""}
                  </p>
                </div>
                <StarRating value={dim.stars} size="sm" />
              </div>

              <p className="text-sm leading-relaxed text-foreground/90">{dim.basisSummary}</p>

              <div className="rounded-lg bg-muted/40 p-3">
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Engine rule output
                </p>
                <ul className="list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                  {dim.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Weakest dimension */}
      <section className="mb-10 rounded-2xl border border-star/40 bg-star/[0.04] p-6 space-y-3">
        <h2 className="font-display text-xl text-ink">
          Weakest Dimension: {audit.weakestNow.name_en} ({audit.weakestNow.stars_display})
        </h2>
        <p className="text-sm leading-relaxed text-foreground/90">
          Even for a profitable $580k ARR product, <strong>Value for money</strong> scores{" "}
          <strong>{audit.weakestNow.stars}★</strong> because free substitutes (Google Analytics 4
          and Cloudflare Web Analytics) cover basic pageview tracking at $0. In our Hacker News
          evidence, teams explicitly cite free GA4 as a reason they refuse to pay for analytics
          tools. Simple Analytics clears that hurdle only when buyers value zero-cookie GDPR
          compliance and avoiding consent-banner traffic loss.
        </p>
        <p className="text-xs text-muted-foreground">
          Rule-engine cheapest experiment for this dimension:{" "}
          {CHEAPEST_EXPERIMENTS[API_TO_DIM[audit.weakestNow.key]].en}
        </p>
      </section>

      {/* Pre-launch counterfactual */}
      <section className="mb-10 space-y-4 rounded-2xl border border-border/80 bg-white/60 p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl text-ink">
              Pre-Launch Replay: What Would It Score on Day 0?
            </h2>
            <p className="text-sm text-muted-foreground">
              Same product, same competitors, before 1,276 paying customers or X followers existed
              (<code className="rounded bg-muted px-1">mode = &quot;pre&quot;</code>).
            </p>
          </div>
          <StarRating value={audit.preScore.total} size="md" />
        </div>

        <p className="text-sm text-foreground/90">
          <strong>Pre-launch verdict:</strong> {audit.preVerdict}
        </p>

        <div className="grid gap-2 sm:grid-cols-3">
          {audit.dimensionsPre.map((d) => (
            <div
              key={d.apiKey}
              className="flex items-center justify-between rounded-lg border border-border/60 bg-background/70 px-3 py-2 text-xs"
            >
              <span className="font-medium text-foreground">{d.uiLabel}</span>
              <span className="font-mono font-semibold text-star">{d.stars}★</span>
            </div>
          ))}
        </div>

        {preDist ? (
          <div className="rounded-lg border border-border/60 bg-muted/30 p-3 text-xs text-muted-foreground">
            <strong>Pre-launch revenue prior (shrunk toward TrustMRR base rate):</strong>{" "}
            {LEVELS.map((lv, i) => `${lv}: ${(preDist[i]! * 100).toFixed(1)}%`).join(" · ")}. Notice
            how a product that later reached $580.1k ARR still starts at <strong>3.0★</strong>{" "}
            pre-launch until stranger payments and distribution shift the odds.
          </div>
        ) : null}
      </section>

      <Separator className="my-8" />

      {/* Primary Sources */}
      <section className="mb-10 space-y-3">
        <h2 className="font-display text-2xl text-ink">Verified Public Sources</h2>
        <p className="text-sm text-muted-foreground">
          All numbers and quotes above were checked against these live public URLs on{" "}
          {audit.publishedAt}:
        </p>
        <ul className="space-y-2 text-sm">
          {audit.sources.map((src) => (
            <li
              key={src.url}
              className="rounded-lg border border-border/70 bg-white/55 px-4 py-2.5"
            >
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline underline-offset-2 hover:text-star"
              >
                {src.label} ↗
              </a>
              <p className="mt-0.5 text-xs text-muted-foreground">{src.note}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA back to Scorer Homepage */}
      <section className="rounded-2xl border border-star/50 bg-star/[0.07] p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl text-ink">
              Test your own idea with the same rule engine
            </h2>
            <p className="max-w-xl text-sm text-foreground/85">
              Enter your pricing, competitors, channels, and user pain links on the homepage scorer.
              Free, deterministic, no login, and nothing saved unless you opt in.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:items-end">
            <Link
              href="/"
              data-testid="audit-back-to-scorer"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Score your idea now →
            </Link>
            <Link
              href="/methodology"
              className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground"
            >
              Read scoring methodology &amp; limits
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
