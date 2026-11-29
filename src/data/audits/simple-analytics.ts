import {
  API_DIM_LABELS,
  DIMS,
  DIM_TO_API,
  UI_DIM_LABELS,
  WEIGHTS,
  determineEvidenceLevel,
  findWeakestDimension,
  score,
  shortReason,
  starsGlyph,
  verdict,
  type ApiDimKey,
  type DimKey,
  type EvidenceLevel,
  type FunnelEstimate,
  type Product,
  type ScoreResult,
  type WeakestDimensionInfo,
} from "@/lib/scoring";

export interface AuditSource {
  label: string;
  url: string;
  note: string;
}

export interface AuditDimensionDetail {
  dimKey: DimKey;
  apiKey: ApiDimKey;
  uiLabel: string;
  apiLabel: string;
  weight: number;
  stars: number | null;
  starsDisplay: string;
  evidenceLevel: EvidenceLevel;
  insufficient: boolean;
  summary: string;
  reasons: string[];
  basisSummary: string;
  sourceUrls: string[];
}

export interface BrandAuditReport {
  slug: string;
  auditNumber: number;
  publishedAt: string;
  brandName: string;
  brandUrl: string;
  tagline: string;
  product: Product;
  funnel: FunnelEstimate;
  nowScore: ScoreResult;
  preScore: ScoreResult;
  nowVerdict: string;
  preVerdict: string;
  weakestNow: WeakestDimensionInfo;
  weakestPre: WeakestDimensionInfo;
  dimensionsNow: AuditDimensionDetail[];
  dimensionsPre: AuditDimensionDetail[];
  sources: AuditSource[];
  dataGaps: string[];
}

export const SIMPLE_ANALYTICS_PRODUCT: Product = {
  name: "Simple Analytics",
  concept:
    "Privacy-first, cookieless, EU-hosted web analytics tool built as a Google Analytics alternative.",
  site: "https://simpleanalytics.com",
  price: {
    tiers: [15, 20, 30],
    src: "https://simpleanalytics.com/pricing",
  },
  free_or_ai_substitute: {
    answer: "部分能",
    why: "Google Analytics 4 and Cloudflare Web Analytics are free, but GA4 relies on cookies/personal data, triggers EU consent banners (missing rejected traffic), and adds dashboard complexity.",
    src: "https://www.simpleanalytics.com/about",
  },
  paid_comps: [
    {
      name: "Plausible Analytics",
      price_low_usd: 9,
      tier: "同级",
      verified_annual_usd: 1000000,
      tranco: {
        rank: 4167,
        date: "2026-11-28",
        src: "https://tranco-list.eu/api/ranks/domain/plausible.io",
      },
      src: "https://plausible.io/blog/open-source-saas",
    },
    {
      name: "Fathom Analytics",
      price_low_usd: 15,
      tier: "同级",
      src: "https://usefathom.com/pricing",
    },
  ],
  distribution: {
    channels: [
      {
        what: "Hacker News launches & developer community presence (started via 2018 Show HN)",
        src: "https://news.ycombinator.com/item?id=50338732",
      },
      {
        what: "Public customer dashboards & free-plan watermark referral loop",
        src: "https://news.ycombinator.com/item?id=47343123",
      },
      {
        what: "Comparison/GDPR SEO guides and Open Startup transparency",
        src: "https://dashboard.simpleanalytics.com/open",
      },
    ],
    assets: [
      {
        what: "X (Twitter) followers",
        size: 2528,
        at_launch: "否",
        phase: "上线后",
        src: "https://trustmrr.com/startup/simple-analytics",
      },
    ],
  },
  tech: {
    parts: [
      "落地页",
      "用户账户/订阅",
      "支付接入",
      "MCP/开发者接口",
      "调用大模型",
      "合规/法律风险",
    ],
    why: "TypeScript/Node.js, PostgreSQL, bare-metal EU servers migrating Elasticsearch to ClickHouse, <5 KB tracking script, Stripe billing, Stats/Export API, MCP server, AI assistant, and GDPR compliance.",
    src: "https://news.ycombinator.com/item?id=50338732",
    built: "是",
  },
  pain_evidence: [
    {
      kind: "抱怨",
      people: 1,
      fact: "GA and large analytics dashboards have too many numbers and charts, with most data unactionable.",
      src: "https://news.ycombinator.com/item?id=45938470",
    },
    {
      kind: "抱怨",
      people: 1,
      fact: "Teams put themselves through hell with GA4.",
      src: "https://news.ycombinator.com/item?id=42217410",
    },
    {
      kind: "抱怨",
      people: 1,
      fact: "Google Analytics requires a cookie banner and consent for compliance.",
      src: "https://news.ycombinator.com/item?id=49059688",
    },
    {
      kind: "愿付钱",
      people: 1,
      fact: "User pays for hosted privacy analytics (Plausible) rather than self-hosting.",
      src: "https://news.ycombinator.com/item?id=47784469",
    },
    {
      kind: "愿付钱",
      people: 1,
      fact: "Founder pays for Plausible because of open-startup transparency.",
      src: "https://news.ycombinator.com/item?id=35123062",
    },
    {
      kind: "愿付钱",
      people: 1,
      fact: "Developer pays for Plausible alongside server and Cloudflare stack.",
      src: "https://news.ycombinator.com/item?id=25586610",
    },
    {
      kind: "拒绝",
      people: 1,
      fact: "Org refuses to switch from GA4 because GA is free.",
      src: "https://news.ycombinator.com/item?id=42217410",
    },
    {
      kind: "拒绝",
      people: 1,
      fact: "Developer refuses to pay more for analytics than domain+hosting; notes crowded mid-priced market.",
      src: "https://news.ycombinator.com/item?id=25788267",
    },
  ],
  payments: {
    stranger_count: 1276,
    amounts_usd: [15, 20, 30],
    src: "https://dashboard.simpleanalytics.com/open",
    note: "1,276 paying customers ($580.1k ARR / ~$48.3k MRR on Open Startup dashboard; 1,244 active subscriptions / $36,756 Stripe MRR on TrustMRR).",
  },
};

export const SIMPLE_ANALYTICS_FUNNEL: FunnelEstimate = {
  paid: 1276,
  revenue: 580100,
  small_sample: false,
};

const DIMENSION_BASIS: Record<
  DimKey,
  { basisSummary: string; sourceUrls: string[] }
> = {
  推广难度: {
    basisSummary:
      "3 sourced organic channels (2018 Show HN roots, shareable public dashboards / free-plan watermark, GDPR/GA4 comparison SEO) plus 2,528 X followers (+0.5 tier).",
    sourceUrls: [
      "https://news.ycombinator.com/item?id=50338732",
      "https://news.ycombinator.com/item?id=47343123",
      "https://trustmrr.com/startup/simple-analytics",
    ],
  },
  技术难度: {
    basisSummary:
      "Requires accounts/metered billing, Stripe payments, API & MCP server, AI assistant, and EU GDPR/bare-metal compliance (−2.0★ from 5), offset by +0.5★ for being live in production.",
    sourceUrls: [
      "https://news.ycombinator.com/item?id=50338732",
      "https://www.simpleanalytics.com/about",
    ],
  },
  需求市场: {
    basisSummary:
      "Backed by 3 sourced GA4/cookie-banner pain quotes, 3 explicit paid-analytics buyer quotes vs. 2 free-GA4/price refusals, peer Plausible's $1M ARR milestone, and Plausible's #4,167 Tranco rank; keyword volume left unfabricated.",
    sourceUrls: [
      "https://news.ycombinator.com/item?id=45938470",
      "https://news.ycombinator.com/item?id=47784469",
      "https://plausible.io/blog/open-source-saas",
      "https://tranco-list.eu/api/ranks/domain/plausible.io",
    ],
  },
  性价比: {
    basisSummary:
      "Free substitutes (GA4, Cloudflare Web Analytics) cover basic traffic tracking partly, and Simple Analytics' $15/mo paid entry sits near the $12/mo peer median, lifted +0.5★ by 1,276 paying customers.",
    sourceUrls: [
      "https://www.simpleanalytics.com/about",
      "https://simpleanalytics.com/pricing",
      "https://dashboard.simpleanalytics.com/open",
    ],
  },
  价格: {
    basisSummary:
      "Entry paid tier ($15/mo) sits cleanly inside the verified peer band ($9/mo Plausible – $15/mo Fathom) and is validated by 1,276 paying subscribers.",
    sourceUrls: [
      "https://simpleanalytics.com/pricing",
      "https://plausible.io/",
      "https://usefathom.com/pricing",
      "https://dashboard.simpleanalytics.com/open",
    ],
  },
  收益: {
    basisSummary:
      "First-party Open Startup dashboard reports $580.1k ARR (~$48.3k MRR across 1,276 customers), and TrustMRR verifies $36,756 Stripe MRR (~$441k annualized across 1,244 subscriptions) — both land in the $100k+ tier (5.0★).",
    sourceUrls: [
      "https://dashboard.simpleanalytics.com/open",
      "https://trustmrr.com/startup/simple-analytics",
    ],
  },
};

function buildDimensions(
  sc: ScoreResult,
  product: Product,
): {
  details: AuditDimensionDetail[];
  evMap: Record<DimKey, EvidenceLevel>;
} {
  const evMap = {} as Record<DimKey, EvidenceLevel>;
  const details: AuditDimensionDetail[] = DIMS.map((dimKey) => {
    const d = sc.dims[dimKey];
    const apiKey = DIM_TO_API[dimKey];
    const ev = determineEvidenceLevel(dimKey, product, d, sc.mode);
    evMap[dimKey] = ev;
    const basis = DIMENSION_BASIS[dimKey];
    return {
      dimKey,
      apiKey,
      uiLabel: UI_DIM_LABELS[apiKey],
      apiLabel: API_DIM_LABELS[apiKey],
      weight: WEIGHTS[dimKey],
      stars: d.star,
      starsDisplay: d.star === null ? "Insufficient" : starsGlyph(d.star),
      evidenceLevel: ev,
      insufficient: d.insuff || d.star === null,
      summary: shortReason(d),
      reasons: d.why.filter((x) => !x.startsWith("BRIEF:")),
      basisSummary: basis.basisSummary,
      sourceUrls: basis.sourceUrls,
    };
  });
  return { details, evMap };
}

export function getSimpleAnalyticsAudit(): BrandAuditReport {
  const nowScore = score(SIMPLE_ANALYTICS_PRODUCT, "now", SIMPLE_ANALYTICS_FUNNEL);
  const preScore = score(SIMPLE_ANALYTICS_PRODUCT, "pre", null);

  const nowBuilt = buildDimensions(nowScore, SIMPLE_ANALYTICS_PRODUCT);
  const preBuilt = buildDimensions(preScore, SIMPLE_ANALYTICS_PRODUCT);

  return {
    slug: "simple-analytics",
    auditNumber: 1,
    publishedAt: "2026-11-29",
    brandName: "Simple Analytics",
    brandUrl: "https://simpleanalytics.com",
    tagline:
      "Privacy-first, cookieless, EU-hosted web analytics tool (Google Analytics alternative).",
    product: SIMPLE_ANALYTICS_PRODUCT,
    funnel: SIMPLE_ANALYTICS_FUNNEL,
    nowScore,
    preScore,
    nowVerdict: verdict(nowScore, nowBuilt.evMap),
    preVerdict: verdict(preScore, preBuilt.evMap),
    weakestNow: findWeakestDimension(nowScore.dims, nowBuilt.evMap),
    weakestPre: findWeakestDimension(preScore.dims, preBuilt.evMap),
    dimensionsNow: nowBuilt.details,
    dimensionsPre: preBuilt.details,
    sources: [
      {
        label: "Simple Analytics Open Startup Dashboard",
        url: "https://dashboard.simpleanalytics.com/open",
        note: "Live MRR (~$48.3k), ARR ($580.1k), 1,276 paying customers, NPS 50 (30d) / 57 (all-time) — observed Nov 29, 2026.",
      },
      {
        label: "TrustMRR — Simple Analytics (Stripe-verified)",
        url: "https://trustmrr.com/startup/simple-analytics",
        note: "$36,756 Stripe MRR, 1,244 active subscriptions, $1,966,104 all-time revenue, 2,528 X followers — updated Nov 28, 2026.",
      },
      {
        label: "Simple Analytics Pricing",
        url: "https://simpleanalytics.com/pricing",
        note: "Free plan ($0, 5 sites, 30d retention) and Simple paid tier starting at $15/mo (up to 20k datapoints) / $20/mo (100k).",
      },
      {
        label: "Simple Analytics About",
        url: "https://www.simpleanalytics.com/about",
        note: "Founded 2018 in Amsterdam, self-funded, 0 cookies, 41k+ users, API & MCP server.",
      },
      {
        label: "Adriaan van Rossum on Hacker News (2026-11-02)",
        url: "https://news.ycombinator.com/item?id=50338732",
        note: "Confirms 2018 Show HN origin, profitable self-funded team of 4, bare-metal EU servers, TypeScript/ClickHouse stack.",
      },
      {
        label: "Plausible Analytics $1M ARR Milestone & Pricing",
        url: "https://plausible.io/blog/open-source-saas",
        note: "Peer verified $1M ARR (June 2022) and $9/mo Starter plan at plausible.io.",
      },
      {
        label: "Fathom Analytics Pricing",
        url: "https://usefathom.com/pricing",
        note: "Peer entry plan at $15/mo (up to 100,000 monthly pageviews).",
      },
      {
        label: "Tranco Global Traffic Ranks (2026-11-28)",
        url: "https://tranco-list.eu/api/ranks/domain/plausible.io",
        note: "plausible.io ranked #4,167 globally; simpleanalytics.com ranked #73,333 globally.",
      },
      {
        label: "Hacker News User Pain & Willingness-to-Pay Threads",
        url: "https://news.ycombinator.com/item?id=45938470",
        note: "GA bloat complaints (#45938470, #42217410, #49059688), paid analytics buyers (#47784469, #35123062, #25586610), and free-GA/price refusals (#42217410, #25788267).",
      },
    ],
    dataGaps: [
      "Monthly keyword search volumes and paid search CPCs were not verified via a free primary source and are intentionally omitted (never estimated).",
      "Simple Analytics' Open Startup dashboard ($580.1k ARR / 1,276 customers) sits higher than TrustMRR's Stripe-only feed ($36,756 MRR / 1,244 subscriptions), reflecting non-Stripe/invoiced/annualized billing differences; both place Revenue in the $100k+ tier (5.0★).",
    ],
  };
}
