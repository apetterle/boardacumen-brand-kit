export const tokens = {
  "color": {
    "primary": "#12397C",
    "secondary": "#25B5C0",
    "accent": [
      "#4ED2E0",
      "#0C244A"
    ]
  },
  "typography": {
    "display": "Cormorant Garamond",
    "body": "Source Sans 3",
    "mono": "IBM Plex Mono"
  },
  "motion": {
    "easing": "cubic-bezier(0.2, 0.8, 0.2, 1)",
    "durations": {
      "fast": "150ms",
      "normal": "250ms",
      "slow": "450ms"
    },
    "principles": [
      "Use graceful layered transitions with minimal travel.",
      "Let typography lead before graphics enter.",
      "Prefer dissolve and reveal over energetic sweeps."
    ]
  }
} as const;
