"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { startLivingSky } from "../lib/start-living-sky";
import styles from "./living-sky.module.css";

interface LivingSkyProps {
	/** Stands in the sky, behind the cliffs. */
	children: ReactNode;
}

/** A photo that lives: its clouds drift, and its parts move apart as the viewer moves. */
export function LivingSky({ children }: LivingSkyProps) {
	const cloudsRef = useRef<HTMLCanvasElement>(null);
	const cliffsRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		if (!cloudsRef.current || !cliffsRef.current) return;
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const controller = new AbortController();
		// When something goes wrong, the still photo simply stays.
		startLivingSky(cloudsRef.current, cliffsRef.current, controller.signal).catch(console.error);
		return () => controller.abort();
	}, []);

	return (
		<div className={styles.scene}>
			<img src="/hero/photo.webp" alt="" fetchPriority="high" className={styles.photo} />
			<canvas ref={cloudsRef} aria-hidden className={styles.clouds} />
			<div className={styles.behindCliffs}>{children}</div>
			<canvas ref={cliffsRef} aria-hidden className={styles.cliffs} />
		</div>
	);
}
