/** Slug utilities. All internal identifiers are predictable kebab-case. */

/** Convert an arbitrary string to a kebab-case slug. */
export function kebabCase(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Internal slug for a company (derived from its display name). */
export function companySlug(name: string): string {
  return kebabCase(name);
}

/** Internal slug for a question (derived from its title, not the LeetCode slug). */
export function questionSlug(title: string): string {
  return kebabCase(title);
}

/** Internal slug for a topic. */
export function topicSlug(name: string): string {
  return kebabCase(name);
}

/** Internal slug for a pattern. */
export function patternSlug(name: string): string {
  return kebabCase(name);
}

/** Internal slug for a system-design theme. */
export function systemDesignSlug(title: string): string {
  return kebabCase(title);
}

/** Internal slug for a behavioral theme. */
export function behavioralSlug(theme: string): string {
  return kebabCase(theme);
}

/** External LeetCode problem URL, or undefined when no slug is present. */
export function leetcodeUrl(slug: string | undefined | null): string | undefined {
  const trimmed = (slug ?? "").trim();
  return trimmed ? `https://leetcode.com/problems/${trimmed}/` : undefined;
}
