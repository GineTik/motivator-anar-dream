import { notFound } from "next/navigation";
import { getPayload } from "payload";

import config from "@/payload.config";
import type { Locale } from "@/shared/lib/i18n/locales";
import { pageMetadata } from "@/shared/lib/seo/page-metadata";
import { SITE_URL } from "@/shared/lib/site-url";
import { JsonLd } from "@/shared/ui/json-ld";
import { RenderBlocks } from "./ui/render-blocks";

interface PageProps {
	params: Promise<{ locale: Locale }>;
}

async function findHome(locale: Locale) {
	const payload = await getPayload({ config });
	const { docs } = await payload.find({
		collection: "pages",
		where: { slug: { equals: "home" } },
		limit: 1,
		locale,
	});
	return docs[0];
}

export async function generateMetadata({ params }: PageProps) {
	const { locale } = await params;
	const page = await findHome(locale);
	if (!page) return {};

	return {
		keywords: page.seo?.keywords,
		...pageMetadata({
			title: page.seo?.title || page.title,
			description: page.seo?.description ?? undefined,
			path: "/",
			locale,
			image:
				typeof page.seo?.ogImage === "object" && page.seo.ogImage?.url
					? page.seo.ogImage.url
					: undefined,
		}),
	};
}

export default async function Page({ params }: PageProps) {
	const { locale } = await params;
	const page = await findHome(locale);
	if (!page) notFound();

	return (
		<>
			<JsonLd data={{ "@type": "WebSite", name: "Anar Dreams", url: SITE_URL }} />
			<RenderBlocks blocks={page.blocks} />
		</>
	);
}
