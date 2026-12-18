// Sends Pendo Track Events through the Pendo agent (window.pendo) when it is loaded.
// Tracking must never break the app, so a missing agent or a failed call is ignored.

type TrackProperties = Record<string, string | number | boolean>;

declare global {
  interface Window {
    pendo?: {
      track?: (eventName: string, properties?: TrackProperties) => void;
    };
  }
}

/** Sends a Pendo Track Event. The agent attaches the current visitor and account itself. */
export function trackEvent(eventName: string, properties?: TrackProperties): void {
  try {
    window.pendo?.track?.(eventName, properties);
  } catch (e) {
    console.warn(`Pendo track event "${eventName}" failed`, e);
  }
}

/** Number of days a trip spans, counting both the start and end date. */
export function tripLengthDays(startDate: string, endDate: string): number {
  const days = Math.round((Date.parse(endDate) - Date.parse(startDate)) / 86_400_000) + 1;
  return Number.isFinite(days) ? days : 0;
}
