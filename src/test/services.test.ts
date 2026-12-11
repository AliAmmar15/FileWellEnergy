import { describe, expect, it } from "vitest";
import { AUDIT_FEE_SHARE, auditFeePercent } from "@/lib/rules";
import { serviceSchema } from "@/lib/seo";
import { parseCity, parseService } from "@/lib/services";

describe("form presets", () => {
  it("maps ?city= slugs and labels to a city option", () => {
    expect(parseCity("nyc")).toBe("New York City");
    expect(parseCity("New York City")).toBe("New York City");
    expect(parseCity("boston")).toBe("Boston");
    expect(parseCity("Detroit")).toBe("Detroit");
    expect(parseCity("chicago")).toBeUndefined();
    expect(parseCity(undefined)).toBeUndefined();
  });
  it("maps ?service= slugs and labels to a service option", () => {
    expect(parseService("utility-bill-audit")).toBe("Utility bill audit");
    expect(parseService("Utility Bill Audit")).toBe("Utility bill audit");
    expect(parseService("benchmarking")).toBe("Benchmarking filing");
    expect(parseService("nonsense")).toBeUndefined();
  });
});

describe("utility bill audit", () => {
  it("shows the fee share as a whole percentage", () => {
    expect(AUDIT_FEE_SHARE).toBe(0.35);
    expect(auditFeePercent).toBe("35%");
  });
});

describe("serviceSchema", () => {
  it("uses a City for city pages and the Country for nationwide services", () => {
    const nyc = serviceSchema({
      name: "n",
      description: "d",
      path: "/nyc-local-law-84-benchmarking",
      serviceType: "t",
      area: "New York City",
      state: "New York",
    });
    expect(nyc["@type"]).toBe("Service");
    expect(nyc["areaServed"]).toMatchObject({ "@type": "City", name: "New York City" });
    const audit = serviceSchema({
      name: "n",
      description: "d",
      path: "/utility-bill-audit",
      serviceType: "t",
      area: "United States",
    });
    expect(audit["areaServed"]).toEqual({ "@type": "Country", name: "United States" });
  });
});
