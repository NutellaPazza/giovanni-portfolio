/**
 * Engraves a photo the way a banknote is engraved: horizontal ink lines that swell where the
 * picture is dark and thin out where it is light, with a second set crossing the deepest
 * shadows. One WebGL2 program, drawn only when something changes.
 *
 * All positions are in CSS pixels, relative to the canvas.
 */

export type EngraveState = {
  /** Screen point that stays put while the view zooms. */
  focus: [number, number];
  /** The same point on the photo, 0 to 1. */
  target: [number, number];
  /** Photo height in CSS pixels. Zooming in makes it larger. */
  photoHeight: number;
  /** Distance between two lines. */
  period: number;
  /** Screen height of one line, so lines can be parked on a layout. */
  anchor: number;
  /** How strongly the picture swells the lines. 0 leaves plain ruled lines. */
  ink: number;
  /** 0 to 1: the second set of lines that crosses the shadows. */
  hatch: number;
  /** Thickness every line keeps, whatever the picture says. */
  rule: number;
  /** How far lines bend over the relief, in periods. */
  relief: number;
  /** 0 to 1: lines being cut from left to right. */
  draw: number;
  /** Ellipse left unprinted, like a note's watermark area: x, y, radius x, radius y. */
  clear: [number, number, number, number];
  /** Circle where the original photo shows: x, y, radius. */
  lens: [number, number, number];
  /** 0 to 1: the whole engraving turning back into the photo. */
  develop: number;
};

const VERTEX = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D photo;
uniform vec2 size, photoSize, focus, target;
uniform float dpr, photoHeight, period, anchor, ink, rule, relief, draw, develop, hatch;
uniform vec4 clearArea;
uniform vec3 lens, inkColor, paperColor;
out vec4 color;

float hash(float n){ return fract(sin(n * 91.345) * 47453.5453); }
vec2 toPhoto(vec2 px){
  vec2 perPx = vec2(photoSize.y / photoSize.x, 1.) / photoHeight;
  return target + (px - focus) * perPx;
}
float tone(vec2 px, float spread){
  float lod = log2(max(1., spread * photoSize.y / photoHeight));
  return textureLod(photo, toPhoto(px), lod).g;
}
float line(float dist, float thick, float soft){
  return clamp((thick * .5 - dist) / soft + .5, 0., 1.) * step(.02, thick);
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, size.y * dpr - gl_FragCoord.y) / dpr;
  float soft = 1. / dpr;

  float bend = (tone(px, period * 5.) - .5) * relief * period;
  float coord = (px.y + bend - anchor) / period;
  float row = floor(coord + .5);
  float centre = anchor + row * period - bend;
  float dist = abs(px.y - centre);

  float light = tone(vec2(px.x, centre), period * .8);
  float dark = pow(1. - smoothstep(.04, .97, light), 1.12);

  vec2 c = (px - clearArea.xy) / max(clearArea.zw, vec2(1.));
  float printed = smoothstep(.62, 1.12, length(c));

  float reach = draw * 1.45 - hash(row) * .45;
  float cut = smoothstep(reach + .004, reach - .004, px.x / size.x);

  float swell = dark * period * .93 * ink * printed;
  float mark = line(dist, max(rule * printed, swell) * cut, soft);

  float shadow = smoothstep(.66, 1., dark) * hatch * printed;
  float across = (px.x * .86 + px.y * .5) / (period * 1.15);
  float crossDist = abs(fract(across) - .5) * period * 1.15;
  mark = max(mark, line(crossDist, shadow * period * .42 * cut, soft));

  vec2 uv = toPhoto(px);
  float inside = step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);
  float real = textureLod(photo, uv, 0.).g;
  float ring = length(px - lens.xy);
  float open = step(.5, lens.z) * clamp((lens.z - ring) / soft + .5, 0., 1.);
  float rim = step(.5, lens.z) * line(abs(ring - lens.z), 1.6, soft);
  float shown = max(open, smoothstep(0., 1., develop)) * inside;

  vec3 printedInk = mix(paperColor, inkColor, mark);
  vec3 photoInk = mix(inkColor * .82, paperColor, smoothstep(.02, .98, real));
  color = vec4(mix(mix(printedInk, photoInk, shown), inkColor, rim), 1.);
}`;

const UNIFORMS = [
  "size", "photoSize", "focus", "target", "dpr", "photoHeight", "period", "anchor", "ink", "rule",
  "relief", "draw", "develop", "hatch", "clearArea", "lens", "inkColor", "paperColor",
] as const;

/** Any CSS colour to linear 0..1 sRGB numbers, read through a 1px canvas. */
function readColor(value: string): [number, number, number] {
  const c = document.createElement("canvas");
  c.width = c.height = 1;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [0, 0, 0];
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

export class Engraver {
  private gl: WebGL2RenderingContext;
  private at = {} as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;
  private photo: [number, number];
  private width = 0;
  private height = 0;
  private dpr = 1;

  static create(canvas: HTMLCanvasElement, image: HTMLImageElement) {
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
    return gl ? new Engraver(canvas, gl, image) : null;
  }

  private constructor(private canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, image: HTMLImageElement) {
    this.gl = gl;
    this.photo = [image.naturalWidth, image.naturalHeight];
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.bindAttribLocation(program, 0, "p");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "link failed");
    gl.useProgram(program);
    for (const name of UNIFORMS) this.at[name] = gl.getUniformLocation(program, name);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.readColors();
  }

  resize(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(width * this.dpr);
    this.canvas.height = Math.round(height * this.dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  readColors() {
    const css = getComputedStyle(this.canvas);
    this.gl.uniform3fv(this.at.inkColor, readColor(css.getPropertyValue("--ink")));
    this.gl.uniform3fv(this.at.paperColor, readColor(css.getPropertyValue("--paper")));
  }

  render(s: EngraveState) {
    const { gl, at } = this;
    gl.uniform2f(at.size, this.width, this.height);
    gl.uniform2fv(at.photoSize, this.photo);
    gl.uniform2fv(at.focus, s.focus);
    gl.uniform2fv(at.target, s.target);
    gl.uniform1f(at.dpr, this.dpr);
    gl.uniform1f(at.photoHeight, s.photoHeight);
    gl.uniform1f(at.period, s.period);
    gl.uniform1f(at.anchor, s.anchor);
    gl.uniform1f(at.ink, s.ink);
    gl.uniform1f(at.rule, s.rule);
    gl.uniform1f(at.relief, s.relief);
    gl.uniform1f(at.draw, s.draw);
    gl.uniform1f(at.develop, s.develop);
    gl.uniform1f(at.hatch, s.hatch);
    gl.uniform4fv(at.clearArea, s.clear);
    gl.uniform3fv(at.lens, s.lens);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /** Frees the GPU context once the canvas has really left the page (not on a remount). */
  destroy() {
    setTimeout(() => {
      if (!this.canvas.isConnected) this.gl.getExtension("WEBGL_lose_context")?.loseContext();
    });
  }
}
