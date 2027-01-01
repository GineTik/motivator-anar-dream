"use client";

import { type ReactNode, useRef } from "react";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { formatTime } from "../lib/format-time";
import { minuteForm, minutesInWords } from "../lib/minutes-in-words";
import { useIsOnScreen } from "../model/use-is-on-screen";
import { useMeditationTimer } from "../model/use-meditation-timer";
import { MinutesRuler } from "./minutes-ruler";
import { SessionTimeline } from "./session-timeline";
import { SoundSelect } from "./sound-select";
import { TimerScene } from "./timer-scene";

const ACTION_LABELS = { idle: "Начать", running: "Стоп", finished: "Ещё раз" };

interface MeditationTimerProps {
	/** Page sections that follow the session timeline. */
	children?: ReactNode;
}

export function MeditationTimer({ children }: MeditationTimerProps) {
	const {
		minutes,
		status,
		secondsLeft,
		sound,
		start,
		stop,
		selectMinutes,
		selectSound,
	} = useMeditationTimer();
	const controlsRef = useRef<HTMLDivElement>(null);
	const areControlsOnScreen = useIsOnScreen(controlsRef);

	const isRunning = status === "running";
	const elapsedSeconds = minutes * 60 - secondsLeft;
	const toggle = isRunning ? stop : start;
	const isPinned = status !== "idle" && !areControlsOnScreen;

	return (
		<div className="grid lg:grid-cols-2 bg-[#f5f2ff] text-lg leading-7">
			<section
				aria-label="Таймер для медитации"
				className="relative lg:sticky lg:top-0 has-[[aria-expanded=true]]:z-50 h-[85svh] min-h-[560px] lg:h-svh flex flex-col justify-end px-6 pb-5 sm:px-10 lg:px-[60px] lg:pb-14 text-white overflow-hidden"
			>
				<TimerScene isRunning={isRunning} />
				<div className="relative animate-rise motion-reduce:animate-none">
					<div
						aria-live="polite"
						className={cn(
							"mb-2 transition-[opacity,visibility,translate] duration-700 ease-out",
							status !== "finished" && "invisible opacity-0 translate-y-2",
						)}
					>
						Практика завершена
					</div>
					<SoundSelect sound={sound} onSelect={selectSound} />
					<div
						ref={controlsRef}
						className="flex items-end justify-between gap-2 sm:gap-4 mb-5 lg:mb-[26px]"
					>
						<div
							role="timer"
							className="-ml-1 text-[min(84px,calc(36vw-56px))] sm:text-[120px] lg:text-[min(156px,10.8vw)] leading-none tabular-nums tracking-[-0.05em]"
						>
							{formatTime(secondsLeft)}
						</div>
						<Button
							type="button"
							variant="white"
							className="h-[58px] min-w-[116px] sm:min-w-[150px] shrink-0 text-lg"
							onClick={toggle}
						>
							<span
								key={status}
								className="transition-opacity duration-500 starting:opacity-0"
							>
								{ACTION_LABELS[status]}
							</span>
						</Button>
					</div>
					<MinutesRuler
						minutes={minutes}
						minutesLeft={secondsLeft / 60}
						isRunning={isRunning}
						onSelect={selectMinutes}
					/>
				</div>
			</section>

			<div
				aria-hidden={!isPinned}
				inert={!isPinned}
				className={cn(
					"lg:hidden fixed z-20 inset-x-0 top-0 h-[132px] px-6 pt-3 text-white bg-[linear-gradient(#250a6340,#250a63d9),url(/meditation-scene.webp)] bg-cover bg-[position:50%_40%] transition-[translate,visibility] duration-500 ease-out motion-reduce:transition-none",
					!isPinned && "invisible -translate-y-full",
				)}
			>
				<div className="flex items-start justify-between">
					<div className="-ml-0.5 text-[56px] leading-none tabular-nums tracking-[-0.05em]">
						{formatTime(secondsLeft)}
					</div>
					<Button
						type="button"
						variant="white"
						className="h-[46px] text-lg"
						onClick={toggle}
					>
						{ACTION_LABELS[status]}
					</Button>
				</div>
				<div className="mt-3">
					<MinutesRuler
						minutes={minutes}
						minutesLeft={secondsLeft / 60}
						isRunning={isRunning}
						hasLabels={false}
					/>
				</div>
			</div>

			<div className="px-6 sm:px-10 lg:px-[min(80px,5.5vw)] pt-7 lg:pt-[148px] pb-16 lg:pb-24">
				<div className="max-w-[520px] flex flex-col gap-14 animate-rise [animation-delay:150ms] motion-reduce:animate-none">
					<section>
						<h1 className="m-0 mb-3.5 text-4xl leading-[39px] lg:text-[60px] lg:leading-[62px] font-medium tracking-[-0.03em] text-balance">
							{minuteForm(minutes) === "минута" ? "Как проходит" : "Как проходят"}{" "}
							{minutesInWords(minutes)}
						</h1>
						<p className="mt-0 mb-8 text-brand-primary-alpha">
							Бесплатный таймер для медитации, без регистрации.
						</p>
						<SessionTimeline
							totalSeconds={minutes * 60}
							elapsedSeconds={elapsedSeconds}
							isRunning={isRunning}
						/>
						<p className="mt-9 mb-0 text-brand-primary-alpha">
							Не закрывай страницу во время практики: на заблокированном телефоне
							последний звук может прозвучать, только когда ты вернёшься.
						</p>
					</section>
					{children}
				</div>
			</div>
		</div>
	);
}
