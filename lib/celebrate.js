export const FIREWORKS_EVENT = "pk-fireworks";
export const CRACKLE_EVENT = "pk-crackle";

/**
 * Ask the full-screen FireworksOverlay for a show.
 * `mode` can be "finale", "card", "celebrate" or "wish".
 */
export function launchSky(detail = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(FIREWORKS_EVENT, { detail }));
}

/** Nudge the ambient audio layer to play a firework crackle. */
export function cueCrackle(intensity = 0.8) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(CRACKLE_EVENT, { detail: { intensity } }));
}
