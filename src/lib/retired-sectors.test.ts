import { describe, expect, it } from "vitest";

import { getSector, remapRetiredSectors, RETIRED_SECTORS, SECTORS } from "./sectors";

describe("retired sectors", () => {
  it("no longer publishes Pumping & Deep Wells or Industrial & Electromechanical", () => {
    for (const retired of ["pumping-wells", "industrial-mep"]) {
      expect(SECTORS.map((s) => s.slug)).not.toContain(retired);
      expect(getSector(retired)).toBeUndefined();
    }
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
    expect(remapRetiredSectors("awlad-el-sheikh-pumping", ["pumping-wells"])).toEqual([
      "infrastructure-networks",
    ]);
  });

  it("moves Ameriya and the Qibli Qarun farm to civil, and drops the tag elsewhere", () => {
    expect(remapRetiredSectors("ameriya-cold-storage", ["industrial-mep"])).toEqual([
      "civil-buildings",
    ]);
    expect(
      remapRetiredSectors("shubra-shahab-industrial-wastewater", ["industrial-mep", "wastewater"]),
    ).toEqual(["wastewater"]);
  });

  it("leaves projects on current sectors untouched", () => {
    expect(remapRetiredSectors("sadat-city-ro", ["water-treatment"])).toEqual(["water-treatment"]);
  });
});
