import type { Header } from "@/payload-types";

interface SiteLogoProps {
	logo: Header["logo"];
}

export function SiteLogo({ logo }: SiteLogoProps) {
	return (
		<a
			href="/"
			aria-label="home"
			className="inline-flex flex-shrink-0 items-center gap-2 no-underline"
		>
			{typeof logo === "object" && logo?.url ? (
				<img
					loading="lazy"
					src={logo.url}
					alt=""
					className="h-8 sm:h-9 w-auto"
				/>
			) : (
				<span className="text-brand-primary font-[family-name:var(--font-inter-tight)] text-xl sm:text-2xl font-bold tracking-[-0.02em]">
					Anara Dreams
				</span>
			)}
		</a>
	);
}
