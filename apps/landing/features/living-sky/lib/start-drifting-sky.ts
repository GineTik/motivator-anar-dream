import { createLayer } from "./create-layer";
import { playWhileVisible } from "./play-while-visible";
import { DRIFT_SHADER } from "./shaders";

/** Moves the clouds of the picture from the first frame, which looks exactly like the still picture. */
export async function startDriftingSky(canvas: HTMLCanvasElement, signal: AbortSignal) {
	const draw = await createLayer(canvas, DRIFT_SHADER, {
		picture: "/drifting-sky/sky.webp",
		emptySky: "/drifting-sky/empty-sky.webp",
		cloudMask: "/drifting-sky/cloud-mask.webp",
	});
	if (!draw || signal.aborted) return;

	playWhileVisible(
		canvas,
		({ seconds, density }) => {
			draw({ width: canvas.clientWidth, height: canvas.clientHeight, density, seconds });
			canvas.dataset.ready = "";
		},
		signal,
	);
}
