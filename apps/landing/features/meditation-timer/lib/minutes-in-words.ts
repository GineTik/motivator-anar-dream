const UNITS = [
	"", "одна", "две", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять",
	"десять", "одиннадцать", "двенадцать", "тринадцать", "четырнадцать", "пятнадцать",
	"шестнадцать", "семнадцать", "восемнадцать", "девятнадцать",
];
const TENS = ["", "", "двадцать", "тридцать"];

const MINUTE_FORMS: Partial<Record<Intl.LDMLPluralRule, string>> = {
	one: "минута",
	few: "минуты",
	many: "минут",
};
const plural = new Intl.PluralRules("ru");

/** The word "minute" in the form that follows the number: 1 минута, 2 минуты, 5 минут. */
export function minuteForm(minutes: number): string {
	return MINUTE_FORMS[plural.select(minutes)] ?? "минут";
}

/** Spells 1 to 39 minutes: "двадцать две минуты". */
export function minutesInWords(minutes: number): string {
	const number =
		minutes < 20
			? UNITS[minutes]
			: [TENS[Math.floor(minutes / 10)], UNITS[minutes % 10]].filter(Boolean).join(" ");
	return `${number} ${minuteForm(minutes)}`;
}
