export function formatTime(totalSeconds: number): string {
	const minutes = Math.floor(totalSeconds / 60);
	return `${minutes}:${String(totalSeconds % 60).padStart(2, "0")}`;
}
