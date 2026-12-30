"use client";
import React, { useEffect, useRef } from "react";

// Animated wave lines behind the blue sections.
// Usage: first child of a `relative overflow-clip bg-blue` section, with the content above it.
// (overflow-hidden would stop the canvas from sticking to the screen in tall sections.)
//
// The whole wave is worked out on the graphics card, so each frame costs the page one draw call.
// It only runs while its section is on screen, the canvas is never larger than the screen,
// and it holds still for visitors who prefer reduced motion.

const LINES = 42;
const SEGMENTS = 128;
const LOOP_SECONDS = 60; // every motion below repeats a whole number of times in this, so it has no seam
const MAX_DPR = 1.5;
const FRAME_MS = 1000 / 60;
const FALLBACK = "url(/images/homepage/insights/insights_bg.svg) center / cover";

const VERTEX = `#version 300 es
precision highp float;
uniform vec2 uSize;  // canvas size in device pixels
uniform float uDpr;
uniform float uTime; // 0 to 2 PI over one loop
out float vEdge;
out float vHalf;
out vec4 vColor;

// The original artwork, 1400 x 947: a calm top curve (v = 0) morphing into a deep one (v = 1)
float wave(float x, float v) {
  float calm = 178.0 - (62.0 + 12.0 * sin(uTime)) * cos((x - 870.0) * 0.00683 - 2.0 * uTime);
  float deep = 590.0 - 0.19 * x + (290.0 - 0.07 * x) * (0.9 + 0.1 * cos(uTime)) * cos((x - 230.0) * 0.00849 - 3.0 * uTime);
  float twist = 26.0 * sin(x * 0.0052 + v * 3.4 + 2.0 * uTime) * v * (1.0 - v) * 4.0;
  return mix(calm, deep, v) + twist;
}

void main() {
  float along = float(gl_VertexID >> 1) / ${SEGMENTS.toFixed(1)};
  float side = (gl_VertexID & 1) == 0 ? -1.0 : 1.0;
  float v = float(gl_InstanceID) / ${(LINES - 1).toFixed(1)};

  // Narrow screens show the middle of the wave instead of squeezing all of it in
  float span = clamp(uSize.x / uSize.y / 1.48, 0.45, 1.0);
  float x = (0.5 + (along - 0.5) * span) * 1400.0;
  vec2 scale = vec2(uSize.x / (1400.0 * span), uSize.y / 947.0);

  vec2 point = vec2(along * uSize.x, wave(x, v) * scale.y);
  vec2 dir = normalize(vec2(8.0 * scale.x, (wave(x + 4.0, v) - wave(x - 4.0, v)) * scale.y));

  vHalf = mix(0.8, 0.55, v) * uDpr;
  vEdge = side * (vHalf + 1.0);
  point += vec2(-dir.y, dir.x) * vEdge;
  gl_Position = vec4(point / uSize * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);

  // Brand wave gradient, #F9FDFF to #0FADFF, with a soft light travelling along the lines
  vec3 color = mix(vec3(0.976, 0.992, 1.0), vec3(0.059, 0.678, 1.0), v);
  float light = 0.7 + 0.3 * sin(x * 0.0045 - v * 1.5 - 4.0 * uTime);
  vColor = vec4(color, mix(0.16, 0.24, v) * light);
}`;

const FRAGMENT = `#version 300 es
precision mediump float;
in float vEdge;
in float vHalf;
in vec4 vColor;
out vec4 outColor;
void main() {
  float alpha = vColor.a * clamp(vHalf + 0.5 - abs(vEdge), 0.0, 1.0);
  outColor = vec4(vColor.rgb * alpha, alpha);
}`;

const createWave = (canvas) => {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const uSize = gl.getUniformLocation(program, "uSize");
  const uDpr = gl.getUniformLocation(program, "uDpr");
  const uTime = gl.getUniformLocation(program, "uTime");

  return {
    draw(cssWidth, cssHeight, now) {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const width = Math.round(cssWidth * dpr);
      const height = Math.round(cssHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uSize, width, height);
      gl.uniform1f(uDpr, dpr);
      gl.uniform1f(uTime, ((now / 1000 / LOOP_SECONDS) % 1) * Math.PI * 2);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2, LINES);
    },
    destroy: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
};

const WaveBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let wave = null;
    let size = null;
    let onScreen = false;
    let frame = 0;
    let lastDraw = 0;

    const tick = (now) => {
      frame = 0;
      if (!onScreen || !wave || !size) return;
      // Fast displays (120 Hz and up) don't need more than 60 frames for a wave this slow
      if (now - lastDraw >= FRAME_MS - 2) {
        wave.draw(size.width, size.height, reducedMotion.matches ? 0 : now);
        lastDraw = now;
      }
      if (!reducedMotion.matches) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      lastDraw = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const start = () => {
      wave = createWave(canvas);
      canvas.style.background = wave ? "" : FALLBACK;
      if (wave) wake();
    };

    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) {
        if (wave) wake();
        else start();
      } else if (wave) {
        // Hand the drawing memory back; the next draw sizes it again
        canvas.width = canvas.height = 1;
      }
    }, { rootMargin: "150px 0px" });

    const resize = new ResizeObserver(([entry]) => {
      size = entry.contentRect;
      wake();
    });

    const onLost = (e) => {
      e.preventDefault();
      wave = null;
    };

    visibility.observe(canvas.parentElement);
    resize.observe(canvas);
    reducedMotion.addEventListener("change", wake);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", start);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resize.disconnect();
      reducedMotion.removeEventListener("change", wake);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", start);
      // Free the graphics context on page change (not on React's development-only remount)
      if (!canvas.isConnected) wave?.destroy();
    };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-clip pointer-events-none">
      <canvas ref={canvasRef} className="sticky top-0 block w-full h-lvh" />
    </div>
  );
};

export default WaveBackground;
