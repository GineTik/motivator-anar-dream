import { useLocale } from "@/shared/lib/i18n/use-locale";
import { cn } from "@/shared/lib/utils";
import { minuteForm } from "../lib/minutes-in-words";
import { MAX_MINUTES, MIN_MINUTES } from "../model/use-meditation-timer";

const TICKS = Array.from({ length: MAX_MINUTES + 1 }, (_, minute) => minute);

const SLIDER_LABELS = { en: "Minutes", ru: "Минуты" };

const LABEL = "absolute top-12 text-base leading-6 tabular-nums transition-opacity duration-300";

const toLeft = (minute: number) => `${(minute / MAX_MINUTES) * 100}%`;

interface MinutesRulerProps {
	/** How long the session is. */
	minutes: number;
	/** Where the marker stands: it slides to 0 as the session runs. */
	minutesLeft: number;
	isRunning: boolean;
	/** Without it the ruler is only for show. */
	onSelect?: (minutes: number) => void;
	hasLabels?: boolean;
}

export function MinutesRuler({
	minutes,
	minutesLeft,
	isRunning,
	onSelect,
	hasLabels = true,
}: MinutesRulerProps) {
	const locale = useLocale();
	const isMarkerAtChoice = !isRunning && minutesLeft === minutes;

	return (
		<div className={cn("relative", hasLabels ? "h-[72px]" : "h-10")}>
			{onSelect && !isRunning && (
				// The native thumb is 24px wide, so the input overhangs by half of it to line up.
				<input
					type="range"
					aria-label={SLIDER_LABELS[locale]}
					aria-valuetext={`${minutes} ${minuteForm(minutes, locale)}`}
					min={MIN_MINUTES}
					max={MAX_MINUTES}
					value={minutes}
					onChange={(event) => onSelect(Number(event.target.value))}
					// After a session the same minutes can be chosen again, which is not a change.
					onClick={(event) => onSelect(Number(event.currentTarget.value))}
					style={{ left: `calc(${toLeft(MIN_MINUTES)} - 12px)` }}
					className="peer absolute z-10 right-[-12px] h-full m-0 opacity-0 cursor-pointer touch-pan-y [&::-webkit-slider-thumb]:w-6 [&::-moz-range-thumb]:w-6"
				/>
			)}
			<div
				aria-hidden
				className="h-full rounded-lg outline-offset-8 peer-focus-visible:outline-2 peer-focus-visible:outline-white"
			>
				{TICKS.map((minute) => {
					const isMajor = minute % 5 === 0;
					const isUnused = isRunning && minute > minutesLeft;

					return (
						<div
							key={minute}
							style={{ left: toLeft(minute) }}
							className={cn(
								"absolute top-0 h-10 w-0 flex items-end justify-center transition-opacity duration-1000",
								isMajor ? "opacity-85" : "opacity-45",
								isUnused && (isMajor ? "opacity-40" : "opacity-20"),
							)}
						>
							<div
								className={cn(
									"shrink-0 w-0.5 rounded-full bg-current",
									isMajor ? "h-[22px]" : "h-3.5",
								)}
							/>
							{hasLabels && isMajor && (
								<span
									className={cn(
										LABEL,
										isMarkerAtChoice && Math.abs(minute - minutes) <= 1 && "opacity-0",
									)}
								>
									{minute}
								</span>
							)}
						</div>
					);
				})}
				<div
					style={{ left: toLeft(minutesLeft) }}
					className={cn(
						"absolute top-0 h-10 w-0 flex items-end justify-center transition-[left] motion-reduce:transition-none",
						isRunning ? "duration-1000 ease-linear" : "duration-300 ease-out",
					)}
				>
					<div className="shrink-0 h-9 w-1 rounded-full bg-current" />
					{hasLabels && (
						<span className={cn(LABEL, "font-semibold", !isMarkerAtChoice && "opacity-0")}>
							{minutes}
						</span>
					)}
				</div>
			</div>
		</div>
	);
}
