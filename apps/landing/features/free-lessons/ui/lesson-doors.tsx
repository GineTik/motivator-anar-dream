"use client";

import { useState } from "react";

import type { BlogPage } from "@/payload-types";
import { useLocale } from "@/shared/lib/i18n/use-locale";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";
import { DOOR_CLASSES } from "../model/door-classes";

const DAY = { en: "Day", ru: "День" };

/** Wide screens open one door at a time; smaller ones swipe through open doors. */
export function LessonDoors({ lessons }: { lessons: BlogPage["day1"][] }) {
	const locale = useLocale();
	const [openIndex, setOpenIndex] = useState(0);

	return (
		<ol className="list-none mt-9 sm:mt-11 mb-0 -mx-4 sm:-mx-5 px-4 sm:px-5 xl:mx-0 xl:px-0 flex gap-3 xl:gap-[15px] overflow-x-auto xl:overflow-visible snap-x snap-mandatory scroll-px-4 sm:scroll-px-5 [scrollbar-width:none]">
			{lessons.map(({ title, text, buttonText, url }, index) => {
				const isOpen = index === openIndex;

				return (
					<li
						key={index}
						style={{ animationDelay: `${index * 90}ms` }}
						className={cn(
							"animate-rise motion-reduce:animate-none shrink-0 snap-start w-[300px] sm:w-[360px] xl:shrink xl:min-w-0 xl:transition-[width] xl:duration-500 xl:ease-out motion-reduce:transition-none",
							isOpen ? "xl:w-[440px]" : "xl:w-[175px]",
						)}
					>
						<SmartLink
							href={url}
							onMouseEnter={() => setOpenIndex(index)}
							onFocus={() => setOpenIndex(index)}
							className={cn(
								"group relative block h-[560px] overflow-hidden no-underline bg-linear-to-b rounded-b-[20px] rounded-t-[150px] sm:rounded-t-[180px] xl:transition-[border-radius] xl:duration-500 xl:ease-out motion-reduce:transition-none outline-offset-4 focus-visible:outline-3 focus-visible:outline-brand-purple",
								isOpen ? "xl:rounded-t-[220px]" : "xl:rounded-t-[88px]",
								DOOR_CLASSES[index],
							)}
						>
							{/* Drawn at one size: a wider door shows more of it, down to where the text begins. */}
							<img
								src={`/lessons/day-${index + 1}.svg`}
								alt=""
								width={480}
								height={560}
								className={cn(
									"absolute top-0 left-1/2 -translate-x-1/2 max-w-none [mask-image:linear-gradient(#000_58%,#0006_84%,transparent)] [mask-repeat:no-repeat] [mask-size:100%_54%] xl:transition-[mask-size] xl:duration-500 xl:ease-out motion-reduce:transition-none",
									!isOpen && "xl:[mask-size:100%_74%]",
								)}
							/>
							<div
								className={cn(
									"absolute left-7 right-7 sm:left-10 sm:right-10 xl:left-11 xl:right-auto xl:w-[352px] bottom-9 xl:transition-opacity xl:duration-300 xl:delay-200 xl:starting:opacity-0",
									!isOpen && "xl:hidden",
								)}
							>
								<div>
									{DAY[locale]} {index + 1}
								</div>
								<h2 className="mt-0.5 mb-2 text-[32px] leading-9 xl:text-[40px] xl:leading-[44px] font-medium tracking-[-0.03em] text-balance">
									{title}
								</h2>
								<p className="mt-0 mb-5 text-[17px] leading-[26px] xl:text-lg xl:leading-7 opacity-90">
									{text}
								</p>
								<span
									className={buttonVariants({
										variant: "white",
										className:
											"group-hover:bg-brand-shadow-overlay-end max-[479px]:py-3 md:py-3 md:px-7 text-lg",
									})}
								>
									{buttonText}
								</span>
							</div>
							{!isOpen && (
								<div className="hidden xl:block absolute left-5 right-3 bottom-9 transition-opacity duration-300 delay-200 starting:opacity-0">
									<div>
									{DAY[locale]} {index + 1}
								</div>
									<div className="mt-1 text-[23px] leading-[27px] font-medium tracking-[-0.02em]">
										{title}
									</div>
								</div>
							)}
						</SmartLink>
					</li>
				);
			})}
		</ol>
	);
}
