import type { CollectionConfig } from "payload";

import { slugField } from "./fields/slug-field";

export const Articles: CollectionConfig = {
	slug: "articles",
	labels: { singular: "Стаття", plural: "Статті" },
	admin: {
		useAsTitle: "title",
		defaultColumns: ["title", "slug", "_status", "updatedAt"],
		description: "Статті блогу. Стоять на сторінці /blog, кожна має свою адресу /blog/<slug>",
	},
	access: {
		read: ({ req }) => (req.user ? true : { _status: { equals: "published" } }),
	},
	defaultSort: "createdAt",
	fields: [
		{
			name: "title",
			type: "text",
			label: "Заголовок",
			required: true,
			localized: true,
		},
		slugField(),
		{
			name: "description",
			type: "textarea",
			label: "Короткий опис",
			required: true,
			localized: true,
			admin: {
				description: "1–2 речення до 160 знаків. Їх видно під заголовком і в Google",
			},
		},
		{
			name: "day",
			type: "number",
			label: "День безкоштовних уроків",
			required: true,
			min: 1,
			max: 5,
			admin: {
				position: "sidebar",
				description: "Від 1 до 5. Дає статті малюнок і посилання на цей урок у кінці",
			},
		},
		{
			name: "sections",
			type: "array",
			label: "Частини тексту",
			labels: { singular: "Частина", plural: "Частини" },
			required: true,
			minRows: 1,
			fields: [
				{
					name: "heading",
					type: "text",
					label: "Підзаголовок",
					localized: true,
				},
				{
					name: "text",
					type: "textarea",
					label: "Текст",
					required: true,
					localized: true,
					admin: { description: "Порожній рядок починає новий абзац" },
				},
			],
		},
	],
	versions: { drafts: true },
};
