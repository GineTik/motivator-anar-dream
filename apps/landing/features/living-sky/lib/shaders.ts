const NOISE = `float hash(vec2 p) {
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
}`;

/** The photo is 1.5 times wider than tall. The cliffs picture is its lower left part. */
const SHARED = `
precision highp float;
varying vec2 screen;
uniform sampler2D picture;
uniform vec2 size;
uniform vec2 camera;
// Which part of the photo stays when the screen is narrower, from 0 (left) to 1 (right)
uniform float focus;
uniform float time;

${NOISE}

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
	return (p * part + vec2(focus * (1.0 - part.x), 0.0) - middle) / 1.05 + middle;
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

	vec3 mistColor = mix(vec3(0.72, 0.8, 0.985), vec3(0.93, 0.9, 1), puffs);
	gl_FragColor = vec4(mistColor * mist + stone.rgb * (1.0 - mist), mist + stone.a * (1.0 - mist));
}
`;

/**
 * A sky picture whose own clouds drift with the wind. `emptySky` is the same picture without the clouds.
 * `cloudMask` keeps the near clouds in red and the distant ones in green: in its upper half how solid
 * a cloud is, in its lower half the zone around the cloud that moves with it.
 */
export const DRIFT_SHADER = `
precision highp float;
varying vec2 screen;
uniform sampler2D picture;
uniform sampler2D emptySky;
uniform sampler2D cloudMask;
uniform vec2 size;
uniform float time;

const float RATIO = 2560.0 / 2023.0;
// The last cloud on the right is cut by the edge of the picture, so it leaves and does not come back.
const float CUT_CLOUD = 0.925;

${NOISE}

float smoke(vec2 p) {
	return 0.5 * noise(p) + 0.3 * noise(p * 2.1 + 3.0) + 0.2 * noise(p * 4.3 + 9.0);
}

vec2 solid(vec2 p) {
	return texture2D(cloudMask, vec2(p.x, clamp(p.y, 0.001, 0.999) * 0.5)).rg;
}

vec2 around(vec2 p) {
	return texture2D(cloudMask, vec2(p.x, 0.5 + clamp(p.y, 0.001, 0.999) * 0.5)).rg;
}

// What one layer of clouds adds to the sky. Before the wind starts it is exactly what the picture has there.
vec3 clouds(vec3 sky, vec2 p, vec2 layer, float moved, float period, float start) {
	vec2 from = vec2(mod(p.x - moved, period), p.y);
	from += (vec2(smoke(from * 9.0 + time * 0.05), smoke(from * 9.0 + 20.0 - time * 0.045)) - 0.5) * 0.011 * start;
	if (from.x < 0.0 || from.x > 1.0) return vec3(0);
	if (layer.x > 0.5 && from.x > CUT_CLOUD && p.x < moved) return vec3(0);

	// Clouds cut by the edge of the picture get a soft torn edge as soon as they move away from it.
	float torn = smoke(from * vec2(14, 26)) * 1.1;
	float edges = smoothstep(0.0, 0.45, from.x / 0.06 - torn) * smoothstep(0.0, 0.45, (1.0 - from.x) / 0.035 - torn);
	float kept = mix(1.0, edges, smoothstep(0.0, 0.03, moved));

	vec3 behind = texture2D(emptySky, from).rgb;
	vec3 cloud = dot(solid(from), layer) * (behind - sky);
	return kept * (cloud + dot(around(from), layer) * (texture2D(picture, from).rgb - behind));
}

void main() {
	// Like background-size: cover in the middle
	float ratio = size.x / size.y / RATIO;
	vec2 part = ratio > 1.0 ? vec2(1.0, 1.0 / ratio) : vec2(ratio, 1.0);
	vec2 p = (screen - 0.5) * part + 0.5;

	float start = smoothstep(0.0, 12.0, time);
	vec2 flow = vec2(
		sin(time * 0.11 + p.y * 4.0) + 0.6 * sin(time * 0.07 + p.x * 5.0),
		cos(time * 0.09 + p.x * 4.0) + 0.6 * sin(time * 0.06 + p.y * 5.0)
	) * 0.035 * start;
	vec3 sky = texture2D(emptySky, clamp(p + flow, 0.002, 0.998)).rgb;

	// Fine grain of the picture outside the clouds stays in its place.
	vec2 zone = around(p);
	vec3 color = sky + (1.0 - zone.r - zone.g) * (texture2D(picture, p).rgb - texture2D(emptySky, p).rgb);
	color += clouds(sky, p, vec2(0, 1), time * 0.0062, 1.3, start);
	color += clouds(sky, p, vec2(1, 0), time * 0.0095, 1.16, start);

	// Noise too weak to see hides the steps of the smooth gradient.
	gl_FragColor = vec4(color + (hash(screen * 917.0 + fract(time)) - 0.5) / 255.0 * start, 1);
}
`;
