import { describe, expect, it } from "vitest";

import { localizeHref } from "./locales";

describe("localizeHref", () => {
	it.each([
		["/", "/ru"],
		["/blog", "/ru/blog"],
		["/#process", "/ru#process"],
		["/ru/blog", "/ru/blog"],
		["/en/timer", "/ru/timer"],
		["/rules", "/ru/rules"],
		["#process", "#process"],
		["https://omnethea.com/", "https://omnethea.com/"],
	])("puts %s in Russian at %s", (href, expected) => {
		expect(localizeHref(href, "ru")).toBe(expected);
	});

	it.each([
		["/ru", "/"],
		["/ru/blog", "/blog"],
		["/ru#process", "/#process"],
		["/blog", "/blog"],
	])("puts %s in English at %s", (href, expected) => {
		expect(localizeHref(href, "en")).toBe(expected);
	});
});
