import { describe, expect, it } from "vitest";
import { applyChange, type Change } from "./apply-change";

const makePage = () => ({
	title: "Home",
	blocks: [
		{ id: "a1", heading: "First", links: [{ id: "l1", label: "One" }] },
		{ id: "b2", heading: "Second", links: [] },
	],
});

const change = (input: Change) => {
	const page = makePage();
	applyChange(page, input);
	return page;
};

describe("applyChange", () => {
	it("replaces a nested value and keeps everything else", () => {
		const expected = makePage();
		expected.blocks[0].links[0].label = "Uno";

		expect(change({ op: "replace", path: "/blocks/a1/links/l1/label", value: "Uno" })).toEqual(
			expected,
		);
		expect(change({ op: "replace", path: "/blocks/0/links/0/label", value: "Uno" })).toEqual(
			expected,
		);
	});

	it("inserts, appends and removes array rows", () => {
		const row = { id: "c3" };

		expect(change({ op: "add", path: "/blocks/b2", value: row }).blocks.map(({ id }) => id)).toEqual(
			["a1", "c3", "b2"],
		);
		expect(change({ op: "add", path: "/blocks/-", value: row }).blocks.map(({ id }) => id)).toEqual(
			["a1", "b2", "c3"],
		);
		expect(change({ op: "remove", path: "/blocks/a1" }).blocks.map(({ id }) => id)).toEqual(["b2"]);
	});

	it.each([
		"/headng",
		"/blocks/9/heading",
		"/blocks/9",
		"/blocks/-",
		"/blocks/unknown/heading",
		"/__proto__/polluted",
		"/",
	])("rejects the unknown path %s", (path) => {
		expect(() => change({ op: "replace", path, value: "x" })).toThrow("Path not found");
	});
});
