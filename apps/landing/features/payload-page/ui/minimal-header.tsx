"use client";

import { usePathname } from "next/navigation";

import type { Header } from "@/payload-types";
import { cn } from "@/shared/lib/utils";
import { SmartLink } from "@/shared/ui/smart-link";

import { resolveHref } from "../lib/resolve-href";
import { SiteLogo } from "./site-logo";

interface MinimalHeaderProps {
	data: Header;
}

const linkClassName =
	"text-brand-primary font-[family-name:var(--font-inter-tight)] text-base font-medium leading-6 no-underline";

export function MinimalHeader({ data }: MinimalHeaderProps) {
	const pathname = usePathname();

	// Sections of the home page are reached by scrolling, so only separate pages stay in the menu
	const pageLinks = (data.navLinks ?? []).filter(
		({ url }) => url && url !== "/" && !url.includes("#"),
	);

	return (
		<header className="z-10 absolute w-full py-6 md:py-9 px-4 sm:px-5">
			<div className="max-w-[1200px] w-full mx-auto flex items-center justify-between gap-6">
				<SiteLogo logo={data.logo} />

				<nav className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 md:gap-x-10">
					{pageLinks.map(({ id, label, url }) => (
						<SmartLink
							key={id}
							href={resolveHref(url)}
							aria-current={url === pathname ? "page" : undefined}
							className={cn(
								linkClassName,
								"inline-block lowercase first-letter:uppercase py-1",
								"bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[position:0_100%] bg-[length:0_1.5px]",
								"transition-[background-size] duration-300 ease-out hover:bg-[length:100%_1.5px] aria-[current=page]:bg-[length:100%_1.5px]",
							)}
						>
							{label}
						</SmartLink>
					))}
					<SmartLink
						href={resolveHref(data.url)}
						className={cn(
							linkClassName,
							"hidden md:inline-block rounded-full border border-brand-primary/25 px-5 py-2",
							"transition-colors duration-300 hover:bg-brand-primary hover:text-white",
						)}
					>
						{data.ctaText}
					</SmartLink>
				</nav>
			</div>
		</header>
	);
}
