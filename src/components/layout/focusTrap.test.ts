import { describe, expect, it } from "vitest";
import { focusTrapTarget } from "./focusTrap";

describe("focusTrapTarget", () => {
  it("lets the browser move focus between inner elements", () => {
    expect(focusTrapTarget(1, 4, false)).toBeNull();
    expect(focusTrapTarget(2, 4, true)).toBeNull();
    expect(focusTrapTarget(0, 4, false)).toBeNull();
    expect(focusTrapTarget(3, 4, true)).toBeNull();
  });

  it("wraps from the last element to the first on Tab", () => {
    expect(focusTrapTarget(3, 4, false)).toBe(0);
  });

  it("wraps from the first element to the last on Shift+Tab", () => {
    expect(focusTrapTarget(0, 4, true)).toBe(3);
  });

  it("pulls focus back in when it is outside the trap", () => {
    expect(focusTrapTarget(-1, 4, false)).toBe(0);
    expect(focusTrapTarget(-1, 4, true)).toBe(3);
  });

  it("keeps focus on a single element", () => {
    expect(focusTrapTarget(0, 1, false)).toBe(0);
    expect(focusTrapTarget(0, 1, true)).toBe(0);
  });

  it("does nothing when there is nothing to focus", () => {
    expect(focusTrapTarget(-1, 0, false)).toBeNull();
    expect(focusTrapTarget(-1, 0, true)).toBeNull();
  });
});
