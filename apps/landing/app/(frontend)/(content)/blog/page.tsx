import type { Metadata } from "next";

import { LessonDoors } from "@/features/free-lessons";
import { buttonVariants } from "@/shared/ui/button";
import { SmartLink } from "@/shared/ui/smart-link";

export const metadata: Metadata = {
	title: "Пять бесплатных дней практики | Anar Dreams",
	description:
		"Пять бесплатных частей книги «Истина» от OmneThea, по одной в день, и таймер для медитации.",
};

export default function BlogPage() {
	return (
		<div className="relative overflow-hidden px-4 sm:px-5 pt-32 sm:pt-[164px] pb-16 sm:pb-24 text-lg leading-7">
			<div
				aria-hidden
				className="absolute inset-x-0 top-0 h-[940px] bg-[url(/sky.avif)] bg-cover bg-[position:50%_30%] [mask-image:linear-gradient(#000_72%,transparent)]"
			/>
			<div className="relative max-w-[1200px] mx-auto">
				<header className="flex flex-col md:flex-row md:items-end justify-between gap-5">
					<h1 className="m-0 text-[52px] leading-[52px] sm:text-[84px] sm:leading-[84px] font-medium tracking-[-0.03em]">
						Пять дней,
						<br />
						пять дверей
					</h1>
					<p className="m-0 md:w-[400px] md:pb-2">
						Начало книги «Истина», по одной части в день. Читай бесплатно на
						OmneThea, без регистрации.
					</p>
				</header>

				<LessonDoors />

				<section className="relative mt-14 sm:mt-20 min-h-[440px] md:min-h-[300px] rounded-[32px] overflow-hidden bg-[url(/meditation-scene.webp)] bg-cover bg-[position:50%_42%] text-white p-7 sm:p-14 flex flex-col md:flex-row justify-between gap-8">
					<div
						aria-hidden
						className="absolute inset-0 bg-[linear-gradient(#250a63d9,#250a6300_70%)] md:bg-[linear-gradient(90deg,#250a63e6,#250a63b0_45%,#250a6300_75%)]"
					/>
					<div className="relative md:w-[440px]">
						<h2 className="m-0 text-[36px] leading-[38px] sm:text-5xl sm:leading-[50px] font-medium tracking-[-0.03em] text-balance">
							А потом пять тихих минут
						</h2>
						<p className="mt-3 mb-0 text-white/90">
							Мягкий звук в начале и в конце практики.
						</p>
					</div>
					<SmartLink
						href="/timer"
						className={buttonVariants({
							variant: "white",
							className: "relative self-start md:self-end text-lg",
						})}
					>
						Открыть таймер
					</SmartLink>
				</section>

				<section className="mt-14 sm:mt-16 grid md:grid-cols-[1fr_2fr] gap-4 md:gap-20">
					<h2 className="m-0 text-[32px] leading-9 sm:text-4xl sm:leading-10 font-medium tracking-[-0.03em] text-balance">
						Иди в своём темпе
					</h2>
					<div className="flex flex-col gap-4 text-brand-primary-alpha">
						<p className="m-0">
							Чтение занимает от девяти до двадцати минут, практика — ещё
							несколько. Все пять частей уже открыты.
						</p>
						<p className="m-0">
							Практики не заменяют врача и психотерапевта. Если у тебя
							когда-либо были психотические эпизоды, не проходи этот путь в
							одиночку. Если тревога нарастает день ото дня, остановись и сделай
							перерыв.
						</p>
					</div>
				</section>
			</div>
		</div>
	);
}
