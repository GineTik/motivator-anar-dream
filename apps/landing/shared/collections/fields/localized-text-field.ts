import type { TextareaField, TextField } from "payload";

interface LocalizedTextFieldOptions {
	name: string;
	label: string;
	/** Shown until the text of that language is edited. */
	defaults: { en: string; ru: string };
	type?: "text" | "textarea";
}

export function localizedTextField({
	name,
	label,
	defaults,
	type = "text",
}: LocalizedTextFieldOptions): TextField | TextareaField {
	return {
		name,
		type,
		label,
		required: true,
		localized: true,
		defaultValue: ({ locale }) => (locale === "ru" ? defaults.ru : defaults.en),
	} as TextField | TextareaField;
}
