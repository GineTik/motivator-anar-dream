import { Check, ChevronDown, Volume2, VolumeOff } from "lucide-react";
import { type KeyboardEvent, type MouseEvent, useId, useRef, useState } from "react";

import { useLocale } from "@/shared/lib/i18n/use-locale";
import { cn } from "@/shared/lib/utils";
import { SOUNDS, type Sound } from "../model/sounds";

const LABELS = { en: "Sound", ru: "Звук" };

interface SoundSelectProps {
	sound: Sound;
	onSelect: (sound: Sound) => void;
}

/** Not a native select: Safari always draws the list of one in the system's style. */
export function SoundSelect({ sound, onSelect }: SoundSelectProps) {
	const locale = useLocale();
	const [isOpen, setIsOpen] = useState(false);
	const [activeIndex, setActiveIndex] = useState(0);
	const listRef = useRef<HTMLUListElement>(null);
	const listId = useId();

	const SoundIcon = sound.isSilent ? VolumeOff : Volume2;

	const moveTo = (index: number) => {
		const next = Math.min(SOUNDS.length - 1, Math.max(0, index));
		setActiveIndex(next);
		listRef.current?.children[next].scrollIntoView?.({ block: "nearest" });
	};

	const open = () => {
		setIsOpen(true);
		moveTo(SOUNDS.indexOf(sound));
	};

	const choose = (next: Sound) => {
		setIsOpen(false);
		if (next !== sound) onSelect(next);
	};

	const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
		// Safari does not focus a pressed button, and losing focus is what closes the list.
		event.currentTarget.focus();
		if (!isOpen) return open();
		// Enter and Space arrive as clicks too, with no pointer behind them.
		if (event.detail === 0) return choose(SOUNDS[activeIndex]);
		setIsOpen(false);
	};

	const handleKeyDown = (event: KeyboardEvent) => {
		if (event.key === "Escape") return setIsOpen(false);

		const target = {
			ArrowDown: activeIndex + 1,
			ArrowUp: activeIndex - 1,
			Home: 0,
			End: SOUNDS.length - 1,
		}[event.key];
		if (target === undefined) return;

		event.preventDefault();
		if (!isOpen) return open();
		moveTo(target);
	};

	return (
		<div className="relative w-fit lg:mb-1">
			<button
				type="button"
				role="combobox"
				aria-label={LABELS[locale]}
				aria-expanded={isOpen}
				aria-controls={listId}
				aria-activedescendant={isOpen ? `${listId}-${activeIndex}` : undefined}
				onClick={handleClick}
				onKeyDown={handleKeyDown}
				onBlur={() => setIsOpen(false)}
				className="h-11 flex items-center gap-2.5 rounded-lg text-xl font-medium cursor-pointer outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
			>
				<SoundIcon aria-hidden className="size-5" />
				{sound.label[locale]}
				<ChevronDown
					aria-hidden
					className={cn(
						"-ml-1 size-[18px] transition-[rotate] duration-200 ease-out",
						isOpen && "rotate-180",
					)}
				/>
			</button>
			<ul
				ref={listRef}
				id={listId}
				role="listbox"
				aria-label={LABELS[locale]}
				// Keeps the focus on the button, so a press on an option does not close the list first.
				onMouseDown={(event) => event.preventDefault()}
				className={cn(
					"list-none absolute z-10 bottom-full -left-3.5 m-0 mb-1 p-2 w-[212px] max-h-[calc(max(85svh,560px)-330px)] lg:max-h-[calc(max(100svh,560px)-465px)] overflow-y-auto overscroll-contain rounded-[22px] bg-[#2f1673eb] shadow-[0_20px_50px_-12px_#250a6380] text-[17px] leading-6 font-medium origin-bottom-left transition-[opacity,scale,translate,visibility] motion-reduce:transition-none",
					isOpen
						? "duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
						: "invisible opacity-0 scale-[0.96] translate-y-1.5 duration-150 ease-in",
				)}
			>
				{SOUNDS.map((option, index) => (
					<li
						key={option.id}
						id={`${listId}-${index}`}
						role="option"
						aria-selected={option === sound}
						onMouseMove={() => setActiveIndex(index)}
						onClick={() => choose(option)}
						className={cn(
							"flex items-center justify-between h-10 px-3.5 rounded-[14px] cursor-pointer transition-colors duration-100",
							index === activeIndex && "bg-white/15",
							// A line sets "no sound" apart from the sounds.
							option.isSilent &&
								"relative mt-[13px] before:absolute before:inset-x-3.5 before:-top-[7px] before:h-px before:bg-white/20",
						)}
					>
						{option.label[locale]}
						{option === sound && <Check aria-hidden className="size-4" />}
					</li>
				))}
			</ul>
		</div>
	);
}
