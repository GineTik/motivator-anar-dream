import { createLayer } from "./create-layer";
import { playWhileVisible } from "./play-while-visible";
import { CLIFFS_SHADER, CLOUDS_SHADER } from "./shaders";

/** Runs until the signal stops it, and rests while the scene is off the screen. */
export async function startLivingSky(
	photo: HTMLImageElement,
	clouds: HTMLCanvasElement,
	cliffs: HTMLCanvasElement,
	signal: AbortSignal,
) {
	const [drawClouds, drawCliffs] = await Promise.all([
		createLayer(clouds, CLOUDS_SHADER, { picture: "/hero/clouds.webp" }),
		createLayer(cliffs, CLIFFS_SHADER, { picture: "/hero/cliffs.webp" }),
	]);
	if (!drawClouds || !drawCliffs || signal.aborted) return;

	// The still photo under the canvases is cut by CSS; the scene follows it.
	const readFocus = () => Number.parseFloat(getComputedStyle(photo).objectPosition) / 100;
	let focus = readFocus();
	window.addEventListener("resize", () => (focus = readFocus()), { signal });

	const camera = { x: 0, y: 0 };
	let pointer: { x: number; y: number } | undefined;

	playWhileVisible(
		cliffs,
		({ seconds, elapsedMs, density }) => {
			// Without a mouse the camera sways by itself.
			const target = pointer ?? {
				x: Math.sin(seconds * 0.32) * 0.85,
				y: Math.sin(seconds * 0.23) * 0.35,
			};
			// The same speed on every screen, also on the ones with 120 frames a second
			const step = 1 - Math.exp(-Math.min(elapsedMs, 100) / 360);
			camera.x += (target.x - camera.x) * step;
			camera.y += (target.y - camera.y) * step;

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
		},
		signal,
	);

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
}
