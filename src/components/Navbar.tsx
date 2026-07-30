"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { APP_URL } from "@/data/demo";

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
  const [onHero, setOnHero] = useState(false);
  const [heroTheme, setHeroTheme] = useState<"vibrant" | "dark">("dark");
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

  const lightHero = onHero && heroTheme === "vibrant";
  const darkHero = onHero && heroTheme === "dark";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-300 ${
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
          className={`absolute inset-0 transition-all duration-300 ${
            scrolled ? "nav-hero-light-scrolled" : "nav-hero-light"
          }`}
          aria-hidden
        />
      )}
      {darkHero && (
        <div
          className={`absolute inset-0 transition-all duration-300 ${
            scrolled
              ? "freya-gradient-surface-scrolled shadow-lg shadow-black/15 nav-hero-scrolled"
              : "freya-gradient-surface nav-hero"
          }`}
          aria-hidden
        />
      )}
      <div className="relative">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center">
            <Logo variant={darkHero ? "light" : "dark"} height={22} />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {[
              { label: "Features", href: "/#features" },
              { label: "Why Antarious", href: "/#why" },
              { label: "Funding", href: "/funding" },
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

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={APP_URL}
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

          <button
            type="button"
            className={
              darkHero
                ? "flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 md:hidden"
                : "flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-black/5 md:hidden"
            }
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <svg
              className={`h-5 w-5 ${darkHero ? "text-white" : "text-ink"}`}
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
        </div>

        {open && (
          <div
            className={`border-t px-5 py-4 md:hidden ${
              darkHero ? "border-white/10 bg-sidebar/95" : "border-black/8 bg-page"
            }`}
          >
            {[
              { label: "Features", href: "/#features" },
              { label: "Why Antarious", href: "/#why" },
              { label: "Funding", href: "/funding" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`block rounded-xl px-3 py-2.5 text-sm font-medium ${
                  darkHero ? "text-white/85" : "text-ink"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={APP_URL}
              className="mt-3 block rounded-full bg-gradient-to-r from-cyan-bright to-cyan py-3 text-center text-sm font-bold text-white"
            >
              Get started →
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
