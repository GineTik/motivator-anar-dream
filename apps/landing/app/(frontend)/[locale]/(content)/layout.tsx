import { getPayload } from "payload";

import { RenderBlocks } from "@/features/payload-page";
import config from "@/payload.config";
import type { Locale } from "@/shared/lib/i18n/locales";

export const dynamic = "force-dynamic";

export default async function ContentLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}>) {
	const { locale } = await params;
	const payload = await getPayload({ config });
	const { docs } = await payload.find({
		collection: "pages",
		where: { slug: { equals: "home" } },
		limit: 1,
		locale: locale as Locale,
	});

	return (
		<>
			<main className="text-brand-primary antialiased">{children}</main>
			<RenderBlocks
				blocks={(docs[0]?.blocks ?? []).filter(
					({ blockType }) => blockType === "footer",
				)}
			/>
		</>
	);
}
