import type { GlobalConfig } from "payload";
import { localizedTextField } from "../fields/localized-text-field";
import { smartUrlField } from "../fields/smart-url-field";

export const TimerPage: GlobalConfig = {
	slug: "timer-page",
	label: "Сторінка таймера",
	access: { read: () => true },
	fields: [
		{
			name: "invitation",
			type: "group",
			label: "Запрошення внизу сторінки",
			fields: [
				localizedTextField({
					name: "heading",
					label: "Заголовок",
					defaults: { en: "Not sure where to begin?", ru: "Не знаешь, с чего начать?" },
				}),
				localizedTextField({
					name: "buttonText",
					label: "Текст кнопки",
					defaults: { en: "Five free days", ru: "Пять бесплатных дней" },
				}),
				smartUrlField({
					label: "Посилання кнопки",
					required: true,
					defaultValue: "https://omnethea.com/?ref=824232938579",
				}),
			],
		},
	],
};
