import type { PayloadRequest } from "payload";
import { z } from "zod";
import { applyChange, type Change } from "./apply-change";

const editParameters = {
	locale: z
		.enum(["en", "uk", "ru"])
		.default("en")
		.describe("Locale whose texts are edited. Other locales stay as they are. A locale saves only when all required texts of the edited document are filled, so translate them in one call."),
	changes: z
		.array(
			z.object({
				op: z.enum(["add", "replace", "remove"]),
				path: z
					.string()
					.startsWith("/")
					.describe(
						'Path to one value, for example "/title" or "/blocks/<row id>/heading". Address array rows by row id (safest) or index. "/navLinks/-" with "add" appends a row. Use "add" for a text that has no translation yet.',
					),
				value: z.unknown().describe('New value, not used by "remove". Uploads take a media id.'),
			}),
		)
		.min(1),
};

const editSchema = z.object(editParameters);
const pageEditSchema = editSchema.extend({ id: z.number().describe("Page id") });

function applyChanges(document: object, changes: Change[]): Record<string, unknown> {
	changes.forEach((change) => applyChange(document, change));
	const changedFields = new Set(changes.map(({ path }) => path.split("/")[1]));
	return Object.fromEntries(
		Object.entries(document).filter(([field]) => changedFields.has(field)),
	);
}

function toResponse(document: object) {
	return { content: [{ type: "text" as const, text: JSON.stringify(document) }] };
}

export const updatePageTool = {
	name: "updatePage",
	description:
		'Edit single values of a page; everything not mentioned is preserved. Call findPages with the id and draft: true first to see the structure. The page keeps its status: a published page changes on the live site at once, a draft stays a draft. Replace "/_status" with "draft" to save the edit as a draft beside the live version, or with "published" to publish.',
	parameters: pageEditSchema.shape,
	handler: async (args: Record<string, unknown>, req: PayloadRequest) => {
		const { id, locale, changes } = pageEditSchema.parse(args);
		const target = {
			collection: "pages",
			id,
			depth: 0,
			locale,
			fallbackLocale: false,
			overrideAccess: false,
			req,
		} as const;
		const page = await req.payload.findByID({ ...target, draft: true });
		// Changes are applied to the page itself, so page._status is the requested status from here on.
		const data = applyChanges(page, changes);

		return toResponse(
			await req.payload.update({
				...target,
				data: { ...data, _status: page._status },
				draft: page._status === "draft",
			}),
		);
	},
};

export const updateHeaderTool = {
	name: "updateHeader",
	description:
		"Edit single values of the site header; everything not mentioned is preserved. Call findHeader first to see the structure. Changes are live at once.",
	parameters: editSchema.shape,
	handler: async (args: Record<string, unknown>, req: PayloadRequest) => {
		const { locale, changes } = editSchema.parse(args);
		const target = {
			slug: "header",
			depth: 0,
			locale,
			fallbackLocale: false,
			overrideAccess: false,
			req,
		} as const;
		const data = applyChanges(await req.payload.findGlobal(target), changes);

		return toResponse(await req.payload.updateGlobal({ ...target, data }));
	},
};
