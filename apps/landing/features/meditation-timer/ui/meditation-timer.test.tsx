import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LocaleProvider } from "@/shared/lib/i18n/use-locale";

import { MeditationTimer } from "./meditation-timer";

interface FakeSource {
	buffer: string | null;
	start: ReturnType<typeof vi.fn>;
	stop: ReturnType<typeof vi.fn>;
}

const audio = { currentTime: 0, sources: [] as FakeSource[], volumes: [] as number[] };

const createParam = (log?: number[]) => ({
	value: 1,
	setTargetAtTime: (target: number) => log?.push(target),
	cancelScheduledValues: () => {},
});

class FakeAudioContext {
	private gains = 0;
	destination = {};
	get currentTime() {
		return audio.currentTime;
	}
	resume = async () => {};
	close = async () => {};
	/** Files stand in for their own decoded sound, so a source's buffer is its address. */
	decodeAudioData = async (data: string) => data;
	createGain = () => ({
		gain: createParam(this.gains++ === 0 ? audio.volumes : undefined),
		connect: (next: unknown) => next,
	});
	createBufferSource = () => {
		const source = {
			buffer: null,
			start: vi.fn(),
			stop: vi.fn(),
			connect: (next: unknown) => next,
		};
		audio.sources.push(source);
		return source;
	};
}

class FakeIntersectionObserver {
	observe = () => {};
	disconnect = () => {};
}

const choose = (minutes: number) =>
	fireEvent.change(screen.getByRole("slider", { name: "Минуты" }), {
		target: { value: String(minutes) },
	});

const loadSounds = () => act(() => vi.advanceTimersByTimeAsync(0));

const press = async (name: string) => {
	fireEvent.click(screen.getByRole("button", { name }));
	await loadSounds();
};

const pick = async (name: string) => {
	fireEvent.click(screen.getByRole("combobox", { name: "Звук" }));
	fireEvent.click(screen.getByRole("option", { name }));
	await loadSounds();
};

const pass = (seconds: number, audioSeconds = seconds) =>
	act(async () => {
		audio.currentTime += audioSeconds;
		await vi.advanceTimersByTimeAsync(seconds * 1000);
	});

const playing = (file: string) =>
	audio.sources.filter(({ buffer }) => buffer === `/sounds/${file}.mp3`);

const bellTimes = () => playing("bowl").map(({ start }) => start.mock.calls[0][0]);

describe("MeditationTimer", () => {
	beforeEach(() => {
		vi.useFakeTimers();
		vi.stubGlobal("AudioContext", FakeAudioContext);
		vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
		vi.stubGlobal("fetch", async (url: string) => ({
			ok: true,
			arrayBuffer: async () => url,
		}));
		audio.currentTime = 0;
		audio.sources = [];
		audio.volumes = [];
		render(<MeditationTimer />, {
			wrapper: ({ children }) => <LocaleProvider locale="ru">{children}</LocaleProvider>,
		});
	});

	afterEach(() => {
		cleanup();
		vi.useRealTimers();
		vi.unstubAllGlobals();
	});

	it("counts down and rings once at the start and twice at the end", async () => {
		choose(1);
		await press("Начать");
		expect(bellTimes()).toEqual([0, 60, 64]);

		await pass(15);
		expect(screen.getByRole("timer").textContent).toBe("0:45");

		await pass(45);
		expect(screen.getByRole("button", { name: "Ещё раз" })).toBeTruthy();
		expect(bellTimes()).toHaveLength(3);
	});

	it("rings right away when the audio clock was paused by a locked phone", async () => {
		choose(1);
		await press("Начать");
		await pass(60, 10);
		expect(bellTimes().slice(3)).toEqual([10, 14]);
	});

	it("silences everything and resets the time on stop", async () => {
		await pick("Дождь");
		await press("Начать");
		await pass(30);
		await press("Стоп");

		audio.sources.forEach(({ stop }) => expect(stop).toHaveBeenCalled());
		expect(screen.getByRole("timer").textContent).toBe("4:30");
		await pass(1);
		expect(screen.getByRole("timer").textContent).toBe("5:00");
	});

	it("plays the chosen sound until the session ends", async () => {
		await pick("Птицы");
		expect(playing("birds")).toHaveLength(1);
		expect(playing("bowl")).toHaveLength(0);

		await press("Начать");
		expect(playing("birds")[1].stop.mock.calls[0][0]).toBeGreaterThan(300);

		await pick("Море");
		expect(playing("ocean")).toHaveLength(1);
		expect(playing("birds")[1].stop).toHaveBeenCalledTimes(2);
		expect(bellTimes()).toEqual([0, 300, 304]);
	});

	it("chooses a sound from the keyboard, and Escape keeps the current one", async () => {
		const select = screen.getByRole("combobox", { name: "Звук" });
		fireEvent.keyDown(select, { key: "ArrowDown" });
		fireEvent.keyDown(select, { key: "ArrowDown" });
		fireEvent.click(select);
		await loadSounds();
		expect(select.textContent).toBe("Птицы");
		expect(playing("birds")).toHaveLength(1);

		fireEvent.keyDown(select, { key: "ArrowDown" });
		fireEvent.keyDown(select, { key: "End" });
		fireEvent.keyDown(select, { key: "Escape" });
		expect(select.getAttribute("aria-expanded")).toBe("false");
		expect(select.textContent).toBe("Птицы");
	});

	it("silences the bells too when no sound is chosen", async () => {
		await pick("Без звука");
		await press("Начать");
		expect(audio.volumes.at(-1)).toBe(0);
		await pick("Птицы");
		expect(audio.volumes.at(-1)).toBe(1);
	});

	it("follows the chosen minutes in the time, the heading and the last bell", () => {
		choose(22);
		expect(screen.getByRole("timer").textContent).toBe("22:00");
		expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
			"Как проходят двадцать две минуты",
		);
		expect(screen.getByText("22:00", { selector: "time" })).toBeTruthy();

		choose(1);
		expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
			"Как проходит одна минута",
		);
	});

	it("hides the minutes slider while the timer runs", async () => {
		await press("Начать");
		expect(screen.queryByRole("slider")).toBeNull();
		await press("Стоп");
		expect(screen.getByRole("slider")).toBeTruthy();
	});
});
