import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";

const SITE_URL = "https://www.antarious.com";

const columns = [
  {
    title: "Trust",
    links: [
      {
        label: "Human Approval",
        href: `${SITE_URL}/trust/human-approval`,
        description: "How approvals remain with designated human owners.",
      },
      {
        label: "Audit Trail",
        href: `${SITE_URL}/trust/audit-trail`,
        description: "End-to-end logging of actions, context, and decisions.",
      },
      {
        label: "Role-Based Control",
        href: `${SITE_URL}/trust/role-based-control`,
        description: "Access boundaries and permissions by role and function.",
      },
      {
        label: "Security",
        href: `${SITE_URL}/trust/security`,
        description: "Controls, safeguards, and deployment security posture.",
      },
    ],
  },
  {
    title: "Company",
    links: [
      {
        label: "About",
        href: `${SITE_URL}/company/about`,
        description: "Who we are and what we are building.",
      },
      {
        label: "Contact",
        href: `${SITE_URL}/company/contact`,
        description: "How to reach sales, support, and partnerships.",
      },
      {
        label: "Partnerships",
        href: `${SITE_URL}/company/partnerships`,
        description: "Collaboration models for delivery and integration partners.",
      },
      {
        label: "Legal",
        href: `${SITE_URL}/company/legal`,
        description: "Policy, terms, and governance-related notices.",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        label: "Documentation",
        href: `${SITE_URL}/resources/documentation`,
        description: "API reference, SDKs, and integration guides.",
      },
      {
        label: "Help Centre",
        href: `${SITE_URL}/resources/help-center`,
        description: "FAQs, guides, and 24/7 support resources.",
      },
      {
        label: "FAQ",
        href: `${SITE_URL}/faq/comprehensive`,
        description: "Answers on deployment, governance, integrations, and Freya.",
      },
    ],
  },
];

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-light">
      {children}
    </h3>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white px-5 py-14 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-10">
          <div>
            <a href="/">
              <Logo variant="dark" height={22} />
            </a>
            <p className="mt-4 max-w-[240px] text-sm leading-relaxed text-muted">
              The easiest marketing and sales tool — Freya does it all, you just approve.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <FooterHeading>{column.title}</FooterHeading>
              <ul className="mt-4 space-y-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="group block">
                      <span className="text-sm font-semibold text-ink transition-colors group-hover:text-cyan-bright">
                        {link.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                        {link.description}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-black/8 pt-8 text-center">
          <p className="text-xs text-muted">
            Copyright © {new Date().getFullYear()} Antarious AI
          </p>
        </div>
      </div>
    </footer>
  );
}
