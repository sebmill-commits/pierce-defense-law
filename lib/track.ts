import { track as vercelTrack } from "@vercel/analytics";

// Thin wrapper so a blocked or missing analytics script can never break a
// click or a signup step.
export function track(
  event: string,
  props?: Record<string, string | number | boolean | null>
) {
  try {
    vercelTrack(event, props);
  } catch {
    // ignore
  }
}
