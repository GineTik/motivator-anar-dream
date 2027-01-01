import { notFound } from "next/navigation";
import { getPayload } from "payload";

import config from "@/payload.config";
import { languageAlternates, type Locale } from "@/shared/lib/i18n/locales";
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
		title: page.seo?.title || page.title,
		description: page.seo?.description,
		keywords: page.seo?.keywords,
		alternates: languageAlternates("/", locale),
		openGraph: {
			title: page.seo?.title || page.title,
			description: page.seo?.description,
			images:
				typeof page.seo?.ogImage === "object" && page.seo.ogImage?.url
					? [page.seo.ogImage.url]
					: [],
		},
	};
}

export default async function Page({ params }: PageProps) {
	const { locale } = await params;
	const page = await findHome(locale);
	if (!page) notFound();

	return <RenderBlocks blocks={page.blocks} />;
}
