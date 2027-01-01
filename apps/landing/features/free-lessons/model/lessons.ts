import type { Locale } from "@/shared/lib/i18n/locales";

const SITE_URLS = { en: "https://omnethea.com/en", ru: "https://omnethea.com" };

export const bookUrl = (locale: Locale) => `${SITE_URLS[locale]}/istina`;

export const lessonUrl = (locale: Locale, slug: string) =>
	`${SITE_URLS[locale]}/m/istina/${slug}`;

/** Titles are the ones the book itself uses in each language. */
export const LESSONS = [
	{
		slug: "intro",
		doorClass: "from-[#250a63] to-[#5a49d8] text-white",
		en: {
			title: "Threshold",
			text: "How the path works and what to do when a step gets stuck. Read it slowly and decide whether you want to go on.",
			linkText: "Read the introduction",
		},
		ru: {
			title: "Порог",
			text: "Как устроен путь и что делать, если шаг застрял. Прочитай не торопясь и реши, хочешь ли идти дальше.",
			linkText: "Читать вступление",
		},
	},
	{
		slug: "1-1",
		doorClass: "from-[#3c23a0] to-[#6c5de4] text-white",
		en: {
			title: "The nature of seeking",
			text: "Why does something always seem to be missing? Find where this tension lives in you.",
			linkText: "Read Step 1.1",
		},
		ru: {
			title: "Природа поиска",
			text: "Почему кажется, что чего-то не хватает? Найди, где в тебе живёт это напряжение.",
			linkText: "Читать шаг 1.1",
		},
	},
	{
		slug: "1-2",
		doorClass: "from-[#bcd0ff] to-[#e6dcff] text-brand-primary",
		en: {
			title: "The mechanism of suffering",
			text: "How pain differs from suffering, and what resistance adds. Try letting go of the grip.",
			linkText: "Read Step 1.2",
		},
		ru: {
			title: "Механизм страдания",
			text: "Чем боль отличается от страдания и что добавляет сопротивление. Попробуй отпустить хватку.",
			linkText: "Читать шаг 1.2",
		},
	},
	{
		slug: "1-3",
		doorClass: "from-[#e9cdf0] to-[#ffe3d6] text-brand-primary",
		en: {
			title: "Honesty",
			text: "Separate what happened from the story about it. You’ll need a sheet of paper and a pen.",
			linkText: "Read Step 1.3",
		},
		ru: {
			title: "Честность",
			text: "Отдели то, что случилось, от истории об этом. Понадобятся лист бумаги и ручка.",
			linkText: "Читать шаг 1.3",
		},
	},
	{
		slug: "1-4",
		doorClass: "from-[#ffd9b8] to-[#fff6e6] text-brand-primary",
		en: {
			title: "Turning attention around",
			text: "Turn your attention from thoughts to the one who notices them. No need to answer in words.",
			linkText: "Read Step 1.4",
		},
		ru: {
			title: "Разворот внимания",
			text: "Переведи внимание с мыслей на того, кто их замечает. Отвечать словами не нужно.",
			linkText: "Читать шаг 1.4",
		},
	},
];
