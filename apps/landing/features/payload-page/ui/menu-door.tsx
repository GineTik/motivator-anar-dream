import type { MouseEventHandler } from "react";

import { useLocale } from "@/shared/lib/i18n/use-locale";
import { cn } from "@/shared/lib/utils";
import { SmartLink } from "@/shared/ui/smart-link";

const CAPTIONS = {
	en: { blog: "Five free lessons", timer: "Sit in silence" },
	ru: { blog: "Пять уроков", timer: "Посиди в тишине" },
};

interface MenuDoorProps {
	label: string;
	url: string;
	onClick: MouseEventHandler<HTMLAnchorElement>;
}

export function MenuDoor({ label, url, onClick }: MenuDoorProps) {
	const isTimer = url === "/timer";
	const captions = CAPTIONS[useLocale()];

	return (
		<SmartLink
			href={url}
			onClick={onClick}
			className={cn(
				"group relative block overflow-hidden text-center text-white no-underline",
				"h-full sm:h-[clamp(240px,calc(100svh-230px),360px)] md:h-[clamp(240px,calc(100svh-230px),440px)] lg:h-[clamp(340px,calc(100svh-230px),500px)]",
				// Half of the card's width, so the top is a full arch at every size.
				"rounded-t-[50cqw] rounded-b-[20px] outline-offset-4 focus-visible:outline-3 focus-visible:outline-brand-purple",
				!isTimer && "bg-linear-to-b from-brand-primary to-[#4f37c4]",
			)}
		>
			<img
				src={isTimer ? "/meditation-scene.avif" : "/lessons/day-1.svg"}
				alt=""
				className={cn(
					"absolute top-0 left-1/2 -translate-x-1/2 h-full max-w-none transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none",
					isTimer
						? "w-full object-cover"
						: "[mask-image:linear-gradient(#000_50%,transparent_82%)]",
				)}
			/>
			{isTimer && (
				<span className="absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-b from-transparent to-[#250a63d9]" />
			)}
			<span className="absolute inset-x-2 bottom-5 lg:bottom-8">
				<span className="block lowercase first-letter:uppercase text-[25px] leading-8 lg:text-4xl lg:leading-10 tracking-[-0.02em]">
					{label}
				</span>
				<span className="block mt-1 text-sm sm:text-base font-normal opacity-90">
					{isTimer ? captions.timer : captions.blog}
				</span>
			</span>
		</SmartLink>
	);
}
