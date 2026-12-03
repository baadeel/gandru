import { describe, expect, it } from "vitest";
import { closedDropdown, dropdownReducer, type DropdownState } from "./servicesDropdownState";

const hoverOpen: DropdownState = { open: true, pinned: false };
const pinnedOpen: DropdownState = { open: true, pinned: true };

describe("dropdownReducer", () => {
  it("opens pinned when the closed button is activated", () => {
    expect(dropdownReducer(closedDropdown, "toggle")).toEqual(pinnedOpen);
  });

  it("closes when a pinned panel's button is activated again", () => {
    expect(dropdownReducer(pinnedOpen, "toggle")).toEqual(closedDropdown);
  });

  it("pins a hover-opened panel instead of closing it when the button is clicked", () => {
    expect(dropdownReducer(hoverOpen, "toggle")).toEqual(pinnedOpen);
  });

  it("opens unpinned on hover", () => {
    expect(dropdownReducer(closedDropdown, "hoverStart")).toEqual(hoverOpen);
  });

  it("keeps a pinned panel pinned on hover", () => {
    expect(dropdownReducer(pinnedOpen, "hoverStart")).toEqual(pinnedOpen);
  });

  it("closes a hover-opened panel when the hover delay elapses", () => {
    expect(dropdownReducer(hoverOpen, "hoverEnd")).toEqual(closedDropdown);
  });

  it("keeps a pinned panel open when the pointer leaves", () => {
    expect(dropdownReducer(pinnedOpen, "hoverEnd")).toEqual(pinnedOpen);
  });

  it("closes from any state on dismiss", () => {
    expect(dropdownReducer(pinnedOpen, "dismiss")).toEqual(closedDropdown);
    expect(dropdownReducer(hoverOpen, "dismiss")).toEqual(closedDropdown);
    expect(dropdownReducer(closedDropdown, "dismiss")).toEqual(closedDropdown);
  });

  it("returns the same object when nothing changes", () => {
    expect(dropdownReducer(closedDropdown, "hoverEnd")).toBe(closedDropdown);
    expect(dropdownReducer(pinnedOpen, "hoverStart")).toBe(pinnedOpen);
  });
});
