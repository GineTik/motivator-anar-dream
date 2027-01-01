import type { MetadataRoute } from "next";

import { findArticles } from "@/features/articles";
import { DEFAULT_LOCALE, languageAlternates, LOCALES } from "@/shared/lib/i18n/locales";
import { SITE_URL } from "@/shared/lib/site-url";

export const dynamic = "force-dynamic";

const absolute = (path: string) => new URL(path, SITE_URL).href;

/** Every page in every language, each with links to its other languages. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const articles = await findArticles(DEFAULT_LOCALE);
	const pages: { path: string; lastModified?: string }[] = [
		{ path: "/" },
		{ path: "/blog" },
		{ path: "/timer" },
		...articles.map(({ slug, updatedAt }) => ({ path: `/blog/${slug}`, lastModified: updatedAt })),
	];

	return pages.flatMap(({ path, lastModified }) =>
		LOCALES.map((locale) => {
			const { canonical, languages } = languageAlternates(path, locale);
			return {
				url: absolute(canonical),
				lastModified,
				alternates: {
					languages: Object.fromEntries(
						Object.entries(languages).map(([language, href]) => [language, absolute(href)]),
					),
				},
			};
		}),
	);
}
