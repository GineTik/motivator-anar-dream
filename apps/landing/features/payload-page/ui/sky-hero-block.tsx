"use client";

import { ArrowUpRight } from "lucide-react";

import { LivingSky } from "@/features/living-sky/ui/living-sky";
import type { SkyHeroBlock as SkyHeroBlockType } from "@/payload-types";
import { useLocale } from "@/shared/lib/i18n/use-locale";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";

import { resolveHref } from "../lib/resolve-href";

interface SkyHeroBlockProps {
	block: SkyHeroBlockType;
}

const TEXTS = {
	en: { free: "Free to start:", lessons: "five lessons", timer: "meditation timer" },
	ru: { free: "Бесплатно:", lessons: "пять уроков", timer: "таймер медитации" },
};

const containerClassName = "relative mx-auto h-full w-full max-w-[1240px] px-4 sm:px-5";
const quietLinkClassName =
	"font-medium text-inherit whitespace-nowrap underline underline-offset-[5px] decoration-1";

const subtitleClassName =
	"m-0 text-xl leading-7 md:text-2xl md:leading-[33px] tracking-[-0.012em] text-pretty";
/** On large screens: a soft cloud behind the text, so it reads well whatever the photo shows there. */
const cloudClassName =
	"relative isolate lg:before:absolute before:-z-10 before:-inset-x-24 before:-inset-y-16 before:bg-[radial-gradient(closest-side,#e3e6ffe6,#e3e6ffbf_55%,#e3e6ff00)]";

export function SkyHeroBlock({ block }: SkyHeroBlockProps) {
	const texts = TEXTS[useLocale()];

	return (
		<section className="relative isolate h-svh min-h-[640px] md:max-lg:min-h-[780px] lg:max-xl:min-h-[740px] overflow-clip text-brand-primary antialiased">
			<LivingSky>
				<div className={containerClassName}>
					<h1 className="animate-rise m-0 pt-[100px] md:pt-[clamp(108px,15vh,170px)] md:-ml-1.5 text-[52px] min-[360px]:text-[58px] md:text-[clamp(96px,15vh,124px)] leading-[0.98] font-medium tracking-[-0.035em] text-balance">
						{block.heading}
					</h1>
					{/* On small screens it belongs to the headline and moves with it; on large ones it stands by the button. */}
					<p
						className={cn(
							subtitleClassName,
							"lg:hidden mt-4 md:mt-6 max-w-[520px] animate-rise [animation-delay:0.1s]",
						)}
					>
						{block.subtitle}
					</p>
				</div>
			</LivingSky>
			<div
				aria-hidden
				className="lg:hidden absolute inset-x-0 bottom-0 h-[300px] bg-[linear-gradient(#250a6300,#250a63d9_58%,#250a63)]"
			/>
			<div className="absolute inset-x-0 bottom-0">
				<div className={containerClassName}>
					<div
						className={cn(
							cloudClassName,
							"animate-rise [animation-delay:0.15s] pb-7 lg:pb-[clamp(40px,8vh,96px)] lg:ml-auto lg:w-[400px] text-center lg:text-left max-lg:text-white",
						)}
					>
						<p className={cn(subtitleClassName, "max-lg:hidden")}>{block.subtitle}</p>
						<SmartLink
							href={resolveHref(block.ctaButton?.url)}
							openInNewTab={block.ctaButton?.openInNewTab ?? false}
							className={cn(
								buttonVariants({ variant: "solid" }),
								"w-full md:w-auto h-[60px] md:h-16 mb-4 lg:mt-7 lg:mb-[22px] md:px-[30px] gap-3.5 rounded-full text-xl font-medium max-lg:bg-white max-lg:text-brand-primary",
							)}
						>
							{block.ctaButton?.text}
							<ArrowUpRight aria-hidden className="size-[22px]" />
						</SmartLink>
						<p className="m-0 text-[17px] leading-7 md:text-lg">
							{texts.free}{" "}
							<SmartLink href="/blog" className={quietLinkClassName}>
								{texts.lessons}
							</SmartLink>
							,{" "}
							<SmartLink href="/timer" className={quietLinkClassName}>
								{texts.timer}
							</SmartLink>
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
