// Runs once in the browser before the app hydrates (Next.js 15.3+).
// Event names and privacy rules: docs-v2 operations/analytics.md
import posthog from "posthog-js";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

// Only environments with the key set report, so local dev and Vercel
// previews stay out of the Sundial project unless someone opts in.
if (key) {
  posthog.init(key, {
    // Proxied through next.config.mjs so ad blockers don't drop events.
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    defaults: "2025-05-24",
    person_profiles: "identified_only",
    disable_session_recording: true,
    // Autocapture records the href and text of whatever is clicked, and
    // dead-click capture records the same element details. Page views are
    // all the site needs.
    autocapture: false,
    capture_dead_clicks: false,
    // Runs inside init(), before the first automatic $pageview.
    loaded: (ph) => {
      // Start every visit anonymous. The testnet dashboard (removed) identified
      // visitors by a wallet ID starting with "w_", and PostHog keeps that ID
      // across reloads, so drop it for anyone who still has one.
      if (ph.get_distinct_id().startsWith("w_")) ph.reset();
      ph.register({ product: "website" });
    },
  });
}
