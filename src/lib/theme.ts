export const THEME_STORAGE_KEY = "antarious-theme";

export type Theme = "light" | "dark";

export function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function getStoredTheme(): Theme | null {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "light" || stored === "dark" ? stored : null;
}

export function getResolvedTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme();
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
  root.style.colorScheme = theme;
  root.dataset.theme = theme;
}

/** Inline script — runs before paint to avoid theme flash */
export const THEME_INIT_SCRIPT = `(function(){try{var k="antarious-theme",s=localStorage.getItem(k),d=s==="dark"||(s!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches),r=document.documentElement;if(d){r.classList.add("dark");r.classList.remove("light");r.style.colorScheme="dark";r.dataset.theme="dark";}else{r.classList.add("light");r.classList.remove("dark");r.style.colorScheme="light";r.dataset.theme="light";}}catch(e){}})();`;
