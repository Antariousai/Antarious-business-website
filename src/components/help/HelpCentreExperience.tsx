"use client";

import { useMemo, useState } from "react";
import {
  filterHelpArticles,
  getHelpArticle,
  helpArticles,
  helpCategories,
  helpDiagSubtrees,
  helpDiagTree,
  helpJourneys,
  helpRoles,
  type HelpArticle,
  type HelpCategoryId,
  type HelpJourneyId,
  type HelpRoleId,
} from "@/data/helpCentre";
import { APP_URL } from "@/data/demo";

export function HelpCentreExperience() {
  const [diagState, setDiagState] = useState<"root" | string>("root");
  const [diagPath, setDiagPath] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<HelpCategoryId | null>(null);
  const [selectedRoles, setSelectedRoles] = useState<HelpRoleId[]>([]);
  const [journey, setJourney] = useState<HelpJourneyId | null>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      filterHelpArticles({
        category,
        roles: selectedRoles,
        journey,
        query,
      }),
    [category, selectedRoles, journey, query],
  );

  const active = activeSlug ? getHelpArticle(activeSlug) ?? null : null;

  const diagNode =
    diagState === "root" ? helpDiagTree : helpDiagSubtrees[diagState] ?? helpDiagTree;

  function resetDiag() {
    setDiagState("root");
    setDiagPath([]);
  }

  function pickDiag(option: { label: string; next?: string; result?: string }) {
    setDiagPath((p) => [...p, option.label]);
    if (option.result) {
      setActiveSlug(option.result);
      setCategory(null);
      setQuery("");
      return;
    }
    if (option.next) setDiagState(option.next);
  }

  function toggleRole(id: HelpRoleId) {
    setSelectedRoles((prev) => (prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]));
  }

  function clearAll() {
    setCategory(null);
    setSelectedRoles([]);
    setJourney(null);
    setQuery("");
    setActiveSlug(null);
    resetDiag();
  }

  const categoryEntries = Object.entries(helpCategories) as [
    HelpCategoryId,
    (typeof helpCategories)[HelpCategoryId],
  ][];
  const roleEntries = Object.entries(helpRoles) as [HelpRoleId, (typeof helpRoles)[HelpRoleId]][];
  const journeyEntries = Object.entries(helpJourneys) as [
    HelpJourneyId,
    (typeof helpJourneys)[HelpJourneyId],
  ][];

  return (
    <div className="space-y-12">
      {/* Diagnostic */}
      <section className="rounded-3xl border border-black/8 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-bright">Diagnostic</p>
          <button
            type="button"
            onClick={resetDiag}
            className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-cyan/30 hover:text-ink dark:border-white/12 dark:hover:text-white"
          >
            ↺ Restart
          </button>
        </div>
        <h2 className="mt-2 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{diagNode.q}</h2>
        <p className="mt-1 text-sm text-muted">
          Three quick questions. We&apos;ll route you to the right answer — and surface the full article
          inline.
        </p>

        {diagPath.length > 0 ? (
          <ol className="mt-4 flex flex-wrap gap-2">
            {diagPath.map((crumb, i) => (
              <li
                key={`${i}-${crumb}`}
                className="rounded-full border border-black/8 bg-page px-3 py-1 text-xs font-semibold text-muted dark:border-white/10 dark:bg-white/5"
              >
                {crumb}
              </li>
            ))}
          </ol>
        ) : null}

        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {diagNode.options.map((option) => (
            <button
              key={option.label}
              type="button"
              onClick={() => pickDiag(option)}
              className="flex items-start gap-3 rounded-2xl border border-black/8 bg-page/80 px-4 py-3.5 text-left transition-colors hover:border-cyan/35 hover:bg-cyan/5 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <span className="mt-0.5 text-base" aria-hidden>
                {option.icon}
              </span>
              <span className="text-sm font-semibold text-ink">{option.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Search */}
      <section>
        <label className="block">
          <span className="sr-only">Search articles</span>
          <div className="flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-white/[0.04] sm:px-4">
            <span className="text-muted-light" aria-hidden>
              ⌕
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveSlug(null);
              }}
              placeholder="Search — try 'pending', 'Home', 'invoice', or 'Instagram'…"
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
      </section>

      {/* Browse categories */}
      <section>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-light">Browse by category</p>
        <h2 className="mt-1 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
          Eight rooms for running Freya
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Articles match what Antarious AI actually is — Home, Posts, Messages, Customers, Money, approvals,
          trust, and your account — not enterprise theatre.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categoryEntries.map(([id, cat]) => {
            const selected = category === id;
            const count = helpArticles.filter((a) => a.category === id).length;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setCategory(selected ? null : id);
                  setActiveSlug(null);
                }}
                className={`rounded-2xl border px-4 py-4 text-left transition-colors ${
                  selected
                    ? "border-cyan/40 bg-cyan/10"
                    : "border-black/8 bg-white hover:border-cyan/30 dark:border-white/10 dark:bg-white/[0.03]"
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-bright">
                    {cat.icon}
                  </span>
                  <span className="text-[11px] font-semibold text-muted-light">{count}</span>
                </span>
                <span className="mt-2 block text-sm font-bold text-ink">{cat.name}</span>
                <span className="mt-1 block text-xs leading-snug text-muted">{cat.desc}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filters */}
      <section>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-light">Refine the library</p>
        <h2 className="mt-1 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
          Filter by role and journey
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Stack filters to narrow the library to articles that match your role and where you are in the
          journey.
        </p>

        <div className="mt-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-light">Role</span>
            {roleEntries.map(([id, role]) => {
              const on = selectedRoles.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleRole(id)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    on
                      ? "border-cyan/40 bg-cyan/15 text-ink"
                      : "border-black/8 bg-white text-muted hover:border-cyan/30 dark:border-white/10 dark:bg-white/5"
                  }`}
                >
                  {role.name}
                </button>
              );
            })}
            {selectedRoles.length > 0 ? (
              <button
                type="button"
                onClick={() => setSelectedRoles([])}
                className="text-xs font-semibold text-muted hover:text-ink dark:hover:text-white"
              >
                Clear roles
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-light">Journey</span>
            {journeyEntries.map(([id, item]) => {
              const on = journey === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setJourney(on ? null : id)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    on
                      ? "border-cyan/40 bg-cyan/15 text-ink"
                      : "border-black/8 bg-white text-muted hover:border-cyan/30 dark:border-white/10 dark:bg-white/5"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
            {journey ? (
              <button
                type="button"
                onClick={() => setJourney(null)}
                className="text-xs font-semibold text-muted hover:text-ink dark:hover:text-white"
              >
                Clear journey
              </button>
            ) : null}
            <p className="ml-auto text-sm text-muted">
              <strong className="text-ink">{filtered.length}</strong> articles match
            </p>
          </div>
        </div>
      </section>

      {/* Library */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-light">Library</p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
              {category ? helpCategories[category].name : "All articles"}
            </h2>
          </div>
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-semibold text-muted transition-colors hover:text-ink dark:hover:text-white"
          >
            ↺ Reset all filters
          </button>
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {filtered.map((article) => (
            <li key={article.slug}>
              <button
                type="button"
                onClick={() => setActiveSlug(article.slug)}
                className={`h-full w-full rounded-2xl border px-4 py-4 text-left transition-colors ${
                  activeSlug === article.slug
                    ? "border-cyan/40 bg-cyan/10"
                    : "border-black/8 bg-white hover:border-cyan/30 dark:border-white/10 dark:bg-white/[0.03]"
                }`}
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-bright">
                  {helpCategories[article.category].name}
                </span>
                <span className="mt-1 block text-sm font-bold text-ink">{article.title}</span>
                <span className="mt-1 block text-xs leading-snug text-muted">{article.summary}</span>
              </button>
            </li>
          ))}
        </ul>

        {filtered.length === 0 ? (
          <p className="mt-6 rounded-2xl border border-dashed border-black/10 px-4 py-8 text-center text-sm text-muted dark:border-white/12">
            No articles match. Reset filters or try a broader search.
          </p>
        ) : null}
      </section>

      {/* Full article */}
      {active ? (
        <ArticleModal
          article={active}
          onClose={() => setActiveSlug(null)}
          onOpenRelated={(slug) => setActiveSlug(slug)}
        />
      ) : null}

      <div className="border-t border-black/6 pt-6 text-center dark:border-white/8">
        <p className="text-sm text-muted">Still stuck?</p>
        <div className="mt-3 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
          <a
            href="mailto:support@antarious.com"
            className="text-sm font-semibold text-cyan-bright hover:underline"
          >
            Email support@antarious.com
          </a>
          <span className="hidden text-muted-light sm:inline">·</span>
          <a href={APP_URL} className="text-sm font-semibold text-ink hover:underline dark:text-white">
            Open Antarious AI
          </a>
        </div>
      </div>
    </div>
  );
}

function ArticleModal({
  article,
  onClose,
  onOpenRelated,
}: {
  article: HelpArticle;
  onClose: () => void;
  onOpenRelated: (slug: string) => void;
}) {
  const cat = helpCategories[article.category];
  const related = article.related
    .map((slug) => getHelpArticle(slug))
    .filter((a): a is HelpArticle => Boolean(a));

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto bg-ink/50 px-3 py-4 backdrop-blur-[2px] sm:items-center sm:px-6 sm:py-8"
      style={{ paddingTop: "max(1rem, env(safe-area-inset-top, 0px))" }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-article-title"
      onClick={onClose}
    >
      <article
        className="my-auto flex max-h-[min(90vh,900px)] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex shrink-0 items-start justify-between gap-3 border-b border-black/6 bg-white px-5 py-4 dark:border-white/8 dark:bg-surface sm:px-8 sm:py-5">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-bright">{cat.name}</p>
            <h3 id="help-article-title" className="mt-1 text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
              {article.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full border border-black/10 px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink dark:border-white/12 dark:hover:text-white"
          >
            Close
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-6">
          <p className="text-sm leading-relaxed text-muted sm:text-base">{article.summary}</p>

          <div className="mt-6 space-y-4">
            {article.body.map((para) => (
              <p key={para.slice(0, 48)} className="text-sm leading-relaxed text-ink sm:text-[0.9375rem]">
                {para}
              </p>
            ))}
          </div>

          {article.bullets.length > 0 ? (
            <div className="mt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-light">Key points</h4>
              <ul className="mt-3 space-y-2">
                {article.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-ink">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-bright" aria-hidden />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-2 text-xs text-muted">
            <span className="rounded-full border border-black/8 px-2.5 py-1 dark:border-white/10">
              {helpJourneys[article.journey].name}
            </span>
            {article.roles.map((role) => (
              <span key={role} className="rounded-full border border-black/8 px-2.5 py-1 dark:border-white/10">
                {helpRoles[role].name}
              </span>
            ))}
          </div>

          {related.length > 0 ? (
            <div className="mt-8 border-t border-black/6 pt-5 dark:border-white/8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-light">Related articles</h4>
              <ul className="mt-3 space-y-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => onOpenRelated(item.slug)}
                      className="text-sm font-semibold text-cyan-bright hover:underline"
                    >
                      {item.title} →
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </article>
    </div>
  );
}
