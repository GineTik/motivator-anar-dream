"use client";

import { useEffect, useRef } from "react";

import { startDriftingSky } from "../lib/start-drifting-sky";

/** The sky picture as a background of its parent; its own clouds slowly drift. */
export function DriftingSky() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		if (!canvasRef.current) return;
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const controller = new AbortController();
		// When something goes wrong, the still picture simply stays.
		startDriftingSky(canvasRef.current, controller.signal).catch(console.error);
		return () => controller.abort();
	}, []);

	return (
		<div
			aria-hidden
			className="absolute inset-0 bg-[url(/drifting-sky/sky.webp)] bg-cover bg-center"
		>
			<canvas
				ref={canvasRef}
				className="block size-full opacity-0 transition-opacity duration-700 data-ready:opacity-100"
			/>
		</div>
	);
}
