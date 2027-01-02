import { ArrowRight } from "lucide-react";

import { DOOR_CLASSES } from "@/features/free-lessons";
import type { Article } from "@/payload-types";
import { cn } from "@/shared/lib/utils";
import { SmartLink } from "@/shared/ui/smart-link";

interface ArticleListProps {
	heading: string;
	articles: Article[];
}

export function ArticleList({ heading, articles }: ArticleListProps) {
	if (!articles.length) return null;

	return (
		<section className="animate-reveal">
			<h2 className="m-0 text-4xl leading-[39px] lg:text-[52px] lg:leading-[55px] font-medium tracking-[-0.03em] text-balance">
				{heading}
			</h2>
			<ul className="list-none mt-5 lg:mt-8 mb-0 p-0">
				{articles.map(({ id, slug, day, title, description }) => (
					<li key={id} className="border-0 border-b border-solid border-brand-primary/15 last:border-none">
						<SmartLink
							href={`/blog/${slug}`}
							className="group flex items-center gap-5 lg:gap-9 py-5 lg:py-7 text-inherit no-underline rounded-xl outline-offset-4 focus-visible:outline-3 focus-visible:outline-brand-purple"
						>
							<ArticleArch day={day} className="w-[68px] h-[88px] lg:w-[92px] lg:h-[116px] rounded-t-[34px] lg:rounded-t-[46px] rounded-b-xl" />
							<span className="grow grid lg:grid-cols-2 gap-x-10 gap-y-1.5 items-center">
								<span className="text-2xl leading-[29px] lg:text-[30px] lg:leading-9 font-medium tracking-[-0.025em] text-balance transition-colors duration-300 group-hover:text-brand-purple">
									{title}
								</span>
								<span className="max-sm:hidden text-brand-primary-alpha text-pretty">{description}</span>
							</span>
							<ArrowRight
								aria-hidden
								className="max-sm:hidden shrink-0 size-6 text-brand-purple transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none"
							/>
						</SmartLink>
					</li>
				))}
			</ul>
		</section>
	);
}

/** The door of the article's day, as a small picture. */
export function ArticleArch({ day, className }: { day: number; className?: string }) {
	return (
		<span
			aria-hidden
			className={cn(
				"relative block shrink-0 overflow-hidden bg-linear-to-b",
				DOOR_CLASSES[day - 1],
				className,
			)}
		>
			<img
				src={`/lessons/day-${day}.svg`}
				alt=""
				className="absolute top-[6%] left-1/2 -translate-x-1/2 h-full max-w-none"
			/>
		</span>
	);
}
