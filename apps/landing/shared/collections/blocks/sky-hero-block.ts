import type { Block } from "payload";

import { hiddenField } from "../fields/hidden-field";
import { smartUrlField } from "../fields/smart-url-field";

export const SkyHeroBlock: Block = {
	slug: "skyHero",
	interfaceName: "SkyHeroBlock",
	labels: {
		singular: "Перший екран: живе небо",
		plural: "Перші екрани: живе небо",
	},
	fields: [
		hiddenField(),
		{
			name: "heading",
			type: "text",
			label: "Заголовок",
			required: true,
			localized: true,
			admin: { description: "Великий напис у небі, найкраще до п'яти слів" },
		},
		{
			name: "subtitle",
			type: "textarea",
			label: "Підзаголовок",
			required: true,
			localized: true,
		},
		{
			name: "ctaButton",
			type: "group",
			label: "Кнопка",
			fields: [
				{
					name: "text",
					type: "text",
					label: "Текст кнопки",
					required: true,
					localized: true,
				},
				smartUrlField(),
				{
					name: "openInNewTab",
					type: "checkbox",
					label: "Відкрити в новій вкладці",
					defaultValue: false,
				},
			],
		},
	],
};
