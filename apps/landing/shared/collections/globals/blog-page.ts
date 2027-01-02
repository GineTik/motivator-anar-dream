import type { GlobalConfig, GroupField } from "payload";
import { localizedTextField } from "../fields/localized-text-field";
import { smartUrlField } from "../fields/smart-url-field";

/** Titles are the ones the book itself uses in each language. */
const DAYS = [
	{
		slug: "intro",
		title: { en: "Threshold", ru: "Порог" },
		text: {
			en: "How the path works and what to do when a step gets stuck. Read it slowly and decide whether you want to go on.",
			ru: "Как устроен путь и что делать, если шаг застрял. Прочитай не торопясь и реши, хочешь ли идти дальше.",
		},
		buttonText: { en: "Read the introduction", ru: "Читать вступление" },
	},
	{
		slug: "1-1",
		title: { en: "The nature of seeking", ru: "Природа поиска" },
		text: {
			en: "Why does something always seem to be missing? Find where this tension lives in you.",
			ru: "Почему кажется, что чего-то не хватает? Найди, где в тебе живёт это напряжение.",
		},
		buttonText: { en: "Read Step 1.1", ru: "Читать шаг 1.1" },
	},
	{
		slug: "1-2",
		title: { en: "The mechanism of suffering", ru: "Механизм страдания" },
		text: {
			en: "How pain differs from suffering, and what resistance adds. Try letting go of the grip.",
			ru: "Чем боль отличается от страдания и что добавляет сопротивление. Попробуй отпустить хватку.",
		},
		buttonText: { en: "Read Step 1.2", ru: "Читать шаг 1.2" },
	},
	{
		slug: "1-3",
		title: { en: "Honesty", ru: "Честность" },
		text: {
			en: "Separate what happened from the story about it. You’ll need a sheet of paper and a pen.",
			ru: "Отдели то, что случилось, от истории об этом. Понадобятся лист бумаги и ручка.",
		},
		buttonText: { en: "Read Step 1.3", ru: "Читать шаг 1.3" },
	},
	{
		slug: "1-4",
		title: { en: "Turning attention around", ru: "Разворот внимания" },
		text: {
			en: "Turn your attention from thoughts to the one who notices them. No need to answer in words.",
			ru: "Переведи внимание с мыслей на того, кто их замечает. Отвечать словами не нужно.",
		},
		buttonText: { en: "Read Step 1.4", ru: "Читать шаг 1.4" },
	},
];

const dayGroup = ({ slug, title, text, buttonText }: (typeof DAYS)[number], index: number): GroupField => ({
	name: `day${index + 1}`,
	type: "group",
	label: `День ${index + 1}`,
	fields: [
		localizedTextField({ name: "title", label: "Назва", defaults: title }),
		localizedTextField({ name: "text", label: "Текст", type: "textarea", defaults: text }),
		localizedTextField({ name: "buttonText", label: "Текст кнопки", defaults: buttonText }),
		smartUrlField({
			label: "Посилання (своє для кожної мови)",
			required: true,
			localized: true,
			defaultValue: ({ locale }) =>
				`https://omnethea.com${locale === "ru" ? "" : "/en"}/m/istina/${slug}`,
		}),
	],
});

export const BlogPage: GlobalConfig = {
	slug: "blog-page",
	label: "Сторінка блогу",
	access: { read: () => true },
	fields: [
		...DAYS.map(dayGroup),
		{
			name: "timer",
			type: "group",
			label: "Запрошення до таймера",
			fields: [
				localizedTextField({
					name: "heading",
					label: "Заголовок",
					defaults: {
						en: "Five quiet minutes after reading",
						ru: "Пять тихих минут после чтения",
					},
				}),
				localizedTextField({
					name: "text",
					label: "Текст",
					type: "textarea",
					defaults: {
						en: "What you read is easy to forget. Sit with it: the bowl sounds at the start and the end, and in between you can have rain, the ocean or birds.",
						ru: "Прочитанное легко забыть. Посиди с ним: чаша прозвучит в начале и в конце, а между ними можно включить дождь, море или птиц.",
					},
				}),
				localizedTextField({
					name: "buttonText",
					label: "Текст кнопки",
					defaults: { en: "Open the timer", ru: "Открыть таймер" },
				}),
				smartUrlField({
					label: "Посилання кнопки",
					required: true,
					defaultValue: "/timer",
				}),
			],
		},
		{
			name: "book",
			type: "group",
			label: "Запрошення до книги",
			fields: [
				localizedTextField({
					name: "heading",
					label: "Заголовок (можна у два рядки)",
					type: "textarea",
					defaults: {
						en: "Nine more stages\nlie ahead",
						ru: "Впереди ещё\nдевять этапов",
					},
				}),
				localizedTextField({
					name: "text",
					label: "Текст",
					type: "textarea",
					defaults: {
						en: "These five days are only the first stage of “Truth”. After it you can stay with what you have already seen, or go further: nine more stages, four steps each. They are paid.",
						ru: "Эти пять дней — только первый этап «Истины». После него можно остановиться на том, что уже увидено, или идти дальше: ещё девять этапов по четыре шага. Они платные.",
					},
				}),
				localizedTextField({
					name: "buttonText",
					label: "Текст кнопки",
					defaults: { en: "About the book “Truth”", ru: "О книге «Истина»" },
				}),
				smartUrlField({
					label: "Посилання кнопки",
					required: true,
					defaultValue: "https://omnethea.com/en/istina",
				}),
			],
		},
	],
};
