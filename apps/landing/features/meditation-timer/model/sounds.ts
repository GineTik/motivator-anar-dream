export const BOWL_URL = "/sounds/bowl.mp3";

export interface Sound {
	id: string;
	label: string;
	/** What plays between the bells; null for nothing. */
	url: string | null;
	/** Turns off the bells as well. */
	isSilent?: boolean;
}

export const SOUNDS: Sound[] = [
	{ id: "bowl", label: "Только чаша", url: null },
	{ id: "birds", label: "Птицы", url: "/sounds/birds.mp3" },
	{ id: "stream", label: "Ручей", url: "/sounds/stream.mp3" },
	{ id: "drops", label: "Капли", url: "/sounds/drops.mp3" },
	{ id: "waterfall", label: "Водопад", url: "/sounds/waterfall.mp3" },
	{ id: "rain", label: "Дождь", url: "/sounds/rain.mp3" },
	{ id: "ocean", label: "Море", url: "/sounds/ocean.mp3" },
	{ id: "night", label: "Ночь", url: "/sounds/night.mp3" },
	{ id: "silent", label: "Без звука", url: null, isSilent: true },
];
