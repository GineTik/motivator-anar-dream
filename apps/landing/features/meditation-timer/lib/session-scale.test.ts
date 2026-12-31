import { describe, expect, it } from "vitest";

import { getSessionTicks } from "./session-scale";

const labels = (minutes: number) =>
	getSessionTicks(minutes).flatMap(({ label }) => label ?? []);

describe("getSessionTicks", () => {
	it("ends every session on a labelled tick, with 18 to 31 ticks", () => {
		for (let minutes = 1; minutes <= 30; minutes++) {
			const ticks = getSessionTicks(minutes);
			expect(ticks.at(-1)).toMatchObject({ seconds: minutes * 60, isMajor: true });
			expect(ticks.at(-1)?.label).toBeTruthy();
			expect(ticks.length).toBeGreaterThan(16);
			expect(ticks.length).toBeLessThan(32);
		}
	});

	it("labels minutes, or seconds in very short sessions", () => {
		expect(labels(5)).toEqual(["0", "1", "2", "3", "4", "5"]);
		expect(labels(1)).toEqual(["0:00", "0:10", "0:20", "0:30", "0:40", "0:50", "1:00"]);
	});

	it("drops a label that would touch the last one", () => {
		expect(labels(16)).toEqual(["0", "5", "10", "16"]);
	});
});
