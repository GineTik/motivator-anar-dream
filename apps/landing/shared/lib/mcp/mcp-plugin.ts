import { mcpPlugin } from "@payloadcms/plugin-mcp";
import type { Payload } from "payload";
import { Pages } from "../../collections/pages";
import { editTools } from "./edit-tools";

const blockTypes = Pages.fields.flatMap((field) =>
	field.type === "blocks" ? field.blocks.map(({ slug }) => slug) : [],
);

export const contentMcpPlugin = mcpPlugin({
	collections: {
		// The plugin's own update tools replace whole arrays, so edits go through the tools below.
		pages: {
			enabled: { find: true, create: true, delete: true },
			description: `Pages of the site. The home page has the slug "home". New pages are drafts unless _status is "published". Each item of blocks needs a blockType, one of: ${blockTypes.join(", ")}. Most texts have defaults, so a block added with only its blockType shows its fields in the response.`,
		},
		articles: {
			enabled: { find: true, create: true, delete: true },
			description:
				"Blog articles, each at /blog/<slug>. New articles are drafts unless _status is \"published\". A create call fills one language; add the others with updateArticle, one call per language.",
		},
		media: {
			enabled: true,
			description:
				"Images used by pages and the header. To add one, pass alt, filename and the public url of an image; the server downloads and stores it. Local files can only be uploaded in the admin panel.",
		},
	},
	globals: {
		header: { enabled: { find: true }, description: "Site header: logo, navigation, button." },
		"blog-page": {
			enabled: { find: true },
			description:
				"Blog page: texts, buttons and links of the five days (day1 to day5), the timer invitation and the book invitation.",
		},
		"timer-page": {
			enabled: { find: true },
			description: "Timer page: heading, button and link of the invitation at the bottom.",
		},
		seo: {
			enabled: { find: true },
			description:
				"Google title and description of the blog and the timer. An empty one keeps the default text. The home page has its own in the seo field of the page.",
		},
	},
	mcp: { tools: editTools },
	overrideAuth: async (req, getDefaultMcpAccessSettings) => {
		const settings = await getDefaultMcpAccessSettings();
		// Custom tools only receive the request, and the plugin leaves its user empty.
		req.user = settings.user;
		return settings;
	},
	overrideApiKeyCollection: (collection) => ({
		...collection,
		labels: { singular: "MCP ключ", plural: "MCP ключі" },
		admin: {
			...collection.admin,
			description:
				"Ключі для редагування сайту через MCP (наприклад, з Claude Code). Ключ дає доступ лише до позначених дій.",
		},
	}),
});

/**
 * Payload would also accept an MCP key on the REST API as a full login, ignoring the
 * permissions ticked on the key. Keys must only work on /api/mcp.
 */
export function restrictKeysToMcp(payload: Payload): void {
	payload.authStrategies = payload.authStrategies.filter(
		({ name }) => name !== "payload-mcp-api-keys-api-key",
	);
}
