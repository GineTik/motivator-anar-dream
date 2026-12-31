import { ChevronDown, Volume2, VolumeOff } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { SOUNDS, type Sound } from "../model/sounds";
import styles from "./sound-select.module.css";

const ICON = "absolute pointer-events-none";

interface SoundSelectProps {
	sound: Sound;
	onSelect: (sound: Sound) => void;
}

export function SoundSelect({ sound, onSelect }: SoundSelectProps) {
	const SoundIcon = sound.isSilent ? VolumeOff : Volume2;

	return (
		<div className="relative inline-flex items-center text-brand-primary">
			<SoundIcon aria-hidden className={cn(ICON, "left-4 size-[18px]")} />
			<select
				aria-label="Звук"
				value={sound.id}
				onChange={(event) => {
					const next = SOUNDS.find(({ id }) => id === event.target.value);
					if (next) onSelect(next);
				}}
				className={cn(
					styles.select,
					"h-11 pl-[42px] pr-10 rounded-full border border-brand-primary/35 bg-transparent text-base font-medium cursor-pointer transition-colors duration-200 hover:border-brand-primary/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
				)}
			>
				{SOUNDS.map(({ id, label }) => (
					<option key={id} value={id}>
						{label}
					</option>
				))}
			</select>
			<ChevronDown aria-hidden className={cn(ICON, "right-3.5 size-4")} />
		</div>
	);
}
