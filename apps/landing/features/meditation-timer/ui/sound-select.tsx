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
		<div className="relative inline-flex items-center lg:mb-1 text-white">
			<SoundIcon aria-hidden className={cn(ICON, "left-0 size-5")} />
			<select
				aria-label="Звук"
				value={sound.id}
				onChange={(event) => {
					const next = SOUNDS.find(({ id }) => id === event.target.value);
					if (next) onSelect(next);
				}}
				className={cn(
					styles.select,
					"h-11 pl-[30px] pr-6 rounded-lg bg-transparent text-xl font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
				)}
			>
				{SOUNDS.map(({ id, label }) => (
					<option key={id} value={id}>
						{label}
					</option>
				))}
			</select>
			<ChevronDown aria-hidden className={cn(ICON, "right-0 size-[18px]")} />
		</div>
	);
}
