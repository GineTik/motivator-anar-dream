import { getPayload } from "payload";

import config from "@/payload.config";
import type { Locale } from "./i18n/locales";

export async function findBlogPage(locale: Locale) {
	const payload = await getPayload({ config });
	const { day1, day2, day3, day4, day5, timer, book } = await payload.findGlobal({
		slug: "blog-page",
		locale,
		fallbackLocale: false,
	});
	return { lessons: [day1, day2, day3, day4, day5], timer, book };
}
