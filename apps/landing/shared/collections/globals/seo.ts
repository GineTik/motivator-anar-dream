import type { GlobalConfig, GroupField } from "payload";

const pageTexts = (name: string, label: string): GroupField => ({
	name,
	type: "group",
	label,
	fields: [
		{
			name: "title",
			type: "text",
			label: "Заголовок у Google",
			localized: true,
			admin: { description: "До 60 знаків. Порожнє поле лишає стандартний текст" },
		},
		{
			name: "description",
			type: "textarea",
			label: "Опис у Google",
			localized: true,
			admin: { description: "До 160 знаків. Порожнє поле лишає стандартний текст" },
		},
	],
});

/** The home page and the articles keep these texts in their own documents. */
export const Seo: GlobalConfig = {
	slug: "seo",
	label: "SEO блогу й таймера",
	access: { read: () => true },
	fields: [pageTexts("blog", "Блог"), pageTexts("timer", "Таймер")],
};
