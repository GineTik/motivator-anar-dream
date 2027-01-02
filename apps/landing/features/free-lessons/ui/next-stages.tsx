import type { BlogPage } from "@/payload-types";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";

const STAGES = Array.from({ length: 10 }, (_, index) => index + 1);

/** The free days are the first stage of the book; the other nine wait behind closed doors. */
export function NextStages({ heading, text, buttonText, url }: BlogPage["book"]) {
	return (
		<section className="animate-reveal">
			<div className="grid md:grid-cols-2 gap-4 md:gap-10 lg:gap-20">
				<h2 className="m-0 text-4xl leading-[39px] lg:text-[52px] lg:leading-[55px] font-medium tracking-[-0.03em] whitespace-pre-line">
					{heading}
				</h2>
				<div>
					<p className="mt-0 mb-6 text-brand-primary-alpha text-pretty">
						{text}
					</p>
					<SmartLink href={url} className={buttonVariants({ className: "text-lg" })}>
						{buttonText}
					</SmartLink>
				</div>
			</div>
			<ol
				aria-hidden
				className="list-none mt-9 lg:mt-14 mb-0 p-0 grid grid-cols-5 lg:grid-cols-10 gap-2.5 lg:gap-3.5"
			>
				{STAGES.map((stage) => (
					<li
						key={stage}
						className={cn(
							"h-[104px] sm:h-[190px] pb-2.5 sm:pb-4 flex items-end justify-center rounded-t-[100px] rounded-b-[14px] text-lg sm:text-[22px] font-medium",
							stage === 1
								? "text-white bg-[linear-gradient(#4a38bf00_45%,#4a38bf_78%),url(/lessons/day-1.svg),linear-gradient(#250a63,#5a49d8)] bg-[position:50%_0] bg-[size:auto,auto_150%,auto] bg-no-repeat"
								: "text-brand-purple border-[1.5px] border-brand-purple/30",
						)}
					>
						{stage}
					</li>
				))}
			</ol>
		</section>
	);
}
