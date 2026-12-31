import { loadAudio } from "./load-audio";

const END_BELL_GAP_SECONDS = 4;
const PREVIEW_SECONDS = 8;
const FADE_SECONDS = 0.6;
/** Long enough for an exponential fade to become inaudible. */
const FADE_TAIL_SECONDS = FADE_SECONDS * 7;

/**
 * Sound files hold one 60-second loop plus a second of its beginning. Looping
 * from inside the file skips the silence that MP3 encoders add at the edges.
 */
const LOOP_START_SECONDS = 0.5;
const LOOP_SECONDS = 60;

/** Plays one session on the audio clock: background tabs throttle timers, not audio. */
export class SessionAudio {
	private readonly context = new AudioContext();
	private readonly output = this.context.createGain();
	private bells: AudioBufferSourceNode[] = [];
	private bellRequest = 0;
	private ambient: { source: AudioBufferSourceNode; gain: GainNode } | null = null;
	private ambientRequest = 0;
	private endsAt = 0;

	constructor(private readonly bellUrl: string) {
		this.output.connect(this.context.destination);
	}

	start(seconds: number, ambientUrl: string | null) {
		const now = this.wake();
		this.endsAt = now + seconds;
		void this.ring([now, this.endsAt, this.endsAt + END_BELL_GAP_SECONDS]);
		void this.playAmbient(ambientUrl, this.endsAt);
	}

	/** A locked phone pauses the audio clock, so the scheduled end would come late. */
	finish() {
		if (this.endsAt - this.context.currentTime < 1) return;
		const now = this.wake();
		this.endsAt = now;
		this.fadeAmbient();
		void this.ring([now, now + END_BELL_GAP_SECONDS]);
	}

	stop() {
		this.silenceBells();
		this.fadeAmbient();
	}

	changeAmbient(url: string | null) {
		void this.playAmbient(url, this.endsAt);
	}

	/** Lets the person hear a choice before the session: the sound, or the bell alone. */
	preview(url: string | null) {
		const now = this.wake();
		this.silenceBells();
		void this.playAmbient(url, now + PREVIEW_SECONDS);
		if (!url) void this.ring([now]);
	}

	setMuted(isMuted: boolean) {
		this.output.gain.setTargetAtTime(isMuted ? 0 : 1, this.context.currentTime, 0.05);
	}

	close() {
		this.bellRequest++;
		this.ambientRequest++;
		void this.context.close();
	}

	private wake() {
		void this.context.resume();
		return this.context.currentTime;
	}

	private async ring(times: number[]) {
		this.silenceBells();
		const request = this.bellRequest;
		const buffer = await loadAudio(this.context, this.bellUrl);
		if (!buffer || request !== this.bellRequest) return;

		this.bells = times.map((at) => {
			const source = this.context.createBufferSource();
			source.buffer = buffer;
			source.connect(this.output);
			source.start(Math.max(at, this.context.currentTime));
			return source;
		});
	}

	private silenceBells() {
		this.bellRequest++;
		this.bells.forEach((bell) => bell.stop());
		this.bells = [];
	}

	private async playAmbient(url: string | null, until: number) {
		this.fadeAmbient();
		if (!url) return;

		const request = this.ambientRequest;
		const buffer = await loadAudio(this.context, url);
		if (!buffer || request !== this.ambientRequest) return;

		const source = this.context.createBufferSource();
		source.buffer = buffer;
		source.loop = true;
		source.loopStart = LOOP_START_SECONDS;
		source.loopEnd = LOOP_START_SECONDS + LOOP_SECONDS;

		const gain = this.context.createGain();
		gain.gain.value = 0;
		gain.gain.setTargetAtTime(1, this.context.currentTime, FADE_SECONDS);
		gain.gain.setTargetAtTime(0, until, FADE_SECONDS);

		source.connect(gain).connect(this.output);
		source.start(0, LOOP_START_SECONDS);
		source.stop(until + FADE_TAIL_SECONDS);
		this.ambient = { source, gain };
	}

	private fadeAmbient() {
		this.ambientRequest++;
		if (!this.ambient) return;

		const now = this.context.currentTime;
		this.ambient.gain.gain.cancelScheduledValues(now);
		this.ambient.gain.gain.setTargetAtTime(0, now, FADE_SECONDS);
		this.ambient.source.stop(now + FADE_TAIL_SECONDS);
		this.ambient = null;
	}
}
