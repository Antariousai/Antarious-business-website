"use client";

import { usePathname } from "next/navigation";
import { APP_URL } from "@/data/demo";

const tabs = [
  { id: "home", label: "Home", href: "/" },
  { id: "features", label: "Features", href: "/#features" },
  { id: "funding", label: "Fund", href: "/funding" },
  { id: "faq", label: "FAQ", href: "/#faq", fundingHref: "/funding#faq" },
] as const;

const APP_SHELL_PATHS = ["/", "/funding"];

export function MobileBottomNav() {
  const pathname = usePathname();
  const onFunding = pathname === "/funding";
  const showNav = APP_SHELL_PATHS.includes(pathname);

  if (!showNav) return null;

  return (
    <nav className="mobile-bottom-nav md:hidden" aria-label="App navigation">
      {tabs.map((tab) => {
        const href = tab.id === "faq" && onFunding ? tab.fundingHref : tab.href;
        const isActive =
          (tab.id === "home" && pathname === "/") ||
          (tab.id === "funding" && onFunding);

        return (
          <a
            key={tab.id}
            href={href}
            className={`mobile-bottom-nav__item${isActive ? " mobile-bottom-nav__item--active" : ""}`}
            aria-current={isActive ? "page" : undefined}
          >
            <span className="mobile-bottom-nav__icon" aria-hidden>
              {tab.id === "home" && "⌂"}
              {tab.id === "features" && "✦"}
              {tab.id === "funding" && "◎"}
              {tab.id === "faq" && "?"}
            </span>
            <span className="mobile-bottom-nav__label">{tab.label}</span>
          </a>
        );
      })}
      <a href={APP_URL} className="mobile-bottom-nav__item mobile-bottom-nav__item--cta">
        <span className="mobile-bottom-nav__icon" aria-hidden>
          →
        </span>
        <span className="mobile-bottom-nav__label">App</span>
      </a>
    </nav>
  );
}
