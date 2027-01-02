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
const documentEditSchema = editSchema.extend({ id: z.number().describe("Document id") });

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

const documentEditTool = (name: string, collection: "pages" | "articles", subject: string, findTool: string) => ({
	name,
	description: `Edit single values of ${subject}; everything not mentioned is preserved. Call ${findTool} with the id and draft: true first to see the structure. The document keeps its status: a published one changes on the live site at once, a draft stays a draft. Replace "/_status" with "draft" to save the edit as a draft beside the live version, or with "published" to publish.`,
	parameters: documentEditSchema.shape,
	handler: async (args: Record<string, unknown>, req: PayloadRequest) => {
		const { id, locale, changes } = documentEditSchema.parse(args);
		const target = {
			collection,
			id,
			depth: 0,
			locale,
			fallbackLocale: false,
			overrideAccess: false,
			req,
		} as const;
		const document = await req.payload.findByID({ ...target, draft: true });
		// Changes are applied to the document itself, so its _status is the requested status from here on.
		const data = applyChanges(document, changes);

		return toResponse(
			await req.payload.update({
				...target,
				data: { ...data, _status: document._status },
				draft: document._status === "draft",
			}),
		);
	},
});

const globalEditTool = (name: string, slug: "header" | "seo" | "blog-page" | "timer-page", subject: string, findTool: string) => ({
	name,
	description: `Edit single values of ${subject}; everything not mentioned is preserved. Call ${findTool} first to see the structure. Changes are live at once.`,
	parameters: editSchema.shape,
	handler: async (args: Record<string, unknown>, req: PayloadRequest) => {
		const { locale, changes } = editSchema.parse(args);
		const target = {
			slug,
			depth: 0,
			locale,
			fallbackLocale: false,
			overrideAccess: false,
			req,
		} as const;
		const data = applyChanges(await req.payload.findGlobal(target), changes);

		return toResponse(await req.payload.updateGlobal({ ...target, data }));
	},
});

export const editTools = [
	documentEditTool("updatePage", "pages", "a page", "findPages"),
	documentEditTool("updateArticle", "articles", "a blog article", "findArticles"),
	globalEditTool("updateHeader", "header", "the site header", "findHeader"),
	globalEditTool("updateSeo", "seo", "the Google title and description of the blog and the timer", "findSeo"),
	globalEditTool("updateBlogPage", "blog-page", "the blog page: the cards of the five days and the invitations to the timer and the book", "findBlogPage"),
	globalEditTool("updateTimerPage", "timer-page", "the invitation at the bottom of the timer page", "findTimerPage"),
];
