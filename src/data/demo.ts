export const APP_URL = "https://app.antarious.com";
export const LOGIN_URL = "https://app.antarious.com/login";
export const FINANCE_URL = "https://antarious.finance";

export const navModules = [
  { id: "home", label: "Home", sub: "What needs you", path: "/home" },
  { id: "posts", label: "Posts", sub: "Posts & calendar", path: "/posts" },
  { id: "campaigns", label: "Campaigns", sub: "Your next push", path: "/campaigns" },
  { id: "leads", label: "Interested people", sub: "People to follow up", path: "/interested-people" },
  { id: "customers", label: "Customers", sub: "People & deals", path: "/customers" },
  { id: "messages", label: "Messages", sub: "Replies & chats", path: "/messages" },
  { id: "money", label: "Money", sub: "To collect this week", path: "/money" },
  { id: "ideas", label: "Ideas", sub: "Ideas from Freya", path: "/ideas" },
  { id: "templates", label: "Templates", sub: "Post styles that work", path: "/templates" },
] as const;

export type ModuleId = (typeof navModules)[number]["id"];

export const todayAlerts = [
  { label: "2 invoices overdue", value: "$840 sitting out", tone: "coral" as const },
  { label: "3 bank transactions", value: "Need a match", tone: "orange" as const },
  { label: "3 high-strength signals", value: "Ready for leads", tone: "cyan" as const },
  { label: "5 content ideas", value: "Queued for you", tone: "green" as const },
];

export const campaigns = [
  {
    name: "Spring Bloom Sale",
    status: "Done",
    goal: "Get more people into the shop for spring",
    budget: "$200",
    reach: "6,800",
    clicks: "512",
    leads: "18",
    highlight: "Reached 6,800 people. 512 clicked through to your menu, and 18 became new leads.",
  },
  {
    name: "New Menu Teaser",
    status: "Running",
    goal: "Build curiosity for seasonal menu",
    budget: "$150",
    reach: "2,400",
    clicks: "186",
    leads: "7",
    highlight: "Stories outperforming feed — 2 draft posts waiting for your OK.",
  },
  {
    name: "Corporate Breakfast Push",
    status: "Draft",
    goal: "Win weekly corporate breakfast deals",
    budget: "$250",
    reach: "0",
    clicks: "0",
    leads: "0",
    highlight: "Lead gen · LinkedIn + Facebook · Office managers 25–55, 10km radius.",
  },
  {
    name: "Loyalty Rewards Soft Launch",
    status: "Paused",
    goal: "Bring regulars back with stamp-card reward",
    budget: "$100",
    reach: "1,100",
    clicks: "64",
    leads: "3",
    highlight: "Reached 1,100 people before you paused it. 64 clicked through.",
  },
];

export const leads = [
  { name: "Sarah Chen", company: "Chen Designs", stage: "New", temp: "hot", source: "campaign", note: "Asked about catering on Spring Sale post" },
  { name: "Priya Patel", company: "Petal Events", stage: "Contacted", temp: "hot", source: "inbox", note: "Wedding cake ~80 guests, tasting requested" },
  { name: "James Okafor", company: "Okafor Cafe", stage: "Contacted", temp: "warm", source: "freya-found", note: "Wholesale croissants for cafe counter" },
  { name: "Olivia Brooks", company: "Brooks Law", stage: "Qualified", temp: "hot", source: "inbox", note: "Weekly breakfast standing order" },
  { name: "Aisha Khan", company: "Khan Studio", stage: "Converted", temp: "warm", source: "freya-found", note: "Signed up for monthly pastry box" },
];

export const deals = [
  { name: "Corporate breakfast — 40 pax", company: "Brooks Law", contact: "Olivia Brooks", value: "$2,400", stage: "Qualified" },
  { name: "Wedding cake package", company: "Petal Events", contact: "Priya Patel", value: "$1,250", stage: "Meeting" },
  { name: "Cafe wholesale croissants", company: "Okafor Cafe", contact: "James Okafor", value: "$3,200", stage: "Proposal" },
  { name: "Film set craft service", company: "Santos Film", contact: "Diego Santos", value: "$1,800", stage: "Qualified" },
];

export const messages = [
  {
    from: "Priya Patel",
    channel: "Facebook",
    preview: "Hi! Do you make custom wedding cakes?",
    freya: "Draft reply ready — tasting options for 80 guests",
  },
  {
    from: "Brooks Law",
    channel: "LinkedIn",
    preview: "Weekly office breakfast for ~40 people",
    freya: "Standing Tuesday packages from $12/person",
  },
  {
    from: "Hannah Müller",
    channel: "Facebook",
    preview: "Dessert table quote for 60 guests",
    freya: "Packages from $1,800 — menu PDF drafted",
  },
];

export const moneyStats = [
  { label: "Cash position", value: "Healthy", color: "cyan" },
  { label: "Customers owe you", value: "$840 overdue", color: "ink" },
  { label: "Bills to pay", value: "$496 overdue", color: "orange" },
  { label: "Net profit (Jul)", value: "On track", color: "green" },
];

export const invoices = [
  { number: "INV-1042", customer: "Priya Patel", status: "Overdue", amount: "$545" },
  { number: "INV-1043", customer: "Brooks Law", status: "Sent", amount: "$640" },
  { number: "INV-1044", customer: "Müller Events", status: "Viewed", amount: "$1,800" },
];

export const posts = [
  { platform: "Instagram", caption: "What running a small bakery taught me about community...", likes: "156", views: "4,200", status: "Published" },
  { platform: "Facebook", caption: "Fresh out of the oven — our Saturday sourdough loaves...", likes: "98", views: "2,800", status: "Published" },
  { platform: "Instagram", caption: "NEW: our summer berry tart is here. Limited batch...", likes: "—", views: "—", status: "Draft" },
  { platform: "LinkedIn", caption: "How local bakeries can partner with event planners...", likes: "—", views: "—", status: "Scheduled" },
];

export const ideas = [
  { topic: "Wedding dessert tables", change: "+34% mentions", tip: "Package cake + 60-piece dessert table in proposals" },
  { topic: "Gluten-free & allergen-friendly", change: "+28% searches", tip: "Feature GF lemon bars in a Reel" },
  { topic: "Office standing breakfasts", change: "Trending up", tip: "Tuesday/Thursday trays for offices" },
  { topic: "Sweet Crumb launched same-day delivery", change: "Competitor", tip: "Sketch limited same-day window" },
];

export const templates = [
  { name: "Product Spotlight", uses: "12×", example: "Craving something flaky? Our butter croissants are baked fresh every morning..." },
  { name: "Customer Love", uses: "8×", example: "\"Best birthday cake we've ever had.\" — Priya" },
  { name: "Behind the Scenes", uses: "15×", example: "6am laminating dough before the city wakes up..." },
  { name: "Flash Sale", uses: "6×", example: "Today only: buy 6 pastries, get 2 free. Ends at 4pm." },
];

export const storyArc = [
  { step: "Campaign", detail: "Spring Bloom Sale reaches 6,800 people", result: "18 new leads" },
  { step: "Lead", detail: "Sarah Chen asks about catering on Instagram", result: "Added as hot lead" },
  { step: "Deal", detail: "Priya Patel — wedding cake for 80 guests", result: "$1,250 pipeline" },
  { step: "Invoice", detail: "Freya drafts deposit invoice for Priya", result: "$545 — chase ready" },
];

export const pillars = [
  {
    title: "Marketing",
    subtitle: "Posts, campaigns & ideas",
    description: "Freya drafts posts, runs campaigns, spots trends, and reuses templates that work — across Instagram, Facebook, and LinkedIn.",
    gradient: "from-pink-hot to-pink",
    glow: "btn-glow-pink",
    bg: "bg-pink/5 border-pink/15",
    accent: "text-pink",
  },
  {
    title: "Sales & Leads",
    subtitle: "Find, qualify, convert",
    description: "Freya finds interested people from campaigns, social, and inbox — then helps you follow up until they become customers.",
    gradient: "from-orange-hot to-orange",
    glow: "btn-glow-orange",
    bg: "bg-orange/5 border-orange/15",
    accent: "text-orange",
  },
  {
    title: "CRM",
    subtitle: "People, deals & pipeline",
    description: "Companies, contacts, deals, and activities in one place. Freya surfaces what needs attention before you have to go looking.",
    gradient: "from-cyan-bright to-cyan",
    glow: "btn-glow-cyan",
    bg: "bg-cyan/5 border-cyan/15",
    accent: "text-cyan-bright",
  },
  {
    title: "Messages",
    subtitle: "Every channel, one inbox",
    description: "Facebook, Instagram, WhatsApp, Messenger, LinkedIn — Freya drafts every reply. You just approve and send.",
    gradient: "from-green-hot to-green",
    glow: "btn-glow-green",
    bg: "bg-green/5 border-green/15",
    accent: "text-green",
  },
  {
    title: "Money",
    subtitle: "Invoices, bills & cash flow",
    description: "Freya drafts invoices from deals, chases overdue customers, matches bank transactions, and keeps your books tidy.",
    gradient: "from-orange-hot to-orange",
    glow: "btn-glow-orange",
    bg: "bg-orange/5 border-orange/15",
    accent: "text-orange",
  },
  {
    title: "Home",
    subtitle: "One command center",
    description: "Everything waiting for your OK — posts, messages, invoices, leads, and tasks — in one Freya-powered digest.",
    gradient: "from-cyan-bright to-cyan",
    glow: "btn-glow-cyan",
    bg: "bg-cyan/5 border-cyan/15",
    accent: "text-cyan-bright",
  },
];
