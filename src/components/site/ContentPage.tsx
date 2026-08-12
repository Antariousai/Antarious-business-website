import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SectionEyebrow } from "@/components/SectionEyebrow";

export function SitePageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <ThemeToggle />
    </>
  );
}

export function ContentHero({
  eyebrow,
  title,
  description,
  chips,
  stats,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  chips?: string[];
  stats?: { label: string; value: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-white pb-10 pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] dark:bg-transparent sm:pb-14 sm:pt-28">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-cyan/12 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-28 h-64 w-64 rounded-full bg-pink/10 blur-3xl" />
      <div className="site-container relative">
        <div className="mx-auto max-w-4xl">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
          {chips && chips.length > 0 ? (
            <ul className="mt-6 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-black/8 bg-page px-3 py-1.5 text-xs font-semibold text-ink dark:border-white/10 dark:bg-white/5 dark:text-white"
                >
                  {chip}
                </li>
              ))}
            </ul>
          ) : null}
          {stats && stats.length > 0 ? (
            <dl className="mt-8 grid gap-3 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-black/8 bg-page/80 px-4 py-3 dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-light">{stat.label}</dt>
                  <dd className="mt-1 text-sm font-bold text-ink">{stat.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function OnThisPage({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav
      aria-label="On this page"
      className="border-y border-black/6 bg-page/70 py-4 dark:border-white/8 dark:bg-white/[0.02]"
    >
      <div className="site-container">
        <div className="mx-auto max-w-4xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-light">On this page</p>
          <ol className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {items.map((item, i) => (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-white px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-cyan/30 hover:text-ink dark:border-white/10 dark:bg-white/5 dark:hover:text-white"
                >
                  <span className="text-muted-light">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </nav>
  );
}

export function ContentSection({
  id,
  eyebrow,
  title,
  children,
  tone = "page",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  tone?: "page" | "white";
}) {
  return (
    <section
      id={id}
      className={`site-section scroll-mt-28 ${tone === "white" ? "bg-white dark:bg-transparent" : "bg-page"}`}
    >
      <div className="site-container">
        <div className="mx-auto max-w-4xl">
          {eyebrow ? <SectionEyebrow>{eyebrow}</SectionEyebrow> : null}
          <h2 className={`text-2xl font-extrabold tracking-tight text-ink sm:text-3xl ${eyebrow ? "mt-3" : ""}`}>
            {title}
          </h2>
          <div className="content-prose mt-5">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function ContentCard({ title, body }: { title: string; body: ReactNode }) {
  return (
    <div className="rounded-2xl border border-black/8 bg-white/90 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03] sm:p-6">
      <h3 className="text-base font-bold text-ink sm:text-lg">{title}</h3>
      <div className="mt-2 text-sm leading-relaxed text-muted">{body}</div>
    </div>
  );
}

export function StageList({
  stages,
}: {
  stages: { title: string; body: string }[];
}) {
  return (
    <ol className="mt-6 space-y-3">
      {stages.map((stage, i) => (
        <li
          key={stage.title}
          className="rounded-2xl border border-black/8 bg-white/90 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5"
        >
          <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-bright">
            Stage {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-1 text-base font-bold text-ink">{stage.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{stage.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function RelatedLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <section className="site-section bg-page" aria-labelledby="related-heading">
      <div className="site-container">
        <div className="mx-auto max-w-4xl">
          <SectionEyebrow>Related</SectionEyebrow>
          <h2 id="related-heading" className="mt-3 text-2xl font-extrabold tracking-tight text-ink">
            Keep exploring
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {links.map((link) => {
              const external = link.href.startsWith("http");
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex items-center justify-between rounded-2xl border border-black/8 bg-white px-4 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-cyan/30 dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:hover:border-cyan/40"
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {link.label}
                    <span aria-hidden>→</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
