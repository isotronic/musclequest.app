import { describe, expect, it } from "vitest";
import {
  PRICE_PLANS,
  currencyFor,
  formatPrice,
  foundingMonthly,
  foundingYearly,
  lowestFoundingMonthly,
  monthlyPrice,
  yearlyPrice,
  type PlanId,
  type PricePlan,
} from "./pricing";

const plan = (id: PlanId): PricePlan => {
  const found = PRICE_PLANS.find((p) => p.id === id);
  if (!found) throw new Error(id);
  return found;
};
const coach15 = plan("coach15");
const coach30 = plan("coach30");
const coach60 = plan("coach60");

describe("coach prices", () => {
  it("the brackets and their monthly prices", () => {
    expect(PRICE_PLANS.map((p) => p.clients)).toEqual([5, 15, 30, 60]);
    expect(PRICE_PLANS.map((p) => monthlyPrice(p, "en"))).toEqual([null, 12, 22, 39]);
    expect(PRICE_PLANS.map((p) => monthlyPrice(p, "de"))).toEqual([null, 14, 26, 45]);
  });

  it("yearly is ten months", () => {
    expect(yearlyPrice(coach15, "en")).toBe(120);
    expect(yearlyPrice(coach30, "de")).toBe(260);
    expect(yearlyPrice(coach60, "en")).toBe(390);
  });

  it("founding is half, monthly and yearly", () => {
    expect(foundingMonthly(coach15, "en")).toBe(6);
    expect(foundingMonthly(coach15, "de")).toBe(7);
    expect(foundingMonthly(coach60, "en")).toBe(19.5);
    expect(foundingMonthly(coach60, "de")).toBe(22.5);
    expect(foundingYearly(coach60, "de")).toBe(225);
    expect(foundingYearly(coach30, "en")).toBe(110);
  });

  it("free has no prices", () => {
    const free = plan("free");
    for (const fn of [monthlyPrice, yearlyPrice, foundingMonthly, foundingYearly]) {
      expect(fn(free, "en")).toBeNull();
      expect(fn(free, "de")).toBeNull();
    }
  });

  it("currency by locale", () => {
    expect(currencyFor("en")).toBe("GBP");
    expect(currencyFor("de")).toBe("EUR");
  });

  it("formatting", () => {
    expect(formatPrice(12, "en")).toBe("£12");
    expect(formatPrice(19.5, "en")).toBe("£19.50");
    expect(formatPrice(7, "de")).toBe("7 €");
    expect(formatPrice(22.5, "de")).toBe("22,50 €");
    expect(formatPrice(450, "de")).toBe("450 €");
  });

  it("the lowest founding price", () => {
    expect(lowestFoundingMonthly("en")).toBe(6);
    expect(lowestFoundingMonthly("de")).toBe(7);
  });
});
