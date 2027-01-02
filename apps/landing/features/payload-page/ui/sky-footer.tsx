"use client";

import { usePathname } from "next/navigation";

import type { FooterBlock } from "@/payload-types";
import { localizeHref } from "@/shared/lib/i18n/locales";
import { useLocale } from "@/shared/lib/i18n/use-locale";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";

import { resolveHref } from "../lib/resolve-href";
import { fadeClass, useScrollAnimation } from "../lib/use-scroll-animation";
import styles from "./sky-footer.module.css";
import { findNetwork, SocialIcon } from "./social-icon";

interface SkyFooterProps {
	block: FooterBlock;
}

const focusClassName =
	"outline-offset-4 focus-visible:outline-2 focus-visible:outline-white";

export function SkyFooter({ block }: SkyFooterProps) {
	const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
	const invitationHref = localizeHref(
		resolveHref(block.newsletter.url),
		useLocale(),
	);
	// The timer page does not invite to the timer
	const isInviting = usePathname() !== invitationHref;

	return (
		<footer
			data-quiet={isInviting ? undefined : ""}
			className={cn(
				styles.footer,
				"relative isolate flex flex-col overflow-hidden text-white antialiased",
				isInviting ? "min-h-[860px] md:min-h-[800px]" : "min-h-[600px]",
			)}
		>
			<img
				src="/hero/clouds.webp"
				alt=""
				loading="lazy"
				className={cn(styles.photo, "-z-10")}
			/>
			<div aria-hidden className={cn(styles.fade, "-z-10")} />
			{isInviting && (
				<div
					ref={ref}
					className={cn(
						"px-4 pt-[140px] md:pt-[170px] pb-16 text-center text-brand-primary",
						fadeClass(isVisible),
					)}
				>
					<h2 className="m-0 text-[40px] leading-[43px] md:text-[64px] md:leading-[68px] font-medium tracking-[-0.03em] text-balance">
						{block.newsletter.heading}
					</h2>
					<p className="mx-auto mt-3.5 mb-6 md:mb-7 max-w-[460px] text-xl leading-7 text-balance">
						{block.newsletter.subtitle}
					</p>
					<SmartLink
						href={resolveHref(block.newsletter.url)}
						className={cn(
							buttonVariants({ variant: "solid" }),
							"h-[60px] px-[30px] rounded-full text-[19px] font-medium",
						)}
					>
						{block.newsletter.buttonText}
					</SmartLink>
				</div>
			)}
			<div className="mt-auto mx-auto w-full max-w-[1240px] px-4 sm:px-5 pb-7 md:pb-9">
				{block.menuGroups?.map(({ id, title, links }) => (
					<nav
						key={id}
						aria-label={title}
						className="mx-auto mb-4 flex max-w-[300px] md:max-w-none flex-wrap justify-center gap-x-[26px] md:gap-x-11"
					>
						{links?.map((link) => (
							<SmartLink
								key={link.id}
								href={resolveHref(link.url)}
								className={cn(
									focusClassName,
									"py-2 text-xl md:text-[22px] leading-7 text-white no-underline underline-offset-[6px] decoration-1 hover:underline",
								)}
							>
								{link.label}
							</SmartLink>
						))}
					</nav>
				))}
				<div className="mt-6 flex flex-col lg:flex-row items-center justify-between gap-[22px]">
					<p className="m-0 max-w-[420px] lg:max-w-none text-base leading-6 text-center text-balance text-white/80">
						&copy; {new Date().getFullYear()} {block.copyright}
					</p>
					<ul className="m-0 flex list-none gap-2.5 p-0">
						{block.socialLinks?.map(({ id, href, label, icon, iconStyle }) => {
							const network = findNetwork(href);
							const uploadedUrl = typeof icon === "object" ? icon?.url : null;
							const isUploaded = uploadedUrl && (iconStyle === "uploaded" || !network);

							return (
								<li key={id}>
									<a
										href={href.trim()}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={network?.name ?? label ?? href}
										className={cn(
											focusClassName,
											"grid size-12 place-items-center rounded-full border-[1.5px] border-white/35 text-white transition-colors duration-300 hover:bg-white hover:text-brand-primary",
										)}
									>
										{isUploaded && (
											<img src={uploadedUrl} alt="" className="size-[22px]" />
										)}
										{!isUploaded && network && (
											<SocialIcon>{network.drawing}</SocialIcon>
										)}
									</a>
								</li>
							);
						})}
					</ul>
				</div>
			</div>
		</footer>
	);
}
