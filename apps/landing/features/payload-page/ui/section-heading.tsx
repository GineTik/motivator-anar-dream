import { cn } from "@/shared/lib/utils";

interface SectionHeadingProps {
	children: string;
	className?: string;
}

/** The title of a page section, the same size in every one. */
export function SectionHeading({ children, className }: SectionHeadingProps) {
	return (
		<h2
			className={cn(
				"m-0 text-center text-balance text-brand-primary font-medium tracking-[-0.02em] text-4xl leading-[44px] sm:text-[40px] sm:leading-[48px] xl:text-[44px] xl:leading-[52px]",
				className,
			)}
		>
			{children}
		</h2>
	);
}
