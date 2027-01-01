import { createLayer } from "./create-layer";
import { CLIFFS_SHADER, CLOUDS_SHADER } from "./shaders";

const SLOW_FRAME_MS = 22;
const FRAMES_TO_MEASURE = 60;

/** Runs until the signal stops it, and rests while the scene is off the screen. */
export async function startLivingSky(
	photo: HTMLImageElement,
	clouds: HTMLCanvasElement,
	cliffs: HTMLCanvasElement,
	signal: AbortSignal,
) {
	const [drawClouds, drawCliffs] = await Promise.all([
		createLayer(clouds, CLOUDS_SHADER, "/hero/clouds.webp"),
		createLayer(cliffs, CLIFFS_SHADER, "/hero/cliffs.webp"),
	]);
	if (!drawClouds || !drawCliffs || signal.aborted) return;

	// The still photo under the canvases is cut by CSS; the scene follows it.
	const readFocus = () => Number.parseFloat(getComputedStyle(photo).objectPosition) / 100;
	let focus = readFocus();
	window.addEventListener("resize", () => (focus = readFocus()), { signal });

	const camera = { x: 0, y: 0 };
	let pointer: { x: number; y: number } | undefined;
	let density = Math.min(devicePixelRatio, 1.5);
	let start: number | undefined;
	let previous = 0;
	let frame = 0;
	let measuredFrames = 0;
	let measuredMs = 0;

	const draw = (now: number) => {
		frame = requestAnimationFrame(draw);
		start ??= now;
		const seconds = (now - start) / 1000;

		// A weak graphics card gets fewer pixels instead of fewer frames.
		if (previous && measuredFrames < FRAMES_TO_MEASURE) {
			measuredFrames += 1;
			measuredMs += now - previous;
			if (measuredFrames === FRAMES_TO_MEASURE && measuredMs / measuredFrames > SLOW_FRAME_MS)
				density *= 0.6;
		}

		// Without a mouse the camera sways by itself.
		const target = pointer ?? {
			x: Math.sin(seconds * 0.32) * 0.85,
			y: Math.sin(seconds * 0.23) * 0.35,
		};
		// The same speed on every screen, also on the ones with 120 frames a second
		const step = 1 - Math.exp(-Math.min(now - previous, 100) / 360);
		camera.x += (target.x - camera.x) * step;
		camera.y += (target.y - camera.y) * step;
		previous = now;

		const scene = {
			width: clouds.clientWidth,
			height: clouds.clientHeight,
			density,
			camera,
			seconds,
			focus,
		};
		drawClouds(scene);
		drawCliffs(scene);
		clouds.dataset.ready = "";
		cliffs.dataset.ready = "";
	};

	const visibility = new IntersectionObserver(([entry]) => {
		cancelAnimationFrame(frame);
		if (!entry.isIntersecting) return;
		previous = 0;
		frame = requestAnimationFrame(draw);
	});
	visibility.observe(cliffs);

	window.addEventListener(
		"pointermove",
		({ pointerType, clientX, clientY }) => {
			if (pointerType !== "mouse") return;
			pointer = {
				x: (clientX / innerWidth) * 2 - 1,
				y: ((clientY / innerHeight) * 2 - 1) * 0.6,
			};
		},
		{ signal },
	);
	document.documentElement.addEventListener("pointerleave", () => (pointer = undefined), {
		signal,
	});
	signal.addEventListener("abort", () => {
		cancelAnimationFrame(frame);
		visibility.disconnect();
	});
}
