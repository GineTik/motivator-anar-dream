const buffers = new Map<string, Promise<AudioBuffer | null>>();

/** Resolves to null when the file cannot be loaded; the next call tries again. */
export function loadAudio(
	context: AudioContext,
	url: string,
): Promise<AudioBuffer | null> {
	const cached = buffers.get(url);
	if (cached) return cached;

	const loading = fetch(url)
		.then((response) => {
			if (!response.ok) throw new Error(`${url}: ${response.status}`);
			return response.arrayBuffer();
		})
		.then((data) => context.decodeAudioData(data))
		.catch(() => {
			buffers.delete(url);
			return null;
		});
	buffers.set(url, loading);
	return loading;
}
