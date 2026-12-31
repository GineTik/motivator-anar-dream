import { minuteForm } from "../lib/minutes-in-words";
import { MAX_MINUTES, MIN_MINUTES } from "../model/use-meditation-timer";
import { RulerTick } from "./ruler-tick";

const MINUTES = Array.from(
	{ length: MAX_MINUTES - MIN_MINUTES + 1 },
	(_, index) => MIN_MINUTES + index,
);

const isMajor = (minute: number) => minute === MIN_MINUTES || minute % 5 === 0;

interface MinutesRulerProps {
	minutes: number;
	onSelect: (minutes: number) => void;
}

export function MinutesRuler({ minutes, onSelect }: MinutesRulerProps) {
	return (
		<div className="relative h-[72px]">
			{/* The native thumb is 24px wide, so the input overhangs by half of it to line up. */}
			<input
				type="range"
				aria-label="Минуты"
				aria-valuetext={`${minutes} ${minuteForm(minutes)}`}
				min={MIN_MINUTES}
				max={MAX_MINUTES}
				value={minutes}
				onChange={(event) => onSelect(Number(event.target.value))}
				className="peer absolute z-10 -left-3 w-[calc(100%+24px)] h-full m-0 opacity-0 cursor-pointer touch-pan-y [&::-webkit-slider-thumb]:w-6 [&::-moz-range-thumb]:w-6"
			/>
			<div
				aria-hidden
				className="h-full rounded-lg outline-offset-8 peer-focus-visible:outline-2 peer-focus-visible:outline-white"
			>
				{MINUTES.map((minute) => {
					const isSelected = minute === minutes;
					const at = (minute - MIN_MINUTES) / (MAX_MINUTES - MIN_MINUTES);
					const size = isSelected ? "marker" : isMajor(minute) ? "major" : "minor";

					return (
						<RulerTick
							key={minute}
							at={at}
							size={size}
							label={
								isSelected || (isMajor(minute) && Math.abs(minute - minutes) > 1)
									? String(minute)
									: null
							}
							className={
								isSelected
									? "font-semibold"
									: isMajor(minute)
										? "text-white/85"
										: "text-white/45"
							}
						/>
					);
				})}
			</div>
		</div>
	);
}
