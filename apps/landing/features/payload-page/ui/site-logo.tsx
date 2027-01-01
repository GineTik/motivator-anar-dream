import type { MouseEventHandler } from "react";

import type { Header } from "@/payload-types";
import { cn } from "@/shared/lib/utils";
import { SmartLink } from "@/shared/ui/smart-link";

interface SiteLogoProps {
	logo: Header["logo"];
	text: Header["logoText"];
	/** Shows the text beside the logo image on wide screens. */
	hasTextBesideLogo?: boolean;
	onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export function SiteLogo({ logo, text, hasTextBesideLogo, onClick }: SiteLogoProps) {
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
			{text && (!logoUrl || hasTextBesideLogo) && (
				<span
					className={cn(
						"text-brand-primary tracking-[-0.02em]",
						logoUrl
							? "hidden sm:inline text-xl font-semibold"
							: "text-lg min-[360px]:text-xl sm:text-2xl font-bold",
					)}
				>
					{text}
				</span>
			)}
		</SmartLink>
	);
}
