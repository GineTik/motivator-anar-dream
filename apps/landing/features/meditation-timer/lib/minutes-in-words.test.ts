import { describe, expect, it } from "vitest";

import { minutesInWords } from "./minutes-in-words";

describe("minutesInWords", () => {
	it.each([
		[1, "одна минута"],
		[2, "две минуты"],
		[5, "пять минут"],
		[11, "одиннадцать минут"],
		[21, "двадцать одна минута"],
		[24, "двадцать четыре минуты"],
		[30, "тридцать минут"],
	])("spells %i", (minutes, words) => {
		expect(minutesInWords(minutes)).toBe(words);
	});
});
