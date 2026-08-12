export type AmbientHotspot = {
  id: string;
  left: string;
  top: string;
  width: string;
  height: string;
  kind: "screen" | "plant";
  /** Stagger animation start */
  delay?: string;
};

/** Positions as % of the full scene — monitors & plants only */
export const FREYA_OFFICE_AMBIENT: AmbientHotspot[] = [
  { id: "finance-monitor", left: "13%", top: "19%", width: "7%", height: "4.5%", kind: "screen", delay: "0s" },
  { id: "content-monitor", left: "54%", top: "20%", width: "14%", height: "4%", kind: "screen", delay: "1.2s" },
  { id: "support-monitor", left: "16%", top: "58%", width: "16%", height: "5%", kind: "screen", delay: "0.6s" },
  { id: "plant-tr", left: "78%", top: "14%", width: "5%", height: "10%", kind: "plant", delay: "0.3s" },
  { id: "plant-br", left: "82%", top: "72%", width: "6%", height: "12%", kind: "plant", delay: "1.8s" },
  { id: "plant-bl", left: "4%", top: "78%", width: "5%", height: "9%", kind: "plant", delay: "2.4s" },
  { id: "plant-mid", left: "48%", top: "8%", width: "4%", height: "8%", kind: "plant", delay: "1s" },
];
