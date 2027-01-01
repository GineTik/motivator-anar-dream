"use client";

import { formatTime } from "../lib/format-time";
import { MinutesRuler } from "./minutes-ruler";
import { TimerScene } from "./timer-scene";

const MINUTES = 5;

/** A picture of the timer for other pages; it takes no input. */
export function TimerPreview() {
	return (
		<div
			aria-hidden
			className="relative size-full overflow-hidden flex flex-col justify-end p-6 sm:p-11 text-white"
		>
			<TimerScene isRunning={false} />
			<div className="relative">
				<div className="-ml-1 mb-4 sm:mb-5 text-[92px] sm:text-[136px] leading-none tabular-nums tracking-[-0.05em]">
					{formatTime(MINUTES * 60)}
				</div>
				<MinutesRuler minutes={MINUTES} minutesLeft={MINUTES} isRunning={false} />
			</div>
		</div>
	);
}
