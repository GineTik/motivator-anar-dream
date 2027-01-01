import { cn } from "@/shared/lib/utils";
import styles from "./timer-scene.module.css";

/** The picture breathes all the time; a running session lights the sun and dims the rest. */
export function TimerScene({ isRunning }: { isRunning: boolean }) {
	const lit = cn("absolute inset-0 transition-opacity duration-[2000ms]", !isRunning && "opacity-0");

	return (
		<div aria-hidden className="absolute inset-0 bg-[#8a7cc4]">
			<div
				className={cn(
					styles.breath,
					"absolute inset-0 bg-[url(/meditation-scene.avif)] bg-[length:auto_114%] bg-[position:50%_96%] lg:bg-[length:auto_152%] lg:bg-[position:49%_70%]",
				)}
			/>
			<div className={lit}>
				<div className={cn(styles.glow, "absolute inset-0")} />
			</div>
			<div className="absolute inset-0 bg-[linear-gradient(#250a6300_36%,#250a63d1_92%)]" />
			<div className={cn(lit, "bg-[linear-gradient(#250a6300_30%,#250a6366)]")} />
		</div>
	);
}
