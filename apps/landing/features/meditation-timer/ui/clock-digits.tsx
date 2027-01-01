import { formatTime } from "../lib/format-time";

/** The font has no digits of equal width, so each one gets its own slot and the running time does not shake. */
export function ClockDigits({ seconds }: { seconds: number }) {
	return [...formatTime(seconds)].map((character, index) => (
		<span
			key={index}
			className={character === ":" ? undefined : "inline-block w-[0.645em] text-center"}
		>
			{character}
		</span>
	));
}
