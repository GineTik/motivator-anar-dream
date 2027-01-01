"use client";

import { Compass } from "lucide-react";

import type { ProcessBlock as ProcessBlockType } from "@/payload-types";
import Image from "next/image";
import { useState } from "react";
import { useScrollAnimation, fadeClass } from "../lib/use-scroll-animation";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";
import { resolveHref } from "../lib/resolve-href";
import { TabSymbol } from "./tab-symbol";

interface ProcessBlockProps {
	block: ProcessBlockType;
}

export function ProcessBlock({ block }: ProcessBlockProps) {
	const [activeTab, setActiveTab] = useState(0);

	const badgeIconUrl =
		typeof block.badge?.icon === "object" && block.badge.icon?.url
			? block.badge.icon.url
			: null;

	const tabs = block.tabs || [];
	const currentTab = tabs[activeTab];

	const { ref: headerRef, isVisible: isHeaderVisible } =
		useScrollAnimation<HTMLDivElement>();
	const { ref: tabsRef, isVisible: isTabsVisible } =
		useScrollAnimation<HTMLDivElement>();
	const { ref: contentRef, isVisible: isContentVisible } =
		useScrollAnimation<HTMLDivElement>();

	return (
		<section className="relative py-16 md:py-20 lg:py-24">
			<div className="relative z-[1] max-w-[1184px] mx-auto px-4">
				<div className="w-full">
					{/* Header Content */}
					<div
						ref={headerRef}
						className="flex flex-col justify-start items-center max-w-[503px] mx-auto mb-8 md:mb-10 lg:mb-12"
					>
						{/* Badge */}
						<div
							className={`flex justify-center items-center p-[0.82px] rounded-full relative shadow-[2.88px_25.11px_19.72px_rgba(93,72,236,0.04)] ${fadeClass(isHeaderVisible)}`}
						>
							<div className="relative z-[1] flex gap-2 bg-white rounded-full justify-center items-center px-[14.82px] py-[3.33px] pl-[3.71px]">
								<div className="rounded-full w-auto md:w-10 lg:w-[50.63px] p-[0.82px] relative shadow-[0_4.12px_6.26px_rgba(97,83,238,0.1)]">
									<div className="relative z-[1] bg-white bg-gradient-to-b from-brand-feature-icon-gradient-from to-brand-badge-gradient-to rounded-full flex justify-center items-center w-8 h-6 md:w-10 md:h-8 lg:w-[50px] lg:h-[33px]">
										{badgeIconUrl ? (
											<img
												src={badgeIconUrl}
												loading="lazy"
												alt=""
												className="relative z-[2] w-auto h-auto md:w-[15px] lg:w-auto drop-shadow-[0_4.53px_7px_rgba(97,83,238,0.31)]"
											/>
										) : (
											<Compass aria-hidden className="size-4 text-brand-purple" />
										)}
									</div>
									<div className="opacity-[0.14] bg-gradient-to-b from-brand-badge-outline-from to-brand-badge-outline-to rounded-full absolute inset-0"></div>
								</div>
								<div className="flex">
									<div className="text-brand-primary tracking-[-0.03em] text-sm leading-[22px] md:text-base md:leading-6">
										{block.badge?.text}
									</div>
								</div>
							</div>
							<div className="opacity-[0.14] bg-gradient-to-b from-brand-badge-border-from to-brand-badge-border-to rounded-full absolute inset-0"></div>
						</div>

						{/* Heading and Subtitle */}
						<div
							className={`flex flex-col gap-4 md:gap-5 justify-start items-center w-full mt-5 ${fadeClass(isHeaderVisible)}`}
							style={{ transitionDelay: "100ms" }}
						>
							<div>
								<h2 className="text-brand-primary tracking-[-0.02em] mt-0 mb-0 text-4xl md:text-5xl lg:text-[52px] font-medium leading-[44px] md:leading-[56px] lg:leading-[60px] text-center">
									{block.heading}
								</h2>
							</div>
							<div>
								<div className="text-brand-testimonial-tagline mb-0 text-base leading-6 text-center">
									{block.subtitle}
								</div>
							</div>
						</div>
					</div>

					{/* Tabs */}
					<div ref={tabsRef} className="mt-8 md:mt-10 lg:mt-12">
						<div className="flex flex-col justify-start items-center">
							{/* Tab Menu */}
							<div
								className={`flex flex-wrap gap-2.5 md:gap-3 lg:gap-5 justify-center items-center ${fadeClass(isTabsVisible)}`}
							>
								{tabs.map((tab, index) => {
									const isActive = activeTab === index;
									const iconUrl =
										typeof tab.icon === "object" && tab.icon?.url
											? tab.icon.url
											: null;
									const iconActiveUrl =
										typeof tab.iconActive === "object" && tab.iconActive?.url
											? tab.iconActive.url
											: null;

									return (
										<button
											key={index}
											onClick={() => setActiveTab(index)}
											className="bg-transparent rounded-full p-[0.82px] relative overflow-hidden cursor-pointer border-none"
										>
											<div className="relative z-[1] flex gap-2 bg-white rounded-full justify-start items-center px-3 py-1 md:px-[15px] md:py-[5px] lg:px-[16.44px] lg:py-[5.11px] pl-[5.11px] overflow-hidden">
												{(iconUrl || tab.symbol) && (
													<div className="relative z-[1] flex-none w-7 h-7 md:w-7 md:h-7 lg:w-[34px] lg:h-[34px] rounded-full p-[0.82px] overflow-hidden shadow-[0_4.12px_6.26px_rgba(97,83,238,0.1)]">
														<div className="relative z-[1] bg-white rounded-full flex justify-center items-center w-full h-full">
															<div className="flex justify-center items-center w-4 h-4 relative overflow-hidden">
																{!iconUrl && tab.symbol && (
																	<TabSymbol name={tab.symbol} />
																)}
																{iconUrl && (
																	<img
																		src={iconUrl}
																		alt=""
																		className="absolute transition-opacity duration-300"
																		style={{
																			opacity: isActive ? 0 : 1,
																		}}
																	/>
																)}
																{iconActiveUrl && (
																	<img
																		src={iconActiveUrl}
																		alt=""
																		className="absolute transition-opacity duration-300"
																		style={{
																			opacity: isActive ? 1 : 0,
																		}}
																	/>
																)}
															</div>
															<div className="opacity-[0.17] bg-gradient-to-b from-brand-feature-icon-gradient-from to-[rgba(89,75,236,0.6)] rounded-full absolute inset-0"></div>
														</div>
														<div className="bg-gradient-to-b from-brand-badge-outline-from to-brand-badge-outline-to absolute inset-0"></div>
													</div>
												)}
												<div className="relative z-[1] text-brand-primary tracking-[-0.01em] text-sm leading-[22px] md:text-base md:leading-6 font-medium">
													{tab.title}
												</div>
												<div
													className="bg-gradient-to-b from-brand-feature-icon-gradient-from to-brand-badge-gradient-to absolute inset-0 transition-opacity duration-300"
													style={{
														opacity: isActive ? 1 : 0,
													}}
												></div>
											</div>
											<div className="opacity-[0.14] bg-gradient-to-b from-brand-badge-border-from to-brand-badge-border-to absolute inset-0"></div>
										</button>
									);
								})}
							</div>

							{/* Tab Content */}
							<div
								ref={contentRef}
								className="w-full mt-10 md:mt-12 lg:mt-[60px] mx-auto max-w-[1000px]"
							>
								{currentTab && (
									<div
										className={`flex flex-col-reverse md:flex-row gap-8 md:gap-8 lg:gap-10 justify-between items-center ${fadeClass(isContentVisible)}`}
										style={{ transitionDelay: "100ms" }}
									>
										{/* Left Content */}
										<div className="flex flex-col justify-center max-md:items-center items-start w-full md:w-1/2 md:max-w-1/2">
											<div className="rounded-full p-[0.82px] relative overflow-hidden shadow-[2.88px_25.11px_19.72px_rgba(93,72,236,0.04)]">
												<div className="relative z-[1] bg-white rounded-full px-4 py-[5px] md:px-5 md:py-[6px] lg:px-[22px] lg:py-2">
													<div className="text-brand-primary tracking-[-0.03em] text-base leading-6">
														{currentTab.badge}
													</div>
												</div>
												<div className="opacity-[0.14] bg-gradient-to-b from-brand-badge-border-from to-brand-badge-border-to absolute inset-0"></div>
											</div>
											<div className="w-full mt-[14px] md:mt-4 lg:mt-5">
												<div className="max-w-full">
													<h3 className="text-brand-primary tracking-[-0.02em] mt-0 mb-0 text-2xl md:text-[32px] lg:text-[42px] font-medium leading-8 md:leading-10 lg:leading-[50px] max-md:text-center">
														{currentTab.heading}
													</h3>
												</div>
												<div className="text-brand-testimonial-tagline mt-2 md:mt-4 lg:mt-5 mb-0 text-base leading-6 max-md:text-center">
													{currentTab.description}
												</div>
											</div>
											<div className="mt-6 md:mt-6 lg:mt-[30px]">
												<SmartLink
													href={resolveHref(currentTab?.url)}
													className={buttonVariants({ variant: "gradient" })}
												>
													{currentTab.buttonText}
												</SmartLink>
											</div>
										</div>

										{/* All pictures stand ready, so a tab switches at once */}
										<div className="relative w-full md:w-1/2 lg:w-[443px] max-md:aspect-[9/8] md:h-[380px] lg:h-[395px] shrink-0 rounded-xl border-4 border-brand-testimonial-border bg-[url(/backgrounds/clouds.avif)] bg-cover overflow-hidden shadow-[0_10px_65px_-8px_rgba(176,184,210,0.4)]">
											{tabs.map(
												({ id, image, heading }, index) =>
													typeof image === "object" &&
													image?.url && (
														<Image
															key={id}
															src={image.url}
															alt={heading}
															aria-hidden={index !== activeTab}
															fill
															sizes="(min-width: 1024px) 443px, (min-width: 768px) 50vw, 100vw"
															className={cn(
																"object-cover transition-opacity duration-500",
																index !== activeTab && "opacity-0",
															)}
														/>
													),
											)}
										</div>
									</div>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
