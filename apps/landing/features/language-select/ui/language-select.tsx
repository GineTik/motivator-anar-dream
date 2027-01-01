"use client";

import { Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type KeyboardEvent, type MouseEvent, useId, useState } from "react";

import { LOCALES, localizeHref } from "@/shared/lib/i18n/locales";
import { useLocale } from "@/shared/lib/i18n/use-locale";
import { cn } from "@/shared/lib/utils";

const NAMES = { en: "English", ru: "Русский" };
const LABELS = { en: "Language", ru: "Язык" };

/** Opens the same page in another language. */
export function LanguageSelect() {
	const [isOpen, setIsOpen] = useState(false);
	const locale = useLocale();
	const pathname = usePathname();
	const listId = useId();

	const toggle = (event: MouseEvent<HTMLButtonElement>) => {
		// Safari does not focus a pressed button, and losing focus is what closes the list.
		event.currentTarget.focus();
		setIsOpen(!isOpen);
	};

	const closeOnEscape = (event: KeyboardEvent) => {
		if (event.key !== "Escape" || !isOpen) return;
		// Otherwise the open menu around the list would close too.
		event.preventDefault();
		setIsOpen(false);
	};

	return (
		<div
			className="relative"
			onKeyDown={closeOnEscape}
			onBlur={({ currentTarget, relatedTarget }) => {
				if (!currentTarget.contains(relatedTarget)) setIsOpen(false);
			}}
		>
			<button
				type="button"
				aria-label={`${LABELS[locale]}: ${NAMES[locale]}`}
				aria-expanded={isOpen}
				aria-controls={listId}
				onClick={toggle}
				className="flex items-center gap-1.5 px-1 min-[360px]:px-2 py-2 bg-transparent border-none cursor-pointer text-base leading-6 font-medium text-inherit rounded-lg outline-offset-2 focus-visible:outline-2 focus-visible:outline-brand-purple"
			>
				{locale.toUpperCase()}
				<ChevronDown
					aria-hidden
					className={cn("size-4 transition-[rotate] duration-200 ease-out", isOpen && "rotate-180")}
				/>
			</button>
			<ul
				id={listId}
				// Keeps the focus on the button, so a press on a link does not close the list first.
				onMouseDown={(event) => event.preventDefault()}
				className={cn(
					"list-none absolute z-10 top-full right-0 m-0 mt-1.5 p-2 w-[180px] rounded-[20px] bg-white text-brand-primary shadow-[0_18px_50px_-8px_#250a6340] text-[17px] leading-6 origin-top-right transition-[opacity,scale,translate,visibility] motion-reduce:transition-none",
					isOpen
						? "duration-200 ease-out"
						: "invisible opacity-0 scale-[0.96] -translate-y-1.5 duration-150 ease-in",
				)}
			>
				{LOCALES.map((option) => (
					<li key={option}>
						<Link
							href={localizeHref(pathname, option)}
							hrefLang={option}
							lang={option}
							aria-current={option === locale || undefined}
							onClick={() => setIsOpen(false)}
							className={cn(
								"flex items-center justify-between h-11 px-3.5 rounded-[13px] text-inherit no-underline transition-colors duration-100 hover:bg-brand-shadow-overlay-end focus-visible:outline-2 focus-visible:outline-brand-purple",
								option === locale && "bg-brand-shadow-overlay-end",
							)}
						>
							{NAMES[option]}
							{option === locale && <Check aria-hidden className="size-4" />}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}
