import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { FreyaAvatar } from "@/components/FreyaAvatar";
import { APP_URL, FINANCE_URL } from "@/data/demo";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Funding", href: "/funding" },
      { label: "FAQ", href: "/#faq" },
      { label: "Get started free", href: APP_URL },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Human Approval", href: "/trust/human-approval" },
      { label: "Audit Trail", href: "/trust/audit-trail" },
      { label: "Role-Based Control", href: "/trust/role-based-control" },
      { label: "Security", href: "/trust/security" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/company/contact" },
      { label: "Partnerships", href: "/company/partnerships" },
      { label: "Legal", href: "/company/legal" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/resources/documentation" },
      { label: "Help Centre", href: "/resources/help-center" },
      { label: "Comprehensive FAQ", href: "/faq/comprehensive" },
      { label: "Finance", href: FINANCE_URL },
    ],
  },
];

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-light">{children}</p>
  );
}

export function Footer({ className = "" }: { className?: string }) {
  const year = new Date().getFullYear();

  return (
    <footer className={`site-footer ${className}`}>
      <div className="site-footer__glow" aria-hidden />
      <div className="site-container relative">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="max-w-[20rem] shrink-0">
            <a href="/" className="inline-flex items-center gap-3">
              <Logo variant="dark" className="h-6 w-auto dark:hidden" />
              <Logo variant="light" className="hidden h-6 w-auto dark:block" />
            </a>

            <div className="mt-3 flex items-start gap-2.5">
              <FreyaAvatar size={36} className="shrink-0 ring-2 ring-cyan/20 shadow-sm" />
              <p className="min-w-0 pt-0.5 text-[13px] leading-snug text-muted">
                Marketing, sales, and finance in one place — with human approval before anything goes out.
              </p>
            </div>
          </div>

          <div className="grid w-fit grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 sm:gap-x-10 lg:ml-auto">
            {columns.map((column) => (
              <div key={column.title} className="min-w-[7.25rem]">
                <FooterHeading>{column.title}</FooterHeading>
                <ul className="mt-2.5 space-y-1.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-ink dark:hover:text-white"
                        {...(link.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 border-t border-black/6 pt-4 text-center dark:border-white/8">
          <p className="text-xs text-muted-light">
            Copyright © {year} Antarious AI.
          </p>
        </div>
      </div>
    </footer>
  );
}
