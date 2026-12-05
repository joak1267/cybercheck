import { describe, it, expect } from "vitest";
import { PRICING_TIERS, COMPARISON_CATEGORIES } from "../src/config/pricing.config";

describe("Pricing Configuration", () => {
  it("should contain all 4 standard subscription tiers", () => {
    const tierIds = PRICING_TIERS.map((t) => t.id);
    expect(tierIds).toEqual(["free", "professional", "business", "enterprise"]);
  });

  it("should have realistic numeric pricing for self-service tiers and null for enterprise", () => {
    const freeTier = PRICING_TIERS.find((t) => t.id === "free");
    const proTier = PRICING_TIERS.find((t) => t.id === "professional");
    const bizTier = PRICING_TIERS.find((t) => t.id === "business");
    const enterpriseTier = PRICING_TIERS.find((t) => t.id === "enterprise");

    expect(freeTier?.monthlyPrice).toBe(0);
    expect(proTier?.monthlyPrice).toBe(49);
    expect(bizTier?.monthlyPrice).toBe(149);
    expect(enterpriseTier?.monthlyPrice).toBeNull();
  });

  it("should define feature comparison matrix across all tiers", () => {
    expect(COMPARISON_CATEGORIES.length).toBeGreaterThanOrEqual(4);
    for (const cat of COMPARISON_CATEGORIES) {
      expect(cat.features.length).toBeGreaterThan(0);
      for (const feat of cat.features) {
        expect(feat.free).toBeDefined();
        expect(feat.professional).toBeDefined();
        expect(feat.business).toBeDefined();
        expect(feat.enterprise).toBeDefined();
      }
    }
  });
});
