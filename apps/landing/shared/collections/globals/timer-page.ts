import type { GlobalConfig } from "payload";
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
				{
					name: "heading",
					type: "text",
					label: "Заголовок",
					localized: true,
					admin: {
						description:
							"Порожнє поле лишає стандартний текст: «Not sure where to begin?» / «Не знаешь, с чего начать?»",
					},
				},
				{
					name: "buttonText",
					type: "text",
					label: "Текст кнопки",
					localized: true,
					admin: {
						description:
							"Порожнє поле лишає стандартний текст: «Five free days» / «Пять бесплатных дней»",
					},
				},
				smartUrlField({
					label: "Посилання кнопки",
					required: true,
					defaultValue: "https://omnethea.com/?ref=824232938579",
				}),
			],
		},
	],
};
