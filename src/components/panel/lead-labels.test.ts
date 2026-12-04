import { describe, expect, it } from "vitest";
import { formatLeadReceivedAt, leadWorkTypeLabel, telHref } from "./lead-labels";

describe("lead labels", () => {
  it("shows the Spanish label of a stored work type, or the value itself when unknown", () => {
    expect(leadWorkTypeLabel("no-lo-se")).toBe("No lo sé todavía");
    expect(leadWorkTypeLabel("algo-antiguo")).toBe("algo-antiguo");
  });

  it("formats the arrival time in Canary time", () => {
    // 10:15 UTC is 10:15 in Tenerife in winter (WET, UTC+0).
    expect(formatLeadReceivedAt("2026-12-04T10:15:00.000Z")).toContain("10:15");
    expect(formatLeadReceivedAt("2026-12-04T10:15:00.000Z")).toContain("2026");
  });

  it("builds tel: links from the digits and the leading plus", () => {
    expect(telHref("+34 600 (00) 00-00")).toBe("tel:+34600000000");
  });
});
