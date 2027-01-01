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
	])("spells %i in Russian", (minutes, words) => {
		expect(minutesInWords(minutes, "ru")).toBe(words);
	});

	it.each([
		[1, "one minute"],
		[2, "two minutes"],
		[20, "twenty minutes"],
		[21, "twenty-one minutes"],
	])("spells %i in English", (minutes, words) => {
		expect(minutesInWords(minutes, "en")).toBe(words);
	});
});
