import { formatTime } from "./format-time";

/** Seconds between ticks and between labels, so any session shows 18 to 30 ticks. */
const SCALES = [
	{ upToMinutes: 1, tick: 2, label: 10 },
	{ upToMinutes: 2, tick: 5, label: 30 },
	{ upToMinutes: 5, tick: 10, label: 60 },
	{ upToMinutes: 10, tick: 20, label: 120 },
	{ upToMinutes: 15, tick: 30, label: 300 },
	{ upToMinutes: Infinity, tick: 60, label: 300 },
];
const MIN_LABEL_GAP = 0.08;

export interface SessionTick {
	seconds: number;
	isMajor: boolean;
	label: string | null;
}

export function getSessionTicks(minutes: number): SessionTick[] {
	const total = minutes * 60;
	const scale = SCALES.find(({ upToMinutes }) => minutes <= upToMinutes)!;

	return Array.from({ length: total / scale.tick + 1 }, (_, index) => {
		const seconds = index * scale.tick;
		const isEnd = seconds === total;
		const isMajor = isEnd || seconds % scale.label === 0;
		const hasLabel = isEnd || (isMajor && (total - seconds) / total > MIN_LABEL_GAP);
		const text = scale.label < 60 ? formatTime(seconds) : String(seconds / 60);
		return { seconds, isMajor, label: hasLabel ? text : null };
	});
}
