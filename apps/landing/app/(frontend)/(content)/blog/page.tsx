import type { Metadata } from "next";

import { DaySteps, LessonDoors, NextStages } from "@/features/free-lessons";
import { TimerPreview } from "@/features/meditation-timer";
import { cn } from "@/shared/lib/utils";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";

export const metadata: Metadata = {
	title: "Пять бесплатных дней практики | Anar Dreams",
	description:
		"Пять бесплатных частей книги «Истина» от OmneThea, по одной в день, и таймер для медитации.",
};

const HEADING =
	"m-0 text-4xl leading-[39px] lg:text-[52px] lg:leading-[55px] font-medium tracking-[-0.03em] text-balance";

export default function BlogPage() {
	return (
		<div className="relative overflow-clip px-4 sm:px-5 pt-32 sm:pt-[164px] pb-16 sm:pb-24 text-lg leading-7">
			<div
				aria-hidden
				className="absolute inset-x-0 top-0 h-[940px] bg-[url(/sky.avif)] bg-cover bg-[position:50%_30%] [mask-image:linear-gradient(#000_72%,transparent)]"
			/>
			<div className="relative max-w-[1200px] mx-auto">
				<header className="flex flex-col md:flex-row md:items-end justify-between gap-5">
					<h1 className="m-0 shrink-0 text-[52px] leading-[52px] sm:text-[84px] sm:leading-[84px] font-medium tracking-[-0.03em]">
						Пять дней,
						<br />
						пять дверей
					</h1>
					<p className="m-0 md:w-[300px] lg:w-[400px] md:pb-2">
						Начало книги «Истина», по одной части в день. Читай бесплатно на
						OmneThea, без регистрации.
					</p>
				</header>

				<LessonDoors />

				<div className="mt-[72px] lg:mt-[120px] flex flex-col gap-[72px] lg:gap-[120px]">
					<section className="grid md:grid-cols-2 gap-7 md:gap-10 lg:gap-20 items-center">
						<div className="animate-reveal aspect-square rounded-[32px] bg-[url(/lessons/day-4.svg),linear-gradient(#e9cdf0,#ffe3d6)] bg-[position:50%_20px,0_0] bg-[size:auto_121%,auto] bg-no-repeat" />
						<div className="animate-reveal">
							<h2 className={cn(HEADING, "mb-6 lg:mb-9")}>Как проходит один день</h2>
							<DaySteps />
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
							<h2 className={HEADING}>Пять тихих минут после чтения</h2>
							<p className="max-w-[480px] mt-[18px] mb-7 text-brand-primary-alpha text-pretty">
								Прочитанное легко забыть. Посиди с ним: чаша прозвучит в начале и
								в конце, а между ними можно включить дождь, море или птиц.
							</p>
							<SmartLink href="/timer" className={buttonVariants({ className: "text-lg" })}>
								Открыть таймер
							</SmartLink>
						</div>
					</section>

					<NextStages />

					<section className="animate-reveal grid lg:grid-cols-3 gap-3 lg:gap-12 rounded-[28px] bg-[#f5f2ff] px-6 py-7 lg:px-11 lg:py-10 text-[17px] leading-[26px] text-brand-primary-alpha">
						<h2 className="m-0 text-2xl leading-8 lg:text-[26px] font-medium tracking-[-0.025em] text-brand-primary">
							Важно знать заранее
						</h2>
						<p className="m-0 text-pretty">
							Книга не заменяет врача и психотерапевта. Если у тебя когда-либо
							были психотические эпизоды, не проходи этот путь в одиночку.
						</p>
						<p className="m-0 text-pretty">
							Если тревога нарастает день ото дня, остановись и сделай перерыв на
							несколько дней.
						</p>
					</section>
				</div>
			</div>
		</div>
	);
}
