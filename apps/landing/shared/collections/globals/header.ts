import type { GlobalConfig } from "payload";
import { smartUrlField } from "../fields/smart-url-field";

export const Header: GlobalConfig = {
	slug: "header",
	label: "Шапка сайту",
	access: {
		read: () => true,
	},
	fields: [
		{
			name: "style",
			type: "select",
			label: "Стиль шапки",
			required: true,
			defaultValue: "default",
			options: [
				{ label: "Дефолт", value: "default" },
				{ label: "Мінімалізм", value: "minimal" },
			],
			admin: {
				description:
					"Дефолт: біла плашка з усім меню. Мінімалізм: логотип і кнопка Menu, меню відкривається на весь екран. Посилання /blog і /timer показані там як двері, решта як список (без підпунктів)",
			},
		},
		{
			name: "logo",
			type: "upload",
			label: "Логотип",
			relationTo: "media",
			required: false,
			admin: {
				description:
					"Логотип який відображається у верхній частині сайту",
			},
		},
		{
			name: "logoText",
			type: "text",
			label: "Текст біля логотипа",
			defaultValue: "Anara Dreams",
			admin: {
				description:
					"Назва сайту біля логотипа. Залиште порожнім, щоб показувати лише логотип. На телефоні та в стилі «Дефолт» текст видно, тільки якщо логотипа немає",
			},
		},
		{
			name: "navLinks",
			type: "array",
			label: "Посилання навігації",
			minRows: 1,
			maxRows: 8,
			admin: {
				initCollapsed: true,
				description:
					"Пункти меню у верхній частині сайту (від 1 до 8)",
			},
			defaultValue: [
				{ label: "About", url: "/about" },
				{ label: "Practices", url: "/practices" },
				{ label: "Pricing", url: "/pricing" },
				{ label: "Blog", url: "/blog" },
				{ label: "Contact", url: "/contact" },
			],
			fields: [
				{
					name: "label",
					type: "text",
					label: "Назва пункту",
					required: true,
					localized: true,
					admin: {
						description: "Текст який бачить відвідувач",
					},
				},
				smartUrlField(),
				{
					name: "children",
					type: "array",
					label: "Підпункти меню",
					required: false,
					admin: {
						initCollapsed: true,
						description:
							"Випадаючий список під цим пунктом (необовʼязково)",
					},
					fields: [
						{
							name: "label",
							type: "text",
							label: "Назва пункту",
							required: true,
							localized: true,
							admin: {
								description: "Текст який бачить відвідувач",
							},
						},
						smartUrlField(),
					],
				},
			],
		},
		{
			name: "ctaText",
			type: "text",
			label: "Текст кнопки",
			required: true,
			localized: true,
			defaultValue: "Begin Your Journey",
			admin: {
				description: "Текст на головній кнопці у шапці",
			},
		},
		smartUrlField(),
		{
			name: "ctaArrowIcon",
			type: "upload",
			label: "Іконка стрілки",
			relationTo: "media",
			required: false,
			admin: {
				description:
					"Іконка стрілки біля тексту кнопки (необовʼязково)",
			},
		},
	],
};
