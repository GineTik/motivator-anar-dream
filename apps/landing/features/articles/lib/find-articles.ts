import { getPayload } from "payload";

import config from "@/payload.config";
import type { Locale } from "@/shared/lib/i18n/locales";

/** Published articles in the order of the free days. */
export async function findArticles(locale: Locale) {
	const payload = await getPayload({ config });
	const { docs } = await payload.find({
		collection: "articles",
		where: { _status: { equals: "published" } },
		sort: ["day", "createdAt"],
		pagination: false,
		locale,
	});
	return docs;
}

export async function findArticle(slug: string, locale: Locale) {
	const payload = await getPayload({ config });
	const { docs } = await payload.find({
		collection: "articles",
		where: { slug: { equals: slug }, _status: { equals: "published" } },
		limit: 1,
		locale,
	});
	return docs[0];
}
