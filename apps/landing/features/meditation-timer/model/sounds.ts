import type { Locale } from "@/shared/lib/i18n/locales";

export const BOWL_URL = "/sounds/bowl.mp3";

export interface Sound {
	id: string;
	label: Record<Locale, string>;
	/** What plays between the bells; null for nothing. */
	url: string | null;
	/** Turns off the bells as well. */
	isSilent?: boolean;
}

export const SOUNDS: Sound[] = [
	{ id: "bowl", label: { en: "Bowl", ru: "Чаша" }, url: null },
	{ id: "birds", label: { en: "Birds", ru: "Птицы" }, url: "/sounds/birds.mp3" },
	{ id: "stream", label: { en: "Stream", ru: "Ручей" }, url: "/sounds/stream.mp3" },
	{ id: "drops", label: { en: "Drops", ru: "Капли" }, url: "/sounds/drops.mp3" },
	{ id: "waterfall", label: { en: "Waterfall", ru: "Водопад" }, url: "/sounds/waterfall.mp3" },
	{ id: "rain", label: { en: "Rain", ru: "Дождь" }, url: "/sounds/rain.mp3" },
	{ id: "ocean", label: { en: "Ocean", ru: "Море" }, url: "/sounds/ocean.mp3" },
	{ id: "night", label: { en: "Night", ru: "Ночь" }, url: "/sounds/night.mp3" },
	{ id: "silent", label: { en: "No sound", ru: "Без звука" }, url: null, isSilent: true },
];
