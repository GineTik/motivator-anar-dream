import { VERTEX_SHADER } from "./shaders";

export interface Scene {
	width: number;
	height: number;
	/** Canvas pixels in one CSS pixel. */
	density: number;
	/** From -1 to 1, where the viewer looks from. */
	camera?: { x: number; y: number };
	seconds: number;
	/** Which part of the photo stays on a narrower screen, from 0 (left) to 1 (right). */
	focus?: number;
}

async function loadImage(src: string) {
	const image = new Image();
	image.src = src;
	await image.decode();
	return image;
}

/** Prepares a canvas that draws pictures, named as in the shader, through it; null where WebGL is off. */
export async function createLayer(
	canvas: HTMLCanvasElement,
	fragmentShader: string,
	pictures: Record<string, string>,
) {
	const gl = canvas.getContext("webgl", { antialias: false });
	const program = gl?.createProgram();
	if (!gl || !program) return null;

	for (const [type, source] of [
		[gl.VERTEX_SHADER, VERTEX_SHADER],
		[gl.FRAGMENT_SHADER, fragmentShader],
	] as const) {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
	gl.useProgram(program);

	// One triangle that covers the whole canvas
	gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
	const corner = gl.getAttribLocation(program, "corner");
	gl.enableVertexAttribArray(corner);
	gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

	const images = await Promise.all(Object.values(pictures).map(loadImage));
	gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
	for (const [index, name] of Object.keys(pictures).entries()) {
		gl.activeTexture(gl.TEXTURE0 + index);
		gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, images[index]);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
		gl.uniform1i(gl.getUniformLocation(program, name), index);
	}

	const size = gl.getUniformLocation(program, "size");
	const camera = gl.getUniformLocation(program, "camera");
	const focus = gl.getUniformLocation(program, "focus");
	const time = gl.getUniformLocation(program, "time");

	return (scene: Scene) => {
		const width = Math.round(scene.width * scene.density);
		const height = Math.round(scene.height * scene.density);
		if (canvas.width !== width || canvas.height !== height) {
			canvas.width = width;
			canvas.height = height;
			gl.viewport(0, 0, width, height);
		}
		gl.uniform2f(size, scene.width, scene.height);
		if (scene.camera) gl.uniform2f(camera, scene.camera.x, scene.camera.y);
		if (scene.focus !== undefined) gl.uniform1f(focus, scene.focus);
		gl.uniform1f(time, scene.seconds);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
	};
}
