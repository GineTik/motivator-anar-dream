import { Inter_Tight } from "next/font/google";
import { getPayload } from "payload";

import { RenderBlocks } from "@/features/payload-page";
import config from "@/payload.config";
import { cn } from "@/shared/lib/utils";

export const dynamic = "force-dynamic";

const interTight = Inter_Tight({ subsets: ["latin", "cyrillic"] });

export default async function ContentLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const payload = await getPayload({ config });
	const { docs } = await payload.find({
		collection: "pages",
		where: { slug: { equals: "home" } },
		limit: 1,
	});

	return (
		<>
			<main
				lang="ru"
				className={cn(interTight.className, "text-brand-primary antialiased")}
			>
				{children}
			</main>
			<RenderBlocks
				blocks={(docs[0]?.blocks ?? []).filter(
					({ blockType }) => blockType === "footer",
				)}
			/>
		</>
	);
}
