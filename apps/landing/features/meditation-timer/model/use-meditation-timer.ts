"use client";

import { useEffect, useRef, useState } from "react";

import { SessionAudio } from "../lib/session-audio";
import { BOWL_URL, SOUNDS, type Sound } from "./sounds";
import { useWakeLock } from "./use-wake-lock";

export const MIN_MINUTES = 1;
export const MAX_MINUTES = 30;

const TICK_MS = 250;
const REWIND_MS = 900;

type TimerStatus = "idle" | "running" | "finished";

export function useMeditationTimer(initialMinutes = 5) {
	const [minutes, setMinutes] = useState(initialMinutes);
	const [status, setStatus] = useState<TimerStatus>("idle");
	const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60);
	const [sound, setSound] = useState<Sound>(SOUNDS[0]);
	const endsAtRef = useRef(0);
	const audioRef = useRef<SessionAudio | null>(null);
	const rewindFrameRef = useRef(0);

	useWakeLock(status === "running");

	// Browsers allow sound only after a press, so the player is made on the first one.
	const getAudio = () => {
		if (audioRef.current) return audioRef.current;
		audioRef.current = new SessionAudio(BOWL_URL);
		return audioRef.current;
	};

	const cancelRewind = () => {
		cancelAnimationFrame(rewindFrameRef.current);
		rewindFrameRef.current = 0;
	};

	/** Winds the time back to the whole session instead of jumping there. */
	const rewind = () => {
		cancelRewind();
		if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
			return setSecondsLeft(minutes * 60);
		}

		const startedAt = performance.now();
		const step = (now: number) => {
			const rest = 1 - Math.min(1, Math.max(0, now - startedAt) / REWIND_MS);
			setSecondsLeft(Math.round(minutes * 60 - (minutes * 60 - secondsLeft) * rest ** 3));
			rewindFrameRef.current = rest > 0 ? requestAnimationFrame(step) : 0;
		};
		rewindFrameRef.current = requestAnimationFrame(step);
	};

	const start = () => {
		getAudio().start(minutes * 60, sound.url);
		endsAtRef.current = Date.now() + minutes * 60_000;
		rewind();
		setStatus("running");
	};

	const stop = () => {
		audioRef.current?.stop();
		rewind();
		setStatus("idle");
	};

	const selectMinutes = (next: number) => {
		audioRef.current?.stop();
		cancelRewind();
		setMinutes(next);
		setSecondsLeft(next * 60);
		setStatus("idle");
	};

	const selectSound = (next: Sound) => {
		setSound(next);
		getAudio().setMuted(next.isSilent ?? false);
		if (status === "running") return getAudio().changeAmbient(next.url);
		if (next.isSilent) return getAudio().stop();
		getAudio().preview(next.url);
	};

	useEffect(() => {
		if (status !== "running") return;

		const tick = () => {
			if (rewindFrameRef.current) return;
			const left = Math.ceil((endsAtRef.current - Date.now()) / 1000);
			setSecondsLeft(Math.max(0, left));
			if (left > 0) return;

			setStatus("finished");
			audioRef.current?.finish();
		};

		const interval = setInterval(tick, TICK_MS);
		return () => clearInterval(interval);
	}, [status]);

	useEffect(
		() => () => {
			cancelRewind();
			audioRef.current?.close();
			audioRef.current = null;
		},
		[],
	);

	return {
		minutes,
		status,
		secondsLeft,
		sound,
		start,
		stop,
		selectMinutes,
		selectSound,
	};
}
