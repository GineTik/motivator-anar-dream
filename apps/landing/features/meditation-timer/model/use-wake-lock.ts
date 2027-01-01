"use client";

import { useEffect } from "react";

/** Keeps the screen on while active, in browsers that support it. */
export function useWakeLock(isActive: boolean) {
	useEffect(() => {
		if (!isActive || !("wakeLock" in navigator)) return;

		let lock: WakeLockSentinel | null = null;
		let isReleased = false;

		// The browser drops the lock whenever the page is hidden, so ask again on return.
		const acquire = async () => {
			if (document.visibilityState !== "visible") return;
			try {
				const next = await navigator.wakeLock.request("screen");
				if (isReleased) return void next.release();
				lock = next;
			} catch {
				// Refused, for example in battery saver: the timer works without it.
			}
		};

		void acquire();
		document.addEventListener("visibilitychange", acquire);

		return () => {
			isReleased = true;
			document.removeEventListener("visibilitychange", acquire);
			void lock?.release();
		};
	}, [isActive]);
}
