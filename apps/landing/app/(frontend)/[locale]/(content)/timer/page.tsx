import type { Metadata } from "next";
import { getPayload } from "payload";

import { MeditationTimer } from "@/features/meditation-timer";
import config from "@/payload.config";
import type { Locale } from "@/shared/lib/i18n/locales";
import { findSeoTexts } from "@/shared/lib/seo/find-seo-texts";
import { pageMetadata } from "@/shared/lib/seo/page-metadata";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";

const TEXTS = {
	en: {
		title: "Meditation timer | Anar Dreams",
		description:
			"A free meditation timer: 1 to 30 minutes, a singing bowl at the start and the end, and sounds of nature.",
		howLong: "How long to practice",
		durations: [
			{ time: "1 min", use: "A pause before a conversation" },
			{ time: "3–5 min", use: "Your first practice" },
			{ time: "10–15 min", use: "When short ones feel familiar" },
			{ time: "20–30 min", use: "Time to be in silence" },
		],
		whenToStop: "When to stop",
		care: "If anxiety grows day after day once you practice, take a break and talk to someone close or to a specialist. The timer does not replace medical or psychological help.",
		whereToBegin: "Not sure where to begin?",
		lessons: "Five free days",
	},
	ru: {
		title: "Таймер для медитации | Anar Dreams",
		description:
			"Бесплатный таймер для медитации: от 1 до 30 минут, со звуком поющей чаши в начале и в конце и звуками природы.",
		howLong: "Сколько практиковать",
		durations: [
			{ time: "1 мин", use: "Пауза перед разговором" },
			{ time: "3–5 мин", use: "Первая практика" },
			{ time: "10–15 мин", use: "Когда короткие уже привычны" },
			{ time: "20–30 мин", use: "Время побыть в тишине" },
		],
		whenToStop: "Когда остановиться",
		care: "Если после практик тревога нарастает день ото дня, сделай перерыв и поговори с близким человеком или со специалистом. Таймер не заменяет медицинскую и психологическую помощь.",
		whereToBegin: "Не знаешь, с чего начать?",
		lessons: "Пять бесплатных дней",
	},
};

interface TimerPageProps {
	params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: TimerPageProps): Promise<Metadata> {
	const { locale } = await params;
	return pageMetadata({
		...(await findSeoTexts("timer", locale, TEXTS[locale])),
		path: "/timer",
		locale,
		image: "/og/timer.jpg",
	});
}

const headingClass =
	"m-0 text-[32px] leading-9 lg:text-[44px] lg:leading-[48px] font-medium tracking-[-0.03em] text-balance";

export default async function TimerPage({ params }: TimerPageProps) {
	const { locale } = await params;
	const texts = TEXTS[locale];
	const payload = await getPayload({ config });
	const { invitation } = await payload.findGlobal({
		slug: "timer-page",
		locale,
		fallbackLocale: false,
	});

	return (
		<MeditationTimer>
			<section>
				<h2 className={headingClass}>{texts.howLong}</h2>
				<dl className="mt-3 mb-0">
					{texts.durations.map(({ time, use }) => (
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
				<h2 className={headingClass}>{texts.whenToStop}</h2>
				<p className="mt-4 mb-0 text-brand-primary-alpha">{texts.care}</p>
			</section>

			<section>
				<h2 className={headingClass}>{invitation.heading || texts.whereToBegin}</h2>
				<SmartLink
					href={invitation.url}
					className={buttonVariants({ className: "mt-5 text-lg" })}
				>
					{invitation.buttonText || texts.lessons}
				</SmartLink>
			</section>
		</MeditationTimer>
	);
}
