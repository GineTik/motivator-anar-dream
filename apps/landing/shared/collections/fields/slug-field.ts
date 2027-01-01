import type { TextField } from "payload";

/** The address of a document: only lowercase latin letters, digits and dashes. */
export const slugField = (): TextField => ({
	name: "slug",
	type: "text",
	label: "Адреса (slug)",
	required: true,
	unique: true,
	admin: {
		position: "sidebar",
		description: "Унікальна адреса сторінки в URL (автоматично форматується)",
	},
	hooks: {
		beforeValidate: [
			({ value }) => {
				if (typeof value !== "string") return value;
				return value
					.toLowerCase()
					.replace(/\s+/g, "-")
					.replace(/[^a-z0-9-]/g, "");
			},
		],
	},
});
