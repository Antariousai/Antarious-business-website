export const FUNDING_SCORE = 730;
export const FUNDING_SCORE_MAX = 1000;
export const FUNDING_STATUS = "Ready";

export const fundingBands = [
  { label: "Growing", color: "bg-orange", width: "66%" },
  { label: "Ready", color: "bg-cyan", width: "16%", active: true },
  { label: "Fundable", color: "bg-green", width: "18%" },
];

export const fundingPillars = [
  {
    title: "Sales momentum",
    shortLabel: "Sales",
    description:
      "Live orders, revenue, and customer demand — proof of where your business is heading, not where it was three years ago.",
    emoji: "📈",
    tint: "card-tint-cyan",
    icon: "icon-pill-cyan",
    dot: "bg-cyan",
    barColor: "bg-cyan",
    value: 312,
    max: 350,
    radarValue: 0.89,
    angle: -90,
  },
  {
    title: "Cash flow capacity",
    shortLabel: "Cash flow",
    description:
      "Whether your business generates enough surplus to support growth — based on real operating cash flow, not old bank statements.",
    emoji: "💵",
    tint: "card-tint-green",
    icon: "icon-pill-green",
    dot: "bg-green",
    barColor: "bg-green",
    value: 164,
    max: 250,
    radarValue: 0.66,
    angle: -18,
  },
  {
    title: "Growth trajectory",
    shortLabel: "Growth",
    description:
      "Rising sales, new customers, and market traction. We score your future potential — the way modern trade finance should work.",
    emoji: "🚀",
    tint: "card-tint-orange",
    icon: "icon-pill-orange",
    dot: "bg-orange",
    barColor: "bg-orange",
    value: 104,
    max: 180,
    radarValue: 0.58,
    angle: 54,
  },
  {
    title: "Operational strength",
    shortLabel: "Operations",
    description:
      "Fulfilling orders, converting leads, and keeping customers happy — the day-to-day signals that show you're built to scale.",
    emoji: "⚙️",
    tint: "card-tint-pink",
    icon: "icon-pill-pink",
    dot: "bg-pink",
    barColor: "bg-pink",
    value: 77,
    max: 120,
    radarValue: 0.64,
    angle: 126,
  },
  {
    title: "Business activity",
    shortLabel: "Activity",
    description:
      "Consistent use of Antarious AI gives us a live, trustworthy picture of how you actually run your business.",
    emoji: "📱",
    tint: "card-tint-cyan",
    icon: "icon-pill-cyan",
    dot: "bg-cyan",
    barColor: "bg-cyan-bright",
    value: 73,
    max: 100,
    radarValue: 0.73,
    angle: 198,
  },
] as const;
