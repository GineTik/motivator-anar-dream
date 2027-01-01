/** The photo is 1.5 times wider than tall. The cliffs picture is its lower left part. */
const SHARED = `
precision highp float;
varying vec2 screen;
uniform sampler2D picture;
uniform vec2 size;
uniform vec2 camera;
uniform float time;

float hash(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}

float noise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(
		mix(hash(i), hash(i + vec2(1, 0)), f.x),
		mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x),
		f.y
	);
}

float smoke(vec2 p) {
	float sum = 0.0;
	float weight = 0.5;
	for (int i = 0; i < 5; i++) {
		sum += weight * noise(p);
		p = mat2(1.6, 1.2, -1.2, 1.6) * p;
		weight *= 0.5;
	}
	return sum;
}

// Like object-fit: cover at the top, but a little bigger, so the camera has room to move.
vec2 toPhoto(vec2 p) {
	float ratio = size.x / size.y / 1.5006;
	vec2 part = ratio > 1.0 ? vec2(1.0, 1.0 / ratio) : vec2(ratio, 1.0);
	vec2 middle = vec2(0.5, 0.33);
	return (p * part + vec2(0.5 * (1.0 - part.x), 0.0) - middle) / 1.05 + middle;
}
`;

export const VERTEX_SHADER = `
attribute vec2 corner;
varying vec2 screen;

void main() {
	screen = vec2(corner.x, -corner.y) * 0.5 + 0.5;
	gl_Position = vec4(corner, 0, 1);
}
`;

export const CLOUDS_SHADER = `${SHARED}
const float HORIZON = 0.335;

vec3 photo(vec2 p) {
	return texture2D(picture, clamp(p, 0.001, 0.999)).rgb;
}

void main() {
	vec2 p = toPhoto(screen);

	// The sea of clouds is a flat plane: the nearer a row is, the more it slides under the camera.
	float near = max(p.y - HORIZON, 0.0) / (1.0 - HORIZON);
	p.x += camera.x * (0.002 + 0.05 * near);
	p.y += camera.y * 0.028 * near;
	// Bright tops stand higher than the blue gaps, so they slide a bit more.
	p.x += camera.x * 0.035 * near * (dot(photo(p), vec3(0.5, 0.4, 0.1)) - 0.68);

	float sea = smoothstep(HORIZON + 0.004, HORIZON + 0.05, p.y);
	// The far rock in the mist is a part of this picture and must not drift with the clouds.
	float rock = 1.0 - smoothstep(0.07, 0.13, length((p - vec2(0.63, 0.93)) / vec2(1.0, 1.3)));
	float free = 1.5 * (1.0 - 0.9 * rock);

	vec2 waves = vec2(smoke(p * vec2(5, 9) + time * 0.03), smoke(p * vec2(5, 9) + 7.0 - time * 0.025));
	vec2 billow = (waves - 0.5) * sea * (0.012 + 0.05 * near) * free;
	float speed = mix(0.018 * smoothstep(0.31, 0.16, p.y), 0.012 + 0.085 * near, sea) * free;
	vec2 drift = vec2(-1.0, 0.05 * sea) * speed;

	// Endless drift: two copies of the clouds move on, and each starts again while the other one is seen.
	float phase = time / 22.0 + noise(p * 3.0) * 0.6;
	float first = fract(phase);
	float second = fract(phase + 0.5);
	float blend = abs(1.0 - 2.0 * first);
	vec3 color = mix(photo(p + billow - drift * (first - 0.5)), photo(p + billow - drift * (second - 0.5)), blend);

	// Two blended copies look flatter than one; this gives the contrast back.
	float both = 1.0 - abs(2.0 * blend - 1.0);
	gl_FragColor = vec4(mix(color, (color - 0.72) * 1.12 + 0.72, both * sea * 0.8), 1);
}
`;

export const CLIFFS_SHADER = `${SHARED}
vec4 cliffs(vec2 p) {
	vec2 place = vec2(p.x / 0.625, (p.y - 0.4338) / 0.5662);
	if (place.x > 1.0 || place.y < 0.0) return vec4(0);
	return texture2D(picture, min(place, 0.999));
}

void main() {
	vec2 p = (toPhoto(screen) - vec2(0.35, 0.6)) / 1.03 + vec2(0.372, 0.6);

	// The hill on the left is next to us, the peak stands further away.
	float near = mix(1.0, 0.55, smoothstep(0.1, 0.5, p.x)) * mix(0.8, 1.15, smoothstep(0.5, 1.0, p.y));
	p += camera * vec2(0.052, 0.03) * near;
	p.x = abs(p.x);
	vec4 stone = cliffs(p);

	// Mist climbs from the valley and passes in front of the stone.
	vec2 wind = p * vec2(3.4, 3.8) + vec2(time * 0.068 + camera.x * 0.5, time * 0.012);
	float puffs = smoke(wind + smoke(wind * 1.3 - time * 0.02) * 0.6);
	float valley = smoothstep(0.6, 0.96, p.y) * smoothstep(0.12, 0.5, p.x) + smoothstep(0.76, 1.0, p.y) * 0.45;
	float mist = clamp(smoothstep(0.3, 0.72, puffs) * valley * 1.5, 0.0, 0.9);

	// A calm bright place under the text on wide screens.
	vec2 fromText = (screen - vec2(1, 0.8)) * vec2(2.4, 2.2);
	if (size.x >= 768.0) mist = max(mist, 0.62 * exp(-1.6 * dot(fromText, fromText)));

	vec3 mistColor = mix(vec3(0.72, 0.8, 0.985), vec3(0.93, 0.9, 1), puffs);
	gl_FragColor = vec4(mistColor * mist + stone.rgb * (1.0 - mist), mist + stone.a * (1.0 - mist));
}
`;
