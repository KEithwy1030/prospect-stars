import type { Metadata } from "next";
import Link from "next/link";
import { StarRating } from "@/components/star-rating";
import { getSimpleAnalyticsAudit } from "@/data/audits/simple-analytics";

export const metadata: Metadata = {
  title: "Real Brand Audits",
  description:
    "Real SaaS and indie products scored strictly with Prospect Stars' fixed evidence rules — never LLM vibes.",
};

export default function AuditsIndexPage() {
  const sa = getSimpleAnalyticsAudit();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="mb-10 space-y-3">
        <p className="text-sm uppercase tracking-[0.2em] text-star">
          Fixed-rule evidence audits
        </p>
        <h1 className="font-display text-3xl tracking-tight text-ink sm:text-5xl">
          Real Brand Audits
        </h1>
        <p className="max-w-2xl text-base text-foreground/85 sm:text-lg">
          Every brand below is scored exclusively through Prospect Stars&apos; deterministic rule
          engine using verified public data. No LLM rating, no fabricated numbers — missing
          metrics stay explicitly marked as missing.
        </p>
      </header>

      <section className="space-y-4">
        <Link
          href={`/audits/${sa.slug}`}
          className="block rounded-2xl border border-border/80 bg-white/65 p-6 shadow-xs transition-colors hover:border-star/60 hover:bg-white/90"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Audit #{sa.auditNumber} · {sa.publishedAt}
              </p>
              <h2 className="font-display text-2xl text-ink sm:text-3xl">
                {sa.brandName}
              </h2>
              <p className="max-w-xl text-sm text-foreground/85">{sa.tagline}</p>
              <p className="text-xs text-muted-foreground">
                Verified ARR: $580.1k (1,276 customers) · Pre-launch replay:{" "}
                {sa.preScore.total}★
              </p>
            </div>
            <div className="shrink-0">
              <StarRating value={sa.nowScore.total} size="md" />
              <p className="mt-1 text-xs text-muted-foreground">
                Read full 6-dimension audit →
              </p>
            </div>
          </div>
        </Link>
      </section>

      <section className="mt-12 rounded-2xl border border-star/40 bg-star/[0.05] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl text-ink">
              Want to score your own SaaS or website idea?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Run the exact same 6-dimension rule engine on your pre-launch evidence — free, no
              login required.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Open the scorer →
          </Link>
        </div>
      </section>
    </div>
  );
}
