import { getPayload } from "payload";

import config from "@/payload.config";
import type { Locale } from "@/shared/lib/i18n/locales";

interface SeoTexts {
	title: string;
	description: string;
}

/** The texts from the admin panel; an empty field keeps the default one of the same language. */
export async function findSeoTexts(
	page: "blog" | "timer",
	locale: Locale,
	defaults: SeoTexts,
): Promise<SeoTexts> {
	const payload = await getPayload({ config });
	const seo = await payload.findGlobal({ slug: "seo", locale, fallbackLocale: false });
	return {
		title: seo[page]?.title || defaults.title,
		description: seo[page]?.description || defaults.description,
	};
}
