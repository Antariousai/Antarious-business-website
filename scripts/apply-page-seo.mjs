import fs from "node:fs";

const pages = [
  {
    file: "src/app/about/page.tsx",
    title: "About Antarious AI — Freya, your AI Manager",
    description:
      "Antarious AI builds Freya so small businesses get Marketing, Sales, and Finance moving — with human approval before anything goes out.",
    path: "/about",
    keywords: ["about Antarious", "Freya AI Manager", "AI for small businesses"],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ],
  },
  {
    file: "src/app/resources/help-center/page.tsx",
    title: "Help Centre",
    description:
      "Find fixes for Freya and Antarious AI: approvals, Home, Posts, Messages, Customers, Money, trust, channels, and account — full step-by-step articles.",
    path: "/resources/help-center",
    keywords: ["Antarious help", "Freya help centre", "AI approval help"],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Help Centre", path: "/resources/help-center" },
    ],
  },
  {
    file: "src/app/resources/documentation/page.tsx",
    title: "Documentation",
    description:
      "Antarious Documentation for Freya: product areas, human approval, channels, and SMB onboarding for Marketing, Sales, and Finance.",
    path: "/resources/documentation",
    keywords: ["Antarious docs", "Freya documentation", "AI Manager guide"],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Documentation", path: "/resources/documentation" },
    ],
  },
  {
    file: "src/app/faq/comprehensive/page.tsx",
    title: "Comprehensive FAQ",
    description:
      "Detailed FAQ on Freya, human approval, audit, roles, security, integrations, pricing, and Antarious AI for small businesses and GTM teams.",
    path: "/faq/comprehensive",
    keywords: ["Antarious FAQ", "Freya questions", "AI approval FAQ"],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Comprehensive FAQ", path: "/faq/comprehensive" },
    ],
  },
  {
    file: "src/app/company/contact/page.tsx",
    title: "Contact",
    description:
      "Contact Antarious AI sales, support, partnerships, and legal. Real humans for Freya and Antarious product questions.",
    path: "/company/contact",
    keywords: ["contact Antarious", "Antarious support", "sales Antarious AI"],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/company/contact" },
    ],
  },
  {
    file: "src/app/company/partnerships/page.tsx",
    title: "Partnerships",
    description:
      "Partner with Antarious AI — agencies, integrators, and commercial collaborators helping businesses run Freya for Marketing, Sales, and Finance.",
    path: "/company/partnerships",
    keywords: ["Antarious partners", "agency partnership", "AI reseller"],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Partnerships", path: "/company/partnerships" },
    ],
  },
  {
    file: "src/app/company/legal/page.tsx",
    title: "Legal & Policy",
    description:
      "Terms of Service, Privacy Policy, Cookie Policy, Data Processing, and Acceptable Use for Antarious AI.",
    path: "/company/legal",
    keywords: ["Antarious terms", "Antarious privacy", "DPA"],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Legal", path: "/company/legal" },
    ],
  },
  {
    file: "src/app/trust/human-approval/page.tsx",
    title: "Human Approval",
    description:
      "Every external Freya action requires a designated human to authorise it. Approve-before-execute is structural in Antarious AI.",
    path: "/trust/human-approval",
    keywords: ["human in the loop AI", "AI approval workflow", "approve before send"],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Human Approval", path: "/trust/human-approval" },
    ],
  },
  {
    file: "src/app/trust/audit-trail/page.tsx",
    title: "Audit Trail",
    description:
      "Immutable records of what Freya prepared, what humans approved, and what executed — built for accountability in Antarious AI.",
    path: "/trust/audit-trail",
    keywords: ["AI audit trail", "approval logging", "Antarious transparency"],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Audit Trail", path: "/trust/audit-trail" },
    ],
  },
  {
    file: "src/app/trust/role-based-control/page.tsx",
    title: "Role-Based Control",
    description:
      "Who can see data, instruct Freya, and approve posts, messages, or money actions — layered roles for Antarious AI workspaces.",
    path: "/trust/role-based-control",
    keywords: ["RBAC AI", "role based access", "Antarious roles"],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Role-Based Control", path: "/trust/role-based-control" },
    ],
  },
  {
    file: "src/app/trust/security/page.tsx",
    title: "Security",
    description:
      "Encryption, access control, organisation isolation, and security posture for Antarious AI business data.",
    path: "/trust/security",
    keywords: ["Antarious security", "AI SaaS security", "encryption"],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Security", path: "/trust/security" },
    ],
  },
];

function ensureImports(src) {
  let out = src;
  if (!out.includes("@/lib/seo")) {
    out = out.replace(
      'import type { Metadata } from "next";',
      'import type { Metadata } from "next";\nimport { createPageMetadata, breadcrumbJsonLd } from "@/lib/seo";\nimport { JsonLd } from "@/components/seo/JsonLd";',
    );
  } else {
    if (!out.includes("createPageMetadata")) {
      out = out.replace(
        /from "@\/lib\/seo";/,
        'createPageMetadata, breadcrumbJsonLd } from "@/lib/seo";',
      );
      // fix if broken
      if (!out.includes("import { createPageMetadata")) {
        out = out.replace(
          'import type { Metadata } from "next";',
          'import type { Metadata } from "next";\nimport { createPageMetadata, breadcrumbJsonLd } from "@/lib/seo";',
        );
      }
    } else if (!out.includes("breadcrumbJsonLd")) {
      out = out.replace("createPageMetadata", "createPageMetadata, breadcrumbJsonLd");
    }
    if (!out.includes('from "@/components/seo/JsonLd"')) {
      out = out.replace(
        'import type { Metadata } from "next";',
        'import type { Metadata } from "next";\nimport { JsonLd } from "@/components/seo/JsonLd";',
      );
    }
  }
  return out;
}

function injectBreadcrumb(src, crumbs) {
  if (src.includes("breadcrumbJsonLd(")) return src;
  const crumbLit = JSON.stringify(crumbs);
  // SitePageShell pages
  if (src.includes("<SitePageShell>")) {
    return src.replace(
      "<SitePageShell>",
      `<SitePageShell>\n      <JsonLd data={breadcrumbJsonLd(${crumbLit.replace(/"([^"]+)":/g, "$1:")})} />`.replace(
        /breadcrumbJsonLd\(\[/,
        "breadcrumbJsonLd([",
      ),
    );
  }
  return src;
}

for (const p of pages) {
  let src = fs.readFileSync(p.file, "utf8");
  src = ensureImports(src);

  const metaBlock = `export const metadata: Metadata = createPageMetadata({
  title: ${JSON.stringify(p.title)},
  description: ${JSON.stringify(p.description)},
  path: ${JSON.stringify(p.path)},
  keywords: ${JSON.stringify(p.keywords)},
});`;

  if (/export const metadata: Metadata = \{[\s\S]*?\n\};/.test(src)) {
    src = src.replace(/export const metadata: Metadata = \{[\s\S]*?\n\};/, metaBlock);
  } else if (/export const metadata: Metadata = createPageMetadata\([\s\S]*?\);/.test(src)) {
    src = src.replace(/export const metadata: Metadata = createPageMetadata\([\s\S]*?\);/, metaBlock);
  } else {
    console.log("NO META MATCH", p.file);
    continue;
  }

  // Inject breadcrumb JsonLd after SitePageShell open
  if (!src.includes("breadcrumbJsonLd(") && src.includes("<SitePageShell>")) {
    const crumbsCode = p.crumbs
      .map((c) => `{ name: ${JSON.stringify(c.name)}, path: ${JSON.stringify(c.path)} }`)
      .join(", ");
    src = src.replace(
      "<SitePageShell>",
      `<SitePageShell>\n      <JsonLd data={breadcrumbJsonLd([${crumbsCode}])} />`,
    );
  }

  fs.writeFileSync(p.file, src);
  console.log("updated", p.file);
}
