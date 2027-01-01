import type { MouseEventHandler } from "react";

import type { Header } from "@/payload-types";
import { cn } from "@/shared/lib/utils";
import { SmartLink } from "@/shared/ui/smart-link";

interface SiteLogoProps {
	logo: Header["logo"];
	/** Shows the site's name beside the logo image on wide screens. */
	hasName?: boolean;
	onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export function SiteLogo({ logo, hasName, onClick }: SiteLogoProps) {
	const logoUrl = typeof logo === "object" && logo?.url;

	return (
		<SmartLink
			href="/"
			aria-label="home"
			onClick={onClick}
			className="inline-flex flex-shrink-0 items-center gap-3 no-underline"
		>
			{logoUrl && (
				<img
					loading="lazy"
					src={logoUrl}
					alt=""
					className="h-8 sm:h-9 w-auto"
				/>
			)}
			{(!logoUrl || hasName) && (
				<span
					className={cn(
						"text-brand-primary font-[family-name:var(--font-inter-tight)] tracking-[-0.02em]",
						logoUrl
							? "hidden sm:inline text-xl font-semibold"
							: "text-xl sm:text-2xl font-bold",
					)}
				>
					Anara Dreams
				</span>
			)}
		</SmartLink>
	);
}
