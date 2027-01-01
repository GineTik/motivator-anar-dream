import type { Locale } from "@/shared/lib/i18n/locales";

const UNITS = {
	en: [
		"", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
		"ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen",
		"sixteen", "seventeen", "eighteen", "nineteen",
	],
	ru: [
		"", "одна", "две", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять",
		"десять", "одиннадцать", "двенадцать", "тринадцать", "четырнадцать", "пятнадцать",
		"шестнадцать", "семнадцать", "восемнадцать", "девятнадцать",
	],
};
const TENS = {
	en: ["", "", "twenty", "thirty"],
	ru: ["", "", "двадцать", "тридцать"],
};
const TENS_SEPARATOR = { en: "-", ru: " " };

const MINUTE_FORMS: Record<Locale, Partial<Record<Intl.LDMLPluralRule, string>>> = {
	en: { one: "minute", other: "minutes" },
	ru: { one: "минута", few: "минуты", many: "минут" },
};
const PLURALS = { en: new Intl.PluralRules("en"), ru: new Intl.PluralRules("ru") };

/** Whether the words around the number take their singular: 1 minute, 21 минута. */
export const isSingular = (minutes: number, locale: Locale) =>
	PLURALS[locale].select(minutes) === "one";

/** The word "minute" in the form that follows the number: 1 минута, 2 минуты, 5 минут. */
export const minuteForm = (minutes: number, locale: Locale) =>
	MINUTE_FORMS[locale][PLURALS[locale].select(minutes)];

/** Spells 1 to 39 minutes: "twenty-two minutes". */
export function minutesInWords(minutes: number, locale: Locale): string {
	const number =
		minutes < 20
			? UNITS[locale][minutes]
			: [TENS[locale][Math.floor(minutes / 10)], UNITS[locale][minutes % 10]]
					.filter(Boolean)
					.join(TENS_SEPARATOR[locale]);
	return `${number} ${minuteForm(minutes, locale)}`;
}
