import type { Metadata } from "next";

import { MeditationTimer } from "@/features/meditation-timer";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";

export const metadata: Metadata = {
	title: "Таймер для медитации | Anar Dreams",
	description:
		"Бесплатный таймер для медитации: от 1 до 30 минут, со звуком поющей чаши в начале и в конце и звуками природы.",
};

const DURATIONS = [
	{ time: "1 мин", use: "Пауза перед разговором" },
	{ time: "3–5 мин", use: "Первая практика" },
	{ time: "10–15 мин", use: "Когда короткие уже привычны" },
	{ time: "20–30 мин", use: "Время побыть в тишине" },
];

const headingClass =
	"m-0 text-[32px] leading-9 lg:text-[44px] lg:leading-[48px] font-medium tracking-[-0.03em] text-balance";

export default function TimerPage() {
	return (
		<MeditationTimer>
			<section>
				<h2 className={headingClass}>Сколько практиковать</h2>
				<dl className="mt-3 mb-0">
					{DURATIONS.map(({ time, use }) => (
						<div key={time} className="flex items-baseline gap-4 py-3">
							<dt className="w-[136px] lg:w-40 shrink-0 text-2xl lg:text-[28px] leading-8 font-medium tracking-[-0.02em]">
								{time}
							</dt>
							<dd className="m-0 text-brand-primary-alpha">{use}</dd>
						</div>
					))}
				</dl>
			</section>

			<section>
				<h2 className={headingClass}>Когда остановиться</h2>
				<p className="mt-4 mb-0 text-brand-primary-alpha">
					Если после практик тревога нарастает день ото дня, сделай перерыв и
					поговори с близким человеком или со специалистом. Таймер не заменяет
					медицинскую и психологическую помощь.
				</p>
			</section>

			<section>
				<h2 className={headingClass}>Не знаешь, с чего начать?</h2>
				<SmartLink
					href="/blog"
					className={buttonVariants({ className: "mt-5 text-lg" })}
				>
					Пять бесплатных дней
				</SmartLink>
			</section>
		</MeditationTimer>
	);
}
