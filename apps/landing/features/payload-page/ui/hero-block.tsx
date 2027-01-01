"use client";

import { Sunrise } from "lucide-react";

import { DriftingSky } from "@/features/living-sky/ui/drifting-sky";
import type { HeroBlock as HeroBlockType } from "@/payload-types";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";
import { useScrollAnimation, fadeInUp } from "../lib/use-scroll-animation";
import { resolveHref } from "../lib/resolve-href";
import styles from "./hero-block.module.css";
import { SectionHeading } from "./section-heading";

interface HeroBlockProps {
	block: HeroBlockType;
	/** At the top of the page its title is the title of the page; lower it is a section like the others. */
	isFirst: boolean;
}

export function HeroBlock({ block, isFirst }: HeroBlockProps) {
	const badgeIconUrl =
		typeof block.badge?.icon === "object" && block.badge.icon?.url
			? block.badge.icon.url
			: null;

	const personImageUrl =
		typeof block.personImage === "object" && block.personImage?.url
			? block.personImage.url
			: null;

	const hasOwnImage = block.picture === "ownImage";

	const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>(0.05);

	return (
		<section
			ref={sectionRef}
			className={cn(styles.hero, hasOwnImage || styles.heroAboveWater)}
		>
			<DriftingSky />
			{hasOwnImage || (
				// Photo: pexels.com/photo/13865935, free for commercial use. Its sea fades into the sky behind it.
				<img
					src="/drifting-sky/above-the-water-2000.webp"
					srcSet="/drifting-sky/above-the-water-1200.webp 1200w, /drifting-sky/above-the-water-2000.webp 2000w"
					sizes="(max-width: 640px) 800px, (max-width: 991px) 125vw, 85vw"
					alt=""
					className={styles.aboveWater}
				/>
			)}
			<div className={styles.container}>
				<div className={styles.heroWrap}>
					<div className={styles.heroContentWrap}>
						<div className={styles.heroHeaderWrap}>
							<div
								className={`${fadeInUp.transition} ${isVisible ? fadeInUp.visible : fadeInUp.hidden}`}
								style={{ transitionDelay: "0ms" }}
							>
								<div className={styles.sectionBadge}>
									<div className={styles.sectionBadgeWrap}>
										<div className={styles.sectionBadgeIconWrap}>
											<div className={styles.sectionBadgeIconBox}>
												{badgeIconUrl ? (
													<img
														src={badgeIconUrl}
														loading="lazy"
														alt=""
														className={styles.sectionBadgeIcon}
													/>
												) : (
													<Sunrise aria-hidden className="size-5 text-brand-purple" />
												)}
											</div>
											<div className={styles.sectionBadgeOutline}></div>
										</div>
										<div className={styles.sectionBadgeTextWrap}>
											<div className={styles.badgeTitle}>
												{block.badge?.text}
											</div>
										</div>
									</div>
									<div className={styles.sectionBadgeOutline}></div>
								</div>
							</div>
							<div className={styles.heroTextWrap}>
								<div
									className={`${fadeInUp.transition} ${isVisible ? fadeInUp.visible : fadeInUp.hidden}`}
									style={{ transitionDelay: "100ms" }}
								>
									<div className={styles.heroHeadingWrap}>
										{isFirst ? (
											<h1 className={styles.h1}>{block.heading}</h1>
										) : (
											<SectionHeading className="min-[992px]:text-left">{block.heading}</SectionHeading>
										)}
									</div>
								</div>
								<div
									className={`${fadeInUp.transition} ${isVisible ? fadeInUp.visible : fadeInUp.hidden}`}
									style={{ transitionDelay: "200ms" }}
								>
									<div className={styles.heroSubtitleWrap}>
										<div className={styles.paragraphText02}>
											{block.subtitle}
										</div>
									</div>
								</div>
							</div>
							<div
								className={`${fadeInUp.transition} ${isVisible ? fadeInUp.visible : fadeInUp.hidden}`}
								style={{ transitionDelay: "300ms" }}
							>
								<div className={styles.heroFormWrap}>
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
						{hasOwnImage && (
							<div
								className={`${fadeInUp.transition} ${isVisible ? fadeInUp.visible : fadeInUp.hidden}`}
								style={{ transitionDelay: "400ms" }}
							>
								<div className={styles.heroPersonWrap}>
									{personImageUrl ? (
										<img
											src={personImageUrl}
											loading="lazy"
											alt="Person"
											className={styles.heroPerson}
										/>
									) : (
										<div className={styles.personFallback}>
											<div className={styles.personSilhouette}>
												<svg
													viewBox="0 0 200 300"
													fill="none"
													xmlns="http://www.w3.org/2000/svg"
													className={styles.personSvg}
												>
													<ellipse
														cx="100"
														cy="60"
														rx="40"
														ry="45"
														fill="currentColor"
													/>
													<ellipse
														cx="100"
														cy="180"
														rx="70"
														ry="100"
														fill="currentColor"
													/>
												</svg>
											</div>
										</div>
									)}
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
