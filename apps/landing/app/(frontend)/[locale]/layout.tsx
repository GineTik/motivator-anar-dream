import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@/payload.config";
import { PageTransition } from "@/features/page-transition/ui/page-transition";
import { MinimalHeader } from "@/features/payload-page/ui/minimal-header";
import { SiteHeader } from "@/features/payload-page/ui/site-header";
import { isLocale } from "@/shared/lib/i18n/locales";
import "../globals.css";

export const metadata: Metadata = {
	metadataBase: new URL("https://anardreams.guru"),
	title: "Motivator",
	description: "Your motivation platform",
};

export default async function RootLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}>) {
	const { locale } = await params;
	if (!isLocale(locale)) notFound();

	const payload = await getPayload({ config });
	const headerData = await payload.findGlobal({ slug: "header", locale });

	return (
		<html lang={locale} className="scroll-smooth" data-scroll-behavior="smooth">
			<body>
				{headerData.style === "minimal" ? (
					<>
						{/* The theme names this font, but only the content pages load it */}
						<link
							rel="stylesheet"
							precedence="default"
							href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400..700&display=swap"
						/>
						{/* The menu's background; without this it would appear late on the first opening */}
						<link rel="preload" as="image" href="/sky.avif" />
						<MinimalHeader data={headerData} />
					</>
				) : (
					<SiteHeader data={headerData} />
				)}
				{children}
				<PageTransition />
			</body>
		</html>
	);
}
