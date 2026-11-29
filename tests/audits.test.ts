import { describe, expect, it } from "vitest";
import {
  getSimpleAnalyticsAudit,
  SIMPLE_ANALYTICS_FUNNEL,
  SIMPLE_ANALYTICS_PRODUCT,
} from "@/data/audits/simple-analytics";
import { score } from "@/lib/scoring";

describe("Brand Audit #1: Simple Analytics", () => {
  it("computes deterministic scores strictly from the fixed scoring engine", () => {
    const audit = getSimpleAnalyticsAudit();
    const expectedNow = score(SIMPLE_ANALYTICS_PRODUCT, "now", SIMPLE_ANALYTICS_FUNNEL);
    const expectedPre = score(SIMPLE_ANALYTICS_PRODUCT, "pre", null);

    expect(audit.nowScore.total).toBe(expectedNow.total);
    expect(audit.preScore.total).toBe(expectedPre.total);
    expect(audit.dimensionsNow).toHaveLength(6);
    expect(audit.dimensionsPre).toHaveLength(6);

    for (const d of audit.dimensionsNow) {
      expect(d.stars).not.toBeNull();
      expect(d.evidenceLevel).toBe("有来源链接");
      expect(d.reasons.length).toBeGreaterThan(0);
      expect(d.sourceUrls.length).toBeGreaterThan(0);
    }

    // Search volume is intentionally omitted because no free primary source was verified
    expect(SIMPLE_ANALYTICS_PRODUCT.keywords).toBeUndefined();
  });
});
