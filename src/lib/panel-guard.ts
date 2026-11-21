import { notFound } from "next/navigation";
import { connection } from "next/server";
import { isPanelEnabled } from "./panel-access";

/**
 * Guard for every panel page: waits for the request (so the switch is read at
 * request time, never baked in at build) and renders the not-found UI when the
 * panel is disabled. `src/proxy.ts` answers those requests with a real 404
 * before rendering starts; this is the second line of defense.
 * Server actions call {@link isPanelEnabled} and return a rejected result instead.
 */
export async function assertPanelEnabled(): Promise<void> {
  await connection();
  if (!isPanelEnabled()) {
    notFound();
  }
}

export { isPanelEnabled };
