import { cn } from "@/shared/lib/utils";

const HEIGHTS = { minor: "h-3.5", major: "h-[22px]", marker: "h-9" };

interface RulerTickProps {
	/** Position along the ruler, from 0 to 1. */
	at: number;
	size: keyof typeof HEIGHTS;
	label?: string | null;
	className?: string;
}

/** Stands on the ruler's baseline, 40px below its top, with the label underneath. */
export function RulerTick({ at, size, label, className }: RulerTickProps) {
	return (
		<div
			style={{ left: `${at * 100}%` }}
			className={cn("absolute top-0 h-10 w-0 flex items-end justify-center", className)}
		>
			<div
				className={cn(
					"shrink-0 rounded-full bg-current",
					HEIGHTS[size],
					size === "marker" ? "w-1" : "w-0.5",
				)}
			/>
			{label && (
				<span className="absolute top-12 text-base leading-6 tabular-nums">{label}</span>
			)}
		</div>
	);
}
