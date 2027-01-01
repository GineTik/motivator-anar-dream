import { describe, expect, it } from "vitest";

import { localizePartnerHref } from "./partner-href";

describe("localizePartnerHref", () => {
	it.each([
		["https://omnethea.com/prilozhenie", "en", "https://omnethea.com/en/app"],
		["https://omnethea.com/en/practices", "ru", "https://omnethea.com/praktiki"],
		["https://omnethea.com/en/istina?ref=a1", "ru", "https://omnethea.com/istina?ref=a1"],
		["https://omnethea.com/en/istina", "en", "https://omnethea.com/en/istina"],
		["https://omnethea.com/free/1", "en", "https://omnethea.com/free/1"],
		["https://omnethea.com.example.org/istina", "en", "https://omnethea.com.example.org/istina"],
		["/blog", "ru", "/blog"],
	] as const)("leads %s in %s to %s", (href, locale, expected) => {
		expect(localizePartnerHref(href, locale)).toBe(expected);
	});
});
