"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";

/** How long the rising words of the new page wait for its picture. */
const WORDS_DELAY_MS = 420;

/** Outside the component: another language brings a new layout, and a new component with it. */
let showNewPage = () => {};

const holdWords = () => {
	for (const animation of document.getAnimations()) {
		if ((animation as CSSAnimation).animationName !== "rise") continue;
		if (animation.timeline !== document.timeline) continue;
		animation.currentTime = -WORDS_DELAY_MS;
	}
};

/** The header on the screen: the open menu draws its own over the page's one. */
const findHeaderBar = () =>
	[...document.querySelectorAll<HTMLElement>("[data-site-bar]")].findLast(
		(bar) => bar.getBoundingClientRect().bottom > 0,
	);

/** Sends links between pages through the sky; the motion itself is in globals.css. */
export function PageTransition() {
	const router = useRouter();
	const pathname = usePathname();

	useLayoutEffect(() => showNewPage(), [pathname]);

	useEffect(() => {
		const onClick = (event: MouseEvent) => {
			const link = (event.target as Element).closest("a");
			if (!link || link.target === "_blank") return;
			if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
			if (link.origin !== location.origin || link.pathname === location.pathname) return;
			if (!document.startViewTransition) return;
			if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

			event.preventDefault();
			const headerBar = findHeaderBar();
			headerBar?.style.setProperty("view-transition-name", "site-header");
			const { ready } = document.startViewTransition(
				() =>
					new Promise<void>((resolve) => {
						// Only the old header is a layer of its own; Safari does not draw the new one
						headerBar?.style.removeProperty("view-transition-name");
						showNewPage = resolve;
						router.push(link.pathname + link.search + link.hash);
					}),
			);
			// Not ready means the browser skipped the motion and just shows the page
			ready.then(holdWords, () => {});
		};

		// Before the link's own handler, which would open the page at once
		document.addEventListener("click", onClick, { capture: true });
		return () => document.removeEventListener("click", onClick, { capture: true });
	}, [router]);

	return null;
}
