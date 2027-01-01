"use client";

import { ArrowUpRight } from "lucide-react";

import { LivingSky } from "@/features/living-sky/ui/living-sky";
import type { HeroBlock as HeroBlockType } from "@/payload-types";
import { useLocale } from "@/shared/lib/i18n/use-locale";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";

import { resolveHref } from "../lib/resolve-href";

interface HeroBlockProps {
	block: HeroBlockType;
}

const TEXTS = {
	en: { free: "Free to start:", lessons: "five lessons", timer: "meditation timer" },
	ru: { free: "Бесплатно:", lessons: "пять уроков", timer: "таймер медитации" },
};

const containerClassName = "relative mx-auto h-full w-full max-w-[1240px] px-4 sm:px-5";
const quietLinkClassName =
	"font-medium text-inherit whitespace-nowrap underline underline-offset-[5px] decoration-1";

export function HeroBlock({ block }: HeroBlockProps) {
	const texts = TEXTS[useLocale()];

	return (
		<section className="relative isolate h-svh min-h-[640px] text-brand-primary antialiased">
			<LivingSky>
				<div className={containerClassName}>
					<h1 className="animate-rise m-0 pt-[100px] md:pt-[clamp(108px,15vh,170px)] md:-ml-1.5 text-[52px] min-[360px]:text-[58px] md:text-[clamp(64px,min(8.7vw,16vh),126px)] leading-[0.98] font-medium tracking-[-0.045em] text-balance">
						{block.heading}
					</h1>
				</div>
			</LivingSky>
			<div
				aria-hidden
				className="md:hidden absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(#250a6300,#250a63d9_50%,#250a63)]"
			/>
			<div className="absolute inset-x-0 bottom-0">
				<div className={containerClassName}>
					<div className="animate-rise [animation-delay:0.15s] pb-7 md:pb-[clamp(40px,8vh,96px)] md:ml-auto md:w-[400px] text-white md:text-brand-primary text-center md:text-left">
						<p className="m-0 text-xl leading-7 md:text-2xl md:leading-[33px] tracking-[-0.012em] text-pretty">
							{block.subtitle}
						</p>
						<SmartLink
							href={resolveHref(block.ctaButton?.url)}
							openInNewTab={block.ctaButton?.openInNewTab ?? false}
							className={cn(
								buttonVariants({ variant: "solid" }),
								"w-full md:w-auto h-[60px] md:h-16 mt-[22px] mb-4 md:mt-7 md:mb-[22px] md:px-[30px] gap-3.5 rounded-full text-xl font-medium max-md:bg-white max-md:text-brand-primary",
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
