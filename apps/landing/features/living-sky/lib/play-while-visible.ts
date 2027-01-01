const SLOW_FRAME_MS = 22;
const FRAMES_TO_MEASURE = 60;

interface Frame {
	seconds: number;
	/** How long the previous frame was on the screen; 0 for the first one after a rest. */
	elapsedMs: number;
	/** Canvas pixels in one CSS pixel. */
	density: number;
}

/** Draws frames until the signal stops it, and rests while the element is off the screen. */
export function playWhileVisible(
	element: Element,
	draw: (frame: Frame) => void,
	signal: AbortSignal,
) {
	let density = Math.min(devicePixelRatio, 1.5);
	let start: number | undefined;
	let previous = 0;
	let request = 0;
	let measuredFrames = 0;
	let measuredMs = 0;

	const play = (now: number) => {
		request = requestAnimationFrame(play);
		start ??= now;
		const elapsedMs = previous && now - previous;
		previous = now;

		// A weak graphics card gets fewer pixels instead of fewer frames.
		if (elapsedMs && measuredFrames < FRAMES_TO_MEASURE) {
			measuredFrames += 1;
			measuredMs += elapsedMs;
			if (measuredFrames === FRAMES_TO_MEASURE && measuredMs / measuredFrames > SLOW_FRAME_MS)
				density *= 0.6;
		}

		draw({ seconds: (now - start) / 1000, elapsedMs, density });
	};

	const visibility = new IntersectionObserver(([entry]) => {
		cancelAnimationFrame(request);
		if (!entry.isIntersecting) return;
		previous = 0;
		request = requestAnimationFrame(play);
	});
	visibility.observe(element);

	signal.addEventListener("abort", () => {
		cancelAnimationFrame(request);
		visibility.disconnect();
	});
}
