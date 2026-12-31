import { cn } from "@/shared/lib/utils";
import { getSessionTicks } from "../lib/session-scale";
import { RulerTick } from "./ruler-tick";

interface SessionRulerProps {
	minutes: number;
	elapsedSeconds: number;
	hasLabels?: boolean;
}

/** The minutes ruler zoomed in on one session: passed ticks light up behind the marker. */
export function SessionRuler({
	minutes,
	elapsedSeconds,
	hasLabels = true,
}: SessionRulerProps) {
	return (
		<div aria-hidden className={cn("relative", hasLabels ? "h-[72px]" : "h-10")}>
			{getSessionTicks(minutes).map(({ seconds, isMajor, label }) => (
				<RulerTick
					key={seconds}
					at={seconds / (minutes * 60)}
					size={isMajor ? "major" : "minor"}
					label={hasLabels ? label : null}
					className={cn(
						"transition-colors duration-700",
						seconds > elapsedSeconds && (isMajor ? "text-white/60" : "text-white/35"),
					)}
				/>
			))}
			<RulerTick
				at={elapsedSeconds / (minutes * 60)}
				size="marker"
				className="transition-[left] duration-1000 ease-linear motion-reduce:transition-none"
			/>
		</div>
	);
}
