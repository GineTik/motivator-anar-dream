/** Every text on the site exists in each of these; the first one has no prefix in its addresses. */
export const LOCALES = ["en", "ru"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = LOCALES[0];

export const isLocale = (value: string): value is Locale =>
	(LOCALES as readonly string[]).includes(value);

const PREFIX = new RegExp(`^/(${LOCALES.join("|")})(?=[/#?]|$)`);

/** The address of a page of this site in the given language: "/blog" is "/ru/blog" in Russian. */
export function localizeHref(href: string, locale: Locale): string {
	if (!href.startsWith("/")) return href;

	const rest = href.replace(PREFIX, "");
	const path = rest.startsWith("/") ? rest : `/${rest}`;
	if (locale === DEFAULT_LOCALE) return path;
	return `/${locale}${path.replace(/^\/(?=[#?]|$)/, "")}`;
}

/** Tells search engines where the same page is in the other languages. */
export const languageAlternates = (
	path: string,
	locale: Locale,
): { canonical: string; languages: Record<string, string> } => ({
	canonical: localizeHref(path, locale),
	languages: Object.fromEntries([
		...LOCALES.map((other) => [other, localizeHref(path, other)]),
		["x-default", localizeHref(path, DEFAULT_LOCALE)],
	]),
});
