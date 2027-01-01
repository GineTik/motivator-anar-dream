"use client";

import { Sparkles } from "lucide-react";

import type { CtaBlock as CtaBlockType } from "@/payload-types";
import { useScrollAnimation, fadeClass } from "../lib/use-scroll-animation";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";
import { resolveHref } from "../lib/resolve-href";

interface CtaBlockProps {
	block: CtaBlockType;
}

export function CtaBlock({ block }: CtaBlockProps) {
	const badgeIconUrl =
		typeof block.badge?.icon === "object" && block.badge.icon?.url
			? block.badge.icon.url
			: null;

	const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLDivElement>();

	return (
		<section
			className="relative py-[60px] sm:py-[72px] lg:py-[80px] xl:py-[134px] pb-[60px] sm:pb-[72px] lg:pb-[80px] xl:pb-[164px] overflow-hidden bg-cover bg-center bg-no-repeat"
			style={{
				backgroundImage:
					"url('/backgrounds/cta.avif')",
			}}
		>
			<div className="relative z-[1] max-w-[1160px] mx-auto px-4 sm:px-5">
				<div
					ref={sectionRef}
					className="flex flex-col items-center max-w-[697px] mx-auto"
				>
					{/* Badge */}
					<div
						className={`flex justify-center items-center p-[0.82px] rounded-full relative shadow-[2.88px_25.11px_19.72px_rgba(93,72,236,0.04)] ${fadeClass(isVisible)}`}
					>
						<div className="relative z-[1] flex gap-2 bg-white rounded-full justify-center items-center px-[14.82px] py-[3.33px] pl-[3.71px] max-md:px-[10px] max-md:pl-[3px] max-sm:pr-[10px]">
							<div className="rounded-full w-[50.63px] p-[0.82px] relative shadow-[0_4.12px_6.26px_rgba(97,83,238,0.1)] max-md:w-10 max-sm:w-auto">
								<div className="relative z-[1] bg-white bg-gradient-to-b from-brand-badge-gradient-from to-brand-badge-gradient-to rounded-full flex justify-center items-center w-[50px] h-[33px] max-md:p-[5px] max-sm:p-1">
									{badgeIconUrl ? (
										<img
											src={badgeIconUrl}
											loading="lazy"
											alt=""
											className="relative z-[2] w-auto h-auto drop-shadow-[0_4.53px_7px_rgba(97,83,238,0.31)] max-md:w-[15px] max-sm:w-auto"
										/>
									) : (
										<Sparkles aria-hidden className="size-4 text-brand-purple" />
									)}
								</div>
								<div className="opacity-[0.14] bg-gradient-to-b from-brand-badge-outline-from to-brand-badge-outline-to rounded-full absolute inset-0"></div>
							</div>
							<div className="flex">
								<div className="text-brand-primary tracking-[-0.03em] text-base leading-6 font-normal max-sm:text-sm max-sm:leading-[22px]">
									{block.badge?.text}
								</div>
							</div>
						</div>
						<div className="opacity-[0.14] bg-gradient-to-b from-brand-badge-border-from to-brand-badge-border-to rounded-full absolute inset-0 max-sm:w-full"></div>
					</div>

					{/* Text Content */}
					<div
						className={`w-full mt-3 sm:mt-4 md:mt-5 ${fadeClass(isVisible)}`}
						style={{ transitionDelay: "100ms" }}
					>
						<div className="max-w-[697px] mx-auto">
							<h2 className="text-brand-primary tracking-[-0.02em] mt-0 mb-0 text-4xl leading-[44px] sm:text-5xl sm:leading-[56px] md:text-[40px] md:leading-[48px] xl:text-[44px] xl:leading-[52px] font-medium text-center text-balance">
								{block.heading}
							</h2>
						</div>
						<div className="max-w-[600px] mx-auto mt-4 sm:mt-5">
							<div className="text-brand-primary mb-0 text-base font-normal leading-6 text-center">
								{block.subtitle}
							</div>
						</div>
					</div>

					{/* Email Form */}
					<div
						className={`mt-7 sm:mt-8 md:mt-10 ${fadeClass(isVisible)}`}
						style={{ transitionDelay: "200ms" }}
					>
						<SmartLink
							href={resolveHref(block.ctaButton?.url)}
							openInNewTab={block.ctaButton?.openInNewTab ?? false}
							className={buttonVariants({ variant: "gradient", size: "lg" })}
						>
							{block.ctaButton?.text}
						</SmartLink>
					</div>
				</div>
			</div>
		</section>
	);
}
