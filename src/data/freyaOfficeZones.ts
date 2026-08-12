export type FreyaOfficeZone = {
  id: string;
  title: string;
  /** Short game-style quest label shown in the HUD */
  quest: string;
  icon: string;
  accent: "green" | "pink" | "cyan" | "coral";
  /** Freya anchor on the full office frame (not the quadrant) */
  freya: { left: string; bottom: string };
  bubble: { left: string; top: string; align: "left" | "right" };
  messages: string[];
};

export const FREYA_OFFICE_IMAGE = "/images/freya-office.png";

const finance: FreyaOfficeZone = {
  id: "finance",
  title: "Finance",
  quest: "Chase invoices",
  icon: "💰",
  accent: "green",
  freya: { left: "27%", bottom: "52%" },
  bubble: { left: "6%", top: "10%", align: "left" },
  messages: [
    "I'll track your sales, profits, and overdue invoices.",
    "Need help managing your finances?",
    "Let me chase that payment reminder for you.",
    "Your books stay tidy — you just approve.",
  ],
};

const content: FreyaOfficeZone = {
  id: "content",
  title: "Content",
  quest: "Write posts",
  icon: "✨",
  accent: "pink",
  freya: { left: "72%", bottom: "51%" },
  bubble: { left: "52%", top: "8%", align: "right" },
  messages: [
    "I'll draft today's post — you add the photo.",
    "Need me to create and schedule content?",
    "Let's design your next campaign together.",
    "Caption ready — tap Publish when you like it.",
  ],
};

const support: FreyaOfficeZone = {
  id: "support",
  title: "Support",
  quest: "Reply to customers",
  icon: "💬",
  accent: "cyan",
  freya: { left: "27%", bottom: "8%" },
  bubble: { left: "6%", top: "5%", align: "left" },
  messages: [
    "Every customer message gets a reply in your voice.",
    "I'll answer questions — nothing sends until you approve.",
    "Fast, friendly support handled for you.",
    "Draft ready — review and tap Send.",
  ],
};

const acquisition: FreyaOfficeZone = {
  id: "acquisition",
  title: "Sales",
  quest: "Find new customers",
  icon: "🎯",
  accent: "coral",
  freya: { left: "72%", bottom: "7%" },
  bubble: { left: "50%", top: "10%", align: "right" },
  messages: [
    "I'll spot buyers and build your pipeline.",
    "New lead found — want me to write outreach?",
    "Let's turn visitors into paying customers.",
    "Deal moved forward — ready for you to close.",
  ],
};

/** 2×2 grid on the office image: top-left → top-right → bottom-left → bottom-right */
export const FREYA_OFFICE_GRID: FreyaOfficeZone[] = [finance, content, support, acquisition];

/** Auto-tour sequence */
export const FREYA_OFFICE_TOUR: FreyaOfficeZone[] = [content, acquisition, support, finance];
