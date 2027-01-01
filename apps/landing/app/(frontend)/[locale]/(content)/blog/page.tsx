import type { Metadata } from "next";

import { ArticleList, findArticles } from "@/features/articles";
import { DaySteps, LessonDoors, NextStages } from "@/features/free-lessons";
import { TimerPreview } from "@/features/meditation-timer";
import type { Locale } from "@/shared/lib/i18n/locales";
import { findSeoTexts } from "@/shared/lib/seo/find-seo-texts";
import { pageMetadata } from "@/shared/lib/seo/page-metadata";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";

const TEXTS = {
	en: {
		title: "Five free days of practice | Anar Dreams",
		description:
			"Five free parts of the book “Truth” by OmneThea, one a day, and a meditation timer.",
		heading: ["Five days,", "five doors"],
		intro:
			"The beginning of the book “Truth”, one part a day. Read it free on OmneThea, with no sign-up.",
		day: "How one day goes",
		quiet: "Five quiet minutes after reading",
		quietText:
			"What you read is easy to forget. Sit with it: the bowl sounds at the start and the end, and in between you can have rain, the ocean or birds.",
		timer: "Open the timer",
		articles: "Read on the themes of the five days",
		care: "Good to know first",
		careDoctor:
			"The book does not replace a doctor or a psychotherapist. If you have ever had psychotic episodes, do not walk this path alone.",
		careBreak: "If anxiety grows day after day, stop and take a break for a few days.",
	},
	ru: {
		title: "Пять бесплатных дней практики | Anar Dreams",
		description:
			"Пять бесплатных частей книги «Истина» от OmneThea, по одной в день, и таймер для медитации.",
		heading: ["Пять дней,", "пять дверей"],
		intro:
			"Начало книги «Истина», по одной части в день. Читай бесплатно на OmneThea, без регистрации.",
		day: "Как проходит один день",
		quiet: "Пять тихих минут после чтения",
		quietText:
			"Прочитанное легко забыть. Посиди с ним: чаша прозвучит в начале и в конце, а между ними можно включить дождь, море или птиц.",
		timer: "Открыть таймер",
		articles: "Почитать на темы пяти дней",
		care: "Важно знать заранее",
		careDoctor:
			"Книга не заменяет врача и психотерапевта. Если у тебя когда-либо были психотические эпизоды, не проходи этот путь в одиночку.",
		careBreak:
			"Если тревога нарастает день ото дня, остановись и сделай перерыв на несколько дней.",
	},
};

interface BlogPageProps {
	params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
	const { locale } = await params;
	return pageMetadata({
		...(await findSeoTexts("blog", locale, TEXTS[locale])),
		path: "/blog",
		locale,
		image: "/og/day-1.jpg",
	});
}

const HEADING =
	"m-0 text-4xl leading-[39px] lg:text-[52px] lg:leading-[55px] font-medium tracking-[-0.03em] text-balance";

export default async function BlogPage({ params }: BlogPageProps) {
	const { locale } = await params;
	const texts = TEXTS[locale];

	return (
		<div className="relative overflow-clip px-4 sm:px-5 pt-32 sm:pt-[164px] pb-16 sm:pb-24 text-lg leading-7">
			<div
				aria-hidden
				className="absolute inset-x-0 top-0 h-[940px] bg-[url(/sky.avif)] bg-cover bg-[position:50%_30%] [mask-image:linear-gradient(#000_72%,transparent)]"
			/>
			<div className="relative max-w-[1200px] mx-auto">
				<header className="flex flex-col md:flex-row md:items-end justify-between gap-5">
					<h1 className="m-0 shrink-0 text-[52px] leading-[52px] sm:text-[84px] sm:leading-[84px] font-medium tracking-[-0.03em]">
						{texts.heading[0]}
						<br />
						{texts.heading[1]}
					</h1>
					<p className="m-0 md:w-[300px] lg:w-[400px] md:pb-2">
						{texts.intro}
					</p>
				</header>

				<LessonDoors />

				<div className="mt-[72px] lg:mt-[120px] flex flex-col gap-[72px] lg:gap-[120px]">
					<section className="grid md:grid-cols-2 gap-7 md:gap-10 lg:gap-20 items-center">
						<div className="animate-reveal aspect-square rounded-[32px] bg-[url(/lessons/day-4.svg),linear-gradient(#e9cdf0,#ffe3d6)] bg-[position:50%_20px,0_0] bg-[size:auto_121%,auto] bg-no-repeat" />
						<div className="animate-reveal">
							<h2 className={cn(HEADING, "mb-6 lg:mb-9")}>{texts.day}</h2>
							<DaySteps locale={locale} />
						</div>
					</section>

					<section className="grid md:grid-cols-2 gap-7 md:gap-10 lg:gap-20 items-center">
						{/* The same link as the button below, so only a pointer needs it. */}
						<SmartLink
							href="/timer"
							tabIndex={-1}
							aria-hidden
							className="animate-reveal block aspect-square rounded-[32px] overflow-hidden md:order-1"
						>
							<TimerPreview />
						</SmartLink>
						<div className="animate-reveal">
							<h2 className={HEADING}>{texts.quiet}</h2>
							<p className="max-w-[480px] mt-[18px] mb-7 text-brand-primary-alpha text-pretty">
								{texts.quietText}
							</p>
							<SmartLink href="/timer" className={buttonVariants({ className: "text-lg" })}>
								{texts.timer}
							</SmartLink>
						</div>
					</section>

					<ArticleList heading={texts.articles} articles={await findArticles(locale)} />

					<NextStages locale={locale} />

					<section className="animate-reveal grid lg:grid-cols-3 gap-3 lg:gap-12 rounded-[28px] bg-[#f5f2ff] px-6 py-7 lg:px-11 lg:py-10 text-[17px] leading-[26px] text-brand-primary-alpha">
						<h2 className="m-0 text-2xl leading-8 lg:text-[26px] font-medium tracking-[-0.025em] text-brand-primary">
							{texts.care}
						</h2>
						<p className="m-0 text-pretty">
							{texts.careDoctor}
						</p>
						<p className="m-0 text-pretty">
							{texts.careBreak}
						</p>
					</section>
				</div>
			</div>
		</div>
	);
}
