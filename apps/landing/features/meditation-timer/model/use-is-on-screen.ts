"use client";

import { type RefObject, useEffect, useState } from "react";

export function useIsOnScreen(ref: RefObject<HTMLElement | null>): boolean {
	const [isOnScreen, setIsOnScreen] = useState(true);

	useEffect(() => {
		if (!ref.current) return;

		const observer = new IntersectionObserver(([entry]) =>
			setIsOnScreen(entry.isIntersecting),
		);
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, [ref]);

	return isOnScreen;
}
