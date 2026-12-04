/** Delay (ms) before a hover-opened dropdown closes once the pointer leaves, so crossing into the panel keeps it open. */
export const HOVER_CLOSE_DELAY_MS = 150;

/**
 * `open`: panel visible. `pinned`: opened (or confirmed) by a click/keyboard, so pointer leave does not close it.
 */
export type DropdownState = { open: boolean; pinned: boolean };

export type DropdownEvent =
  /** Button activated (click, Enter, Space). */
  | "toggle"
  /** Mouse pointer entered the button/panel group on a hover-capable device. */
  | "hoverStart"
  /** Pointer left the group and the close delay elapsed. */
  | "hoverEnd"
  /** Escape, click outside, focus leaving the group, or a link followed. */
  | "dismiss";

export const closedDropdown: DropdownState = { open: false, pinned: false };

const pinnedOpen: DropdownState = { open: true, pinned: true };
const hoverOpen: DropdownState = { open: true, pinned: false };

/**
 * Pure open/close logic of the desktop header disclosures (`HeaderDropdown`). A click on a hover-opened panel pins it
 * (instead of closing it right after the hover opened it); a second click closes it.
 * Returns the same object when the state does not change, so React can skip the re-render.
 */
export function dropdownReducer(state: DropdownState, event: DropdownEvent): DropdownState {
  switch (event) {
    case "toggle":
      return state.open && state.pinned ? closedDropdown : pinnedOpen;
    case "hoverStart":
      return state.open ? state : hoverOpen;
    case "hoverEnd":
      return state.open && !state.pinned ? closedDropdown : state;
    case "dismiss":
      return state.open ? closedDropdown : state;
  }
}
