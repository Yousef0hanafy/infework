import { describe, expect, it } from "vitest";

import { getSector, remapRetiredSectors, RETIRED_SECTORS, SECTORS } from "./sectors";

describe("retired sectors", () => {
  it("no longer publishes Pumping & Deep Wells", () => {
    expect(SECTORS.map((s) => s.slug)).not.toContain("pumping-wells");
    expect(getSector("pumping-wells")).toBeUndefined();
  });

  it("redirects the retired sector to a published one", () => {
    for (const target of Object.values(RETIRED_SECTORS)) {
      expect(getSector(target)).toBeDefined();
    }
  });

  it("moves Toshka to water and wastewater, and other projects to infrastructure", () => {
    expect(remapRetiredSectors("toshka-pumping-stations", ["pumping-wells"])).toEqual([
      "water-treatment",
      "wastewater",
    ]);
    expect(remapRetiredSectors("rural-egypt-wells-minya", ["pumping-wells"])).toEqual([
      "infrastructure-networks",
    ]);
    expect(
      remapRetiredSectors("awlad-el-sheikh-pumping", ["pumping-wells", "industrial-mep"]),
    ).toEqual(["industrial-mep", "infrastructure-networks"]);
  });

  it("leaves projects on current sectors untouched", () => {
    expect(remapRetiredSectors("sadat-city-ro", ["water-treatment"])).toEqual(["water-treatment"]);
  });
});
