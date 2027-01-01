import type { Metadata } from "next";

import { languageAlternates, localizeHref, type Locale } from "@/shared/lib/i18n/locales";

interface PageMetadataInput {
	title: string;
	description?: string;
	/** Address of the page without a language. */
	path: string;
	locale: Locale;
	/** Shown when somebody shares the link; 1200 × 630. */
	image?: string;
	type?: "website" | "article";
}

/** What search engines and social networks read about a page. */
export const pageMetadata = ({
	title,
	description,
	path,
	locale,
	image,
	type = "website",
}: PageMetadataInput): Metadata => ({
	title,
	description,
	alternates: languageAlternates(path, locale),
	openGraph: {
		title,
		description,
		type,
		locale,
		siteName: "Anar Dreams",
		url: localizeHref(path, locale),
		images: image ? [image] : [],
	},
});
