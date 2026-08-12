"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { useTheme } from "@/components/ThemeProvider";
import { APP_URL, LOGIN_URL } from "@/data/demo";

const NAV_HEIGHT = 72;

function getHeroTheme(): "vibrant" | "dark" {
  const hero = document.getElementById("hero");
  return hero?.dataset.heroTheme === "vibrant" ? "vibrant" : "dark";
}

function isNavbarOverHero() {
  const hero = document.getElementById("hero");
  if (!hero) return false;
  const { top, bottom } = hero.getBoundingClientRect();
  return top <= 0 && bottom >= NAV_HEIGHT;
}

function isNavbarScrolled() {
  return window.scrollY > 12;
}

export function Navbar() {
  const pathname = usePathname();
  const { theme } = useTheme();
  const isHome = pathname === "/";
  const isFunding = pathname === "/funding";
  const isAppShell = isHome || isFunding;
  const [onHero, setOnHero] = useState(false);
  const [heroTheme, setHeroTheme] = useState<"vibrant" | "dark">(isHome ? "vibrant" : "dark");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useLayoutEffect(() => {
    setOnHero(isNavbarOverHero());
    setHeroTheme(getHeroTheme());
    setScrolled(isNavbarScrolled());
  }, [pathname]);

  useEffect(() => {
    const update = () => {
      setOnHero(isNavbarOverHero());
      setHeroTheme(getHeroTheme());
      setScrolled(isNavbarScrolled());
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const lightHero = onHero && heroTheme === "vibrant";
  const darkHero = onHero && heroTheme === "dark";
  const logoVariant =
    theme === "dark" || (darkHero && !isHome) ? "light" : "dark";
  const mobileLogoVariant: "light" | "dark" = theme === "dark" ? "light" : "dark";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] pt-[env(safe-area-inset-top,0px)] transition-all duration-300 max-md:border-black/8 max-md:bg-white max-md:shadow-sm dark:max-md:border-white/8 dark:max-md:bg-surface dark:max-md:shadow-md dark:max-md:shadow-black/20 ${
        lightHero
          ? scrolled
            ? "border-b border-black/8 shadow-sm"
            : "border-b border-black/6"
          : darkHero
            ? "border-b border-white/10"
            : "border-b border-black/8 bg-page shadow-sm"
      }`}
    >
      {lightHero && (
        <div
          className={`absolute inset-0 transition-all duration-300 max-md:hidden ${
            scrolled ? "nav-hero-light-scrolled" : "nav-hero-light"
          }`}
          aria-hidden
        />
      )}
      {darkHero && (
        <div
          className={`absolute inset-0 transition-all duration-300 max-md:hidden ${
            scrolled
              ? "freya-gradient-surface-scrolled shadow-lg shadow-black/15 nav-hero-scrolled"
              : "freya-gradient-surface nav-hero"
          }`}
          aria-hidden
        />
      )}
      <div className="relative">
        <div className="site-container relative flex items-center justify-between py-3 sm:py-4 max-md:justify-center">
          <a href="/" className="relative z-10 flex items-center max-md:mx-auto" aria-label="Antarious AI home">
            <Logo variant={mobileLogoVariant} className="h-6 w-auto sm:h-7 md:hidden" />
            <Logo variant={logoVariant} className="hidden h-6 w-auto sm:h-7 md:block" />
          </a>

          <nav
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-6 lg:gap-8 md:flex"
            aria-label="Primary"
          >
            {[
              { label: "Home", href: "/#hero" },
              { label: "Features", href: "/#features" },
              { label: "Funding", href: "/funding" },
              { label: "FAQ", href: "/#faq" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={
                  darkHero
                    ? "text-sm font-medium text-white/75 transition-colors hover:text-white"
                    : "text-sm font-medium text-muted transition-colors hover:text-ink"
                }
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="relative z-10 hidden items-center gap-3 md:flex">
            <a
              href={LOGIN_URL}
              className={
                darkHero
                  ? "rounded-full px-4 py-2 text-sm font-semibold text-white/85 transition-colors hover:text-white"
                  : "rounded-full px-4 py-2 text-sm font-semibold text-ink/70 transition-colors hover:text-ink"
              }
            >
              Log in
            </a>
            <a
              href={APP_URL}
              className="rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-5 py-2.5 text-sm font-bold text-white btn-glow-cyan transition-transform hover:scale-105"
            >
              Get started →
            </a>
          </div>

          {!isAppShell && (
            <button
              type="button"
              className={
                darkHero && !lightHero
                  ? "flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 md:hidden"
                  : "flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-black/5 md:hidden"
              }
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              <svg
                className={`h-5 w-5 ${darkHero && !lightHero ? "text-white" : "text-ink"}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          )}
        </div>

        {open && !isAppShell && (
          <div
            className={`site-container border-t py-4 md:hidden ${
              lightHero || !darkHero
                ? "border-black/8 bg-white dark:border-white/8 dark:bg-surface"
                : "border-white/10 bg-sidebar/95"
            }`}
          >
            {[
              { label: "Home", href: "/#hero" },
              { label: "Features", href: "/#features" },
              { label: "Funding", href: "/funding" },
              { label: "FAQ", href: "/#faq" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`block rounded-xl px-3 py-3 text-sm font-medium ${
                  lightHero || !darkHero ? "text-ink" : "text-white/85"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={LOGIN_URL}
              className={`mt-3 block rounded-full px-4 py-3 text-center text-sm font-semibold ${
                lightHero || !darkHero
                  ? "border border-black/10 text-ink"
                  : "border border-white/20 text-white/90"
              }`}
              onClick={() => setOpen(false)}
            >
              Log in
            </a>
            <a
              href={APP_URL}
              className="mt-2 block rounded-full bg-gradient-to-r from-cyan-bright to-cyan py-3 text-center text-sm font-bold text-white"
              onClick={() => setOpen(false)}
            >
              Get started →
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
