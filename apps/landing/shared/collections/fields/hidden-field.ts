import type { CheckboxField } from "payload";

/** Takes a section off the page without losing its texts. */
export const hiddenField = (): CheckboxField => ({
	name: "isHidden",
	type: "checkbox",
	label: "Сховати секцію",
	defaultValue: false,
	admin: {
		description: "Секція лишається тут з усіма текстами, але на сайті її не видно",
	},
});
