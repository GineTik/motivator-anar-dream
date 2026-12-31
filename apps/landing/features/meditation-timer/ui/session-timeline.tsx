import { cn } from "@/shared/lib/utils";
import { formatTime } from "../lib/format-time";

const DOT_CLASSES = {
	oneBell: "bg-brand-purple ring-[7px] ring-brand-purple/15",
	twoBells:
		"bg-brand-purple shadow-[0_0_0_7px_#594bec33,0_0_0_15px_#594bec1c]",
	moment: "bg-white",
};

interface TimelineEvent {
	at: number;
	dot: keyof typeof DOT_CLASSES;
	title: string;
	text: string;
}

const MOMENTS: TimelineEvent[] = [
	{
		at: 0,
		dot: "oneBell",
		title: "Один удар чаши",
		text: "Сядь или ляг так, как удобно. Глаза можно закрыть или оставить открытыми.",
	},
	{
		at: 30,
		dot: "moment",
		title: "Мысли уводят",
		text: "Так бывает у всех, и не один раз. Просто заметь мысль.",
	},
	{
		at: 31,
		dot: "moment",
		title: "Ты возвращаешься",
		text: "К дыханию, к стопам на полу, к звукам вокруг. Каждое возвращение и есть практика.",
	},
];

interface SessionTimelineProps {
	totalSeconds: number;
	elapsedSeconds: number;
	isRunning: boolean;
}

export function SessionTimeline({
	totalSeconds,
	elapsedSeconds,
	isRunning,
}: SessionTimelineProps) {
	const events: TimelineEvent[] = [
		...MOMENTS,
		{
			at: totalSeconds,
			dot: "twoBells",
			title: "Два удара чаши",
			text: "Вот и всё. Побудь так ещё немного, прежде чем встать.",
		},
	];

	return (
		<ol className="list-none m-0 p-0">
			{events.map(({ at, dot, title, text }, index) => {
				const next = events[index + 1];

				return (
					<li key={title} className="relative pl-20 lg:pl-24 pb-9 last:pb-0">
						{next && (
							<Segment
								progress={Math.min(1, Math.max(0, (elapsedSeconds - at) / (next.at - at)))}
								isRunning={isRunning}
							/>
						)}
						<time className="absolute left-0 top-0.5 w-10 lg:w-[50px] text-right text-base lg:text-lg leading-7 font-medium tabular-nums text-brand-purple">
							{formatTime(at)}
						</time>
						<span
							aria-hidden
							className={cn(
								"absolute left-[47px] lg:left-[60px] top-[9px] size-[18px] rounded-full border-2 border-brand-purple",
								DOT_CLASSES[dot],
							)}
						/>
						<h3 className="m-0 mb-1.5 text-[26px] leading-[30px] lg:text-[28px] lg:leading-8 font-medium tracking-[-0.03em]">
							{title}
						</h3>
						<p className="m-0 text-brand-primary-alpha">{text}</p>
					</li>
				);
			})}
		</ol>
	);
}

/** The line from one event's dot to the next, filled up to the current moment. */
function Segment({ progress, isRunning }: { progress: number; isRunning: boolean }) {
	return (
		<div
			aria-hidden
			className="absolute left-[55px] lg:left-[68px] top-[18px] h-full w-0.5 bg-brand-purple/20"
		>
			<div
				style={{ height: `${progress * 100}%` }}
				className={cn(
					"relative bg-brand-purple transition-[height] motion-reduce:transition-none",
					isRunning ? "duration-1000 ease-linear" : "duration-300 ease-out",
				)}
			>
				<div
					className={cn(
						"absolute z-10 -bottom-2.5 -left-[9px] size-5 rounded-full bg-brand-purple border-4 border-white shadow-[0_0_0_2px_#594bec,0_0_0_9px_#594bec2e] transition-[opacity,scale] duration-500",
						(progress === 0 || progress === 1) && "opacity-0 scale-50",
					)}
				/>
			</div>
		</div>
	);
}
