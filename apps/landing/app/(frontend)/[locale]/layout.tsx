import type { Metadata } from "next";
import { Onest } from "next/font/google";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@/payload.config";
import { PageTransition } from "@/features/page-transition/ui/page-transition";
import { MinimalHeader } from "@/features/payload-page/ui/minimal-header";
import { SiteHeader } from "@/features/payload-page/ui/site-header";
import { isLocale } from "@/shared/lib/i18n/locales";
import { cn } from "@/shared/lib/utils";
import "../globals.css";

const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-onest" });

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
		<html
			lang={locale}
			className={cn(onest.variable, "scroll-smooth")}
			data-scroll-behavior="smooth"
		>
			<body>
				{headerData.style === "minimal" ? (
					<>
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
