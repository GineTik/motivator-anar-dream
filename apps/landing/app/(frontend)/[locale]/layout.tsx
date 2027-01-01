import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import config from "@/payload.config";
import { PageTransition } from "@/features/page-transition/ui/page-transition";
import { MinimalHeader } from "@/features/payload-page/ui/minimal-header";
import { SiteHeader } from "@/features/payload-page/ui/site-header";
import { isLocale } from "@/shared/lib/i18n/locales";
import { LocaleProvider } from "@/shared/lib/i18n/use-locale";
import { SITE_URL } from "@/shared/lib/site-url";
import { cn } from "@/shared/lib/utils";
import "../globals.css";

const raleway = Raleway({ subsets: ["latin", "cyrillic"], variable: "--font-raleway" });

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: "Anar Dreams",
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
			className={cn(raleway.variable, "scroll-smooth")}
			data-scroll-behavior="smooth"
		>
			<body>
				<LocaleProvider locale={locale}>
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
				</LocaleProvider>
			</body>
		</html>
	);
}
