"use client";

import { useEffect, useRef } from "react";

type Rgb = [number, number, number];

const COLOR_STOPS: Array<{ p: number; color: Rgb }> = [
  { p: 0, color: [250, 253, 255] },
  { p: 0.16, color: [228, 247, 255] },
  { p: 0.34, color: [190, 236, 255] },
  { p: 0.52, color: [136, 224, 246] },
  { p: 0.68, color: [94, 215, 228] },
  { p: 0.84, color: [84, 224, 207] },
  { p: 1, color: [86, 203, 242] },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function mixColor(a: Rgb, b: Rgb, t: number): Rgb {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

function colorAt(p: number): Rgb {
  const clamped = Math.min(1, Math.max(0, p));
  for (let i = 0; i < COLOR_STOPS.length - 1; i += 1) {
    const start = COLOR_STOPS[i];
    const end = COLOR_STOPS[i + 1];
    if (clamped <= end.p) {
      return mixColor(
        start.color,
        end.color,
        (clamped - start.p) / (end.p - start.p),
      );
    }
  }
  return COLOR_STOPS[COLOR_STOPS.length - 1].color;
}

function rgba(color: Rgb, alpha: number) {
  return `rgba(${color[0]},${color[1]},${color[2]},${alpha})`;
}

export function ProfileWaveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let time = 0;
    let visible = true;
    let started = false;

    const rows = 26;
    const samples = 84;

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(time);
    }

    function buildGrid(t: number) {
      const grid: Array<Array<{ x: number; y: number }>> = [];
      for (let row = 0; row < rows; row += 1) {
        const p = row / (rows - 1);
        const baseY = height * (0.1 + 0.74 * Math.pow(p, 1.4));
        const amplitude = height * (0.02 + 0.078 * Math.pow(p, 1.05));
        const wavelength = lerp(
          width / 5.5,
          width / 2.2,
          Math.pow(p, 0.9),
        );
        const phase = p * 2.2 + t * lerp(0.42, 0.78, p);
        const secondaryPhase =
          -p * 2.8 - t * lerp(0.24, 0.44, p) + 0.9;

        const points: Array<{ x: number; y: number }> = [];
        for (let sample = 0; sample <= samples; sample += 1) {
          const x = (sample / samples) * width;
          const envelope =
            0.9 + 0.1 * Math.sin((x / width) * Math.PI * 1.5 + p * 1.4 + t * 0.12);
          const primary = Math.sin((x / wavelength) * Math.PI * 2 + phase);
          const secondary = Math.sin(
            (x / (wavelength * 0.62)) * Math.PI * 2 + secondaryPhase,
          );
          const y =
            baseY +
            amplitude * envelope * (primary * 0.78 + secondary * 0.22);
          points.push({ x, y });
        }
        grid.push(points);
      }
      return grid;
    }

    function traceRow(
      points: Array<{ x: number; y: number }>,
      close?: Array<{ x: number; y: number }>,
    ) {
      ctx!.beginPath();
      ctx!.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i += 1) {
        ctx!.lineTo(points[i].x, points[i].y);
      }
      if (close) {
        for (let i = close.length - 1; i >= 0; i -= 1) {
          ctx!.lineTo(close[i].x, close[i].y);
        }
        ctx!.closePath();
      }
    }

    function draw(t: number) {
      if (!width || !height) return;
      ctx!.clearRect(0, 0, width, height);

      const grid = buildGrid(t);

      // Soft light falling from above.
      const topLight = ctx!.createLinearGradient(0, 0, 0, height);
      topLight.addColorStop(0, "rgba(255,255,255,0.46)");
      topLight.addColorStop(0.45, "rgba(255,255,255,0.08)");
      topLight.addColorStop(1, "rgba(255,255,255,0)");
      ctx!.fillStyle = topLight;
      ctx!.fillRect(0, 0, width, height);

      for (let row = 0; row < rows - 1; row += 1) {
        const p = row / (rows - 1);
        const nextP = (row + 1) / (rows - 1);
        const top = grid[row];
        const bottom = grid[row + 1];

        let minY = height;
        let maxY = 0;
        for (const point of top) {
          if (point.y < minY) minY = point.y;
          if (point.y > maxY) maxY = point.y;
        }
        for (const point of bottom) {
          if (point.y < minY) minY = point.y;
          if (point.y > maxY) maxY = point.y;
        }

        const topColor = colorAt(p);
        const bottomColor = colorAt(nextP);

        // Subtle contour shadow gives each crest depth.
        ctx!.save();
        traceRow(top);
        ctx!.strokeStyle = rgba([24, 139, 173], lerp(0.05, 0.13, p));
        ctx!.lineWidth = lerp(0.8, 2.3, p);
        ctx!.lineJoin = "round";
        ctx!.stroke();
        ctx!.restore();

        const band = ctx!.createLinearGradient(0, minY, 0, maxY);
        band.addColorStop(0, rgba(mixColor(topColor, [255, 255, 255], 0.58), 0.95));
        band.addColorStop(0.46, rgba(mixColor(topColor, bottomColor, 0.42), 0.92));
        band.addColorStop(1, rgba(mixColor(bottomColor, [255, 255, 255], 0.12), 0.9));

        traceRow(top, bottom);
        ctx!.fillStyle = band;
        ctx!.fill();

        // Glossy crest edge.
        traceRow(top);
        ctx!.strokeStyle = `rgba(255,255,255,${lerp(0.42, 0.78, p)})`;
        ctx!.lineWidth = lerp(0.55, 1.25, p);
        ctx!.lineJoin = "round";
        ctx!.stroke();
      }

      // Fill below the front row so the surface reaches the bottom edge.
      const front = grid[grid.length - 1];
      const baseFront = height * 0.64;
      const frontGradient = ctx!.createLinearGradient(0, baseFront, 0, height);
      frontGradient.addColorStop(0, rgba([120, 221, 243], 0.86));
      frontGradient.addColorStop(0.55, rgba([82, 208, 222], 0.92));
      frontGradient.addColorStop(1, rgba([86, 203, 242], 0.96));
      traceRow(front, [
        { x: width, y: height },
        { x: 0, y: height },
      ]);
      ctx!.fillStyle = frontGradient;
      ctx!.fill();

      // Moving light reflection across the wave surface.
      const glowX = width * (0.57 + 0.055 * Math.sin(t * 0.22));
      const glowY = height * 0.2;
      const reflection = ctx!.createRadialGradient(
        glowX,
        glowY,
        0,
        glowX,
        glowY,
        width * 0.48,
      );
      reflection.addColorStop(0, "rgba(255,255,255,0.62)");
      reflection.addColorStop(0.32, "rgba(255,255,255,0.25)");
      reflection.addColorStop(1, "rgba(255,255,255,0)");
      ctx!.fillStyle = reflection;
      ctx!.fillRect(0, 0, width, height);

      // A few soft specular glints drifting over the crests.
      const glints = [
        { x: 0.22, y: 0.38, r: 7, a: 0.24, speed: 0.55 },
        { x: 0.66, y: 0.52, r: 5, a: 0.2, speed: 0.72 },
        { x: 0.84, y: 0.34, r: 4, a: 0.18, speed: 0.48 },
      ];
      for (const glint of glints) {
        const gx = width * (glint.x + 0.025 * Math.sin(t * glint.speed));
        const gy = height * (glint.y + 0.035 * Math.cos(t * glint.speed));
        const shine = ctx!.createRadialGradient(
          gx,
          gy,
          0,
          gx,
          gy,
          glint.r * 2.6,
        );
        shine.addColorStop(0, `rgba(255,255,255,${glint.a + 0.25})`);
        shine.addColorStop(0.45, `rgba(255,255,255,${glint.a})`);
        shine.addColorStop(1, "rgba(255,255,255,0)");
        ctx!.fillStyle = shine;
        ctx!.beginPath();
        ctx!.arc(gx, gy, glint.r * 2.6, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function frame(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reduceMotion) time += dt;
      draw(time);
      if (!reduceMotion && visible && started) {
        raf = requestAnimationFrame(frame);
      }
    }

    function start() {
      if (started || reduceMotion) return;
      started = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      started = false;
      cancelAnimationFrame(raf);
    }

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0.04 },
    );
    intersectionObserver.observe(canvas);

    if (!reduceMotion) start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
}
