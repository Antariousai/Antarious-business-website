"use client";

import { useMemo, useState } from "react";
import { ContentSection, OnThisPage } from "@/components/site/ContentPage";
import { faqOnThisPage, faqSections } from "@/data/comprehensiveFaq";
import { APP_URL } from "@/data/demo";

export function ComprehensiveFaqClient() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faqSections;

    return faqSections
      .map((section) => ({
        ...section,
        items: section.items.filter(
          (item) =>
            item.q.toLowerCase().includes(q) ||
            item.a.toLowerCase().includes(q) ||
            section.title.toLowerCase().includes(q),
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [query]);

  const matchCount = filtered.reduce((n, s) => n + s.items.length, 0);
  const navItems = query.trim()
    ? filtered.map((s) => ({ id: s.id, label: faqOnThisPage.find((n) => n.id === s.id)?.label ?? s.title }))
    : faqOnThisPage;

  return (
    <>
      <section className="border-y border-black/6 bg-page/70 py-5 dark:border-white/8 dark:bg-white/[0.02]">
        <div className="site-container">
          <div className="mx-auto max-w-4xl">
            <label className="block">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-light">
                Search FAQ
              </span>
              <div className="mt-2 flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                <span className="text-muted-light" aria-hidden>
                  ⌕
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions — approval, audit, pricing, Freya…"
                  className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted-light"
                />
                {query.trim() ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="shrink-0 text-xs font-semibold text-muted hover:text-ink dark:hover:text-white"
                  >
                    Clear
                  </button>
                ) : null}
              </div>
            </label>
            {query.trim() ? (
              <p className="mt-2 text-sm text-muted">
                <span className="font-bold text-ink">{matchCount}</span> question
                {matchCount === 1 ? "" : "s"} match “{query.trim()}”
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {navItems.length > 0 ? <OnThisPage items={navItems} /> : null}

      {filtered.length === 0 ? (
        <ContentSection eyebrow="No matches" title="Nothing matched that search" tone="white">
          <p>
            Try a shorter keyword (approval, money, roles, Freya) or clear search to browse all sections.
            Operational how-tos live in the Help Centre.
          </p>
          <a
            href="/resources/help-center"
            className="mt-4 inline-flex text-sm font-semibold text-cyan-bright hover:underline"
          >
            Open Help Centre →
          </a>
        </ContentSection>
      ) : (
        filtered.map((section, index) => (
          <ContentSection
            key={section.id}
            id={section.id}
            eyebrow={section.eyebrow}
            title={section.title}
            tone={index % 2 === 0 ? "white" : "page"}
          >
            {section.items.map((item) => (
              <div key={item.q} className="faq-item">
                <h3 className="text-base font-bold text-ink sm:text-lg">{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </ContentSection>
        ))
      )}

      <ContentSection eyebrow="Next" title="Still need a human?" tone="white">
        <p>
          If your question is not answered above, use the Help Centre for operational blockers, Documentation
          for foundations, or contact the team for commercial and security reviews.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="/company/contact"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-bright to-cyan px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
          >
            Contact us →
          </a>
          <a
            href={APP_URL}
            className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-page dark:border-white/12 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            Open Antarious AI
          </a>
        </div>
      </ContentSection>
    </>
  );
}
