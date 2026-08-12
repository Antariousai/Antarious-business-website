import source from "@/data/helpCentreSource.json";

export type HelpCategoryId = keyof typeof source.CATEGORIES;
export type HelpRoleId = keyof typeof source.ROLES;
export type HelpJourneyId = keyof typeof source.JOURNEYS;

export type HelpArticle = {
  slug: string;
  title: string;
  category: HelpCategoryId;
  roles: HelpRoleId[];
  journey: HelpJourneyId;
  summary: string;
  body: string[];
  bullets: string[];
  related: string[];
};

export type DiagOption = {
  label: string;
  icon: string;
  next?: string;
  result?: string;
};

export type DiagNode = {
  q: string;
  options: DiagOption[];
};

export const helpCategories = source.CATEGORIES as Record<
  HelpCategoryId,
  { name: string; color: string; tint: string; icon: string; desc: string }
>;

export const helpRoles = source.ROLES as Record<HelpRoleId, { name: string; color: string }>;

export const helpJourneys = source.JOURNEYS as Record<HelpJourneyId, { name: string }>;

export const helpArticles = source.ARTICLES as HelpArticle[];

export const helpDiagTree = source.TREE as DiagNode;

export const helpDiagSubtrees = source.SUBTREES as Record<string, DiagNode>;

export function getHelpArticle(slug: string): HelpArticle | undefined {
  return helpArticles.find((a) => a.slug === slug);
}

export function filterHelpArticles(opts: {
  category?: HelpCategoryId | null;
  roles?: HelpRoleId[];
  journey?: HelpJourneyId | null;
  query?: string;
}): HelpArticle[] {
  const q = opts.query?.trim().toLowerCase() ?? "";
  const roleSet = opts.roles && opts.roles.length > 0 ? new Set(opts.roles) : null;

  return helpArticles.filter((article) => {
    if (opts.category && article.category !== opts.category) return false;
    if (opts.journey && article.journey !== opts.journey) return false;
    if (roleSet && !article.roles.some((r) => roleSet.has(r))) return false;
    if (!q) return true;
    const hay = [
      article.title,
      article.summary,
      article.body.join(" "),
      article.bullets.join(" "),
      helpCategories[article.category]?.name ?? "",
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}
