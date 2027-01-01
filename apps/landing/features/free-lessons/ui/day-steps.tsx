import type { Locale } from "@/shared/lib/i18n/locales";

const STEPS = {
	en: [
		{
			title: "Read the part",
			time: "9–15 min",
			text: "Slowly, in one go. The introduction is longer, about twenty minutes.",
		},
		{
			title: "Do the practice",
			time: "3–5 min",
			text: "There is one in every step. On day four you’ll need a sheet of paper and a pen.",
		},
		{
			title: "Stay in silence",
			time: "5 min",
			text: "There is nothing to figure out. Just sit with what is left.",
		},
	],
	ru: [
		{
			title: "Прочитай часть",
			time: "9–15 мин",
			text: "Не торопясь, за один раз. Вступление длиннее, около двадцати минут.",
		},
		{
			title: "Сделай практику",
			time: "3–5 мин",
			text: "Она есть в каждом шаге. В четвёртый день понадобятся лист бумаги и ручка.",
		},
		{
			title: "Побудь в тишине",
			time: "5 мин",
			text: "Ничего не нужно понимать. Просто посиди с тем, что осталось.",
		},
	],
};

export function DaySteps({ locale }: { locale: Locale }) {
	return (
		<ol className="list-none m-0 p-0 grid gap-6 lg:gap-[30px]">
			{STEPS[locale].map(({ title, time, text }, index) => (
				<li key={title} className="flex gap-5">
					<span
						aria-hidden
						className="shrink-0 -mt-1 size-11 grid place-items-center rounded-t-[22px] rounded-b-[10px] bg-brand-shadow-overlay-end text-brand-purple font-semibold"
					>
						{index + 1}
					</span>
					<div>
						<h3 className="m-0 flex flex-wrap items-baseline gap-x-3 text-2xl leading-8 lg:text-[26px] font-medium tracking-[-0.025em]">
							{title}
							<span className="text-base tracking-normal text-brand-purple">{time}</span>
						</h3>
						<p className="mt-1 mb-0 text-brand-primary-alpha text-pretty">{text}</p>
					</div>
				</li>
			))}
		</ol>
	);
}
