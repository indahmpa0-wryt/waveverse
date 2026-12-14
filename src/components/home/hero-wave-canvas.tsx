"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; a: number; speed: number; phase: number };

export function HeroWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let raf = 0;
    let last = performance.now();
    let time = 0;
    let stars: Star[] = [];
    let colors = { brand: "#22d3ee", accent: "#a78bfa" };

    function readColors() {
      const style = getComputedStyle(document.documentElement);
      colors = {
        brand: style.getPropertyValue("--brand").trim() || "#22d3ee",
        accent: style.getPropertyValue("--accent").trim() || "#a78bfa",
      };
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(90, Math.max(34, Math.floor(width / 16)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.4,
        a: Math.random() * 0.45 + 0.1,
        speed: Math.random() * 0.12 + 0.03,
        phase: Math.random() * Math.PI * 2,
      }));
      readColors();
    }

    function drawWave(
      yBase: number,
      amplitude: number,
      waves: number,
      speed: number,
      phase: number,
      color: string | CanvasGradient,
      lineWidth: number,
      alpha: number,
    ) {
      ctx!.beginPath();
      const pointer = pointerRef.current;
      for (let x = -10; x <= width + 10; x += 3) {
        const proximity = pointer.active
          ? Math.max(0, 1 - Math.abs(pointer.x - x) / 380)
          : 0;
        const mouseLift = pointer.active ? (pointer.y - height * 0.5) * 0.045 * proximity : 0;
        const envelope = 0.72 + 0.28 * Math.sin((x / width) * Math.PI * 1.6 - time * 0.35);
        const y =
          yBase +
          mouseLift +
          Math.sin((x / width) * Math.PI * 2 * waves + time * speed + phase) *
            amplitude *
            envelope *
            (1 + proximity * 0.22);
        if (x === -10) ctx!.moveTo(x, y);
        else ctx!.lineTo(x, y);
      }
      ctx!.strokeStyle = color;
      ctx!.lineWidth = lineWidth;
      ctx!.globalAlpha = alpha;
      ctx!.stroke();
    }

    function render(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reduceMotion) time += dt;

      ctx!.clearRect(0, 0, width, height);

      const pointer = pointerRef.current;

      // soft cursor light
      if (pointer.active) {
        const glow = ctx!.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 260);
        glow.addColorStop(0, "rgba(34,211,238,0.10)");
        glow.addColorStop(0.5, "rgba(139,92,246,0.05)");
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx!.fillStyle = glow;
        ctx!.fillRect(pointer.x - 260, pointer.y - 260, 520, 520);
      }

      // drifting particles
      for (const star of stars) {
        if (!reduceMotion) {
          star.y -= star.speed * dt * 14;
          star.x += Math.sin(time * 0.25 + star.phase) * dt * 5;
          if (star.y < -6) {
            star.y = height + 6;
            star.x = Math.random() * width;
          }
        }
        const twinkle = 0.6 + 0.4 * Math.sin(time * 1.1 + star.phase);
        ctx!.beginPath();
        ctx!.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx!.fillStyle = colors.brand;
        ctx!.globalAlpha = star.a * twinkle * 0.55;
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;

      const base = height * 0.58;

      // wide, faint guide lines
      ctx!.save();
      ctx!.setLineDash([2, 9]);
      for (let i = 1; i <= 3; i++) {
        ctx!.beginPath();
        ctx!.moveTo(0, height * (0.18 * i + 0.18));
        ctx!.lineTo(width, height * (0.18 * i + 0.18));
        ctx!.strokeStyle = "rgba(148,163,184,0.12)";
        ctx!.lineWidth = 1;
        ctx!.stroke();
      }
      ctx!.restore();

      // glow under main wave
      const gradient = ctx!.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, colors.brand);
      gradient.addColorStop(0.55, colors.brand);
      gradient.addColorStop(1, colors.accent);

      ctx!.save();
      ctx!.globalAlpha = 0.14;
      ctx!.filter = "blur(14px)";
      ctx!.beginPath();
      for (let x = -10; x <= width + 10; x += 4) {
        const y = base + Math.sin((x / width) * Math.PI * 4 + time * 0.9) * 34;
        if (x === -10) ctx!.moveTo(x, y);
        else ctx!.lineTo(x, y);
      }
      ctx!.strokeStyle = gradient;
      ctx!.lineWidth = 18;
      ctx!.stroke();
      ctx!.restore();

      ctx!.save();
      ctx!.shadowBlur = 18;
      ctx!.shadowColor = colors.brand;
      ctx!.beginPath();
      for (let x = -10; x <= width + 10; x += 3) {
        const proximity = pointer.active ? Math.max(0, 1 - Math.abs(pointer.x - x) / 380) : 0;
        const mouseLift = pointer.active ? (pointer.y - height * 0.5) * 0.04 * proximity : 0;
        const envelope = 0.72 + 0.28 * Math.sin((x / width) * Math.PI * 1.6 - time * 0.35);
        const y =
          base +
          mouseLift +
          Math.sin((x / width) * Math.PI * 2 * 2 + time * 0.9) *
            height *
            0.105 *
            envelope *
            (1 + proximity * 0.2);
        if (x === -10) ctx!.moveTo(x, y);
        else ctx!.lineTo(x, y);
      }
      ctx!.strokeStyle = gradient;
      ctx!.lineWidth = 1.9;
      ctx!.globalAlpha = 0.9;
      ctx!.stroke();
      ctx!.restore();

      ctx!.globalAlpha = 1;
      drawWave(base + 46, height * 0.06, 3, 1.35, 1.4, colors.accent, 1.1, 0.38);
      drawWave(base - 58, height * 0.045, 1.5, 0.7, 2.4, colors.brand, 1, 0.22);
      drawWave(base + 92, height * 0.035, 4, 1.8, 0.6, colors.accent, 1, 0.16);
      ctx!.globalAlpha = 1;

      // cursor marker on the main wave
      if (pointer.active) {
        const x = pointer.x;
        const envelope = 0.72 + 0.28 * Math.sin((x / width) * Math.PI * 1.6 - time * 0.35);
        const y =
          base +
          Math.sin((x / width) * Math.PI * 4 + time * 0.9) * height * 0.105 * envelope;
        ctx!.beginPath();
        ctx!.moveTo(x, y);
        ctx!.lineTo(x, height);
        ctx!.strokeStyle = colors.brand;
        ctx!.globalAlpha = 0.18;
        ctx!.lineWidth = 1;
        ctx!.stroke();
        ctx!.beginPath();
        ctx!.arc(x, y, 3.4, 0, Math.PI * 2);
        ctx!.fillStyle = colors.brand;
        ctx!.globalAlpha = 0.95;
        ctx!.fill();
        ctx!.beginPath();
        ctx!.arc(x, y, 9, 0, Math.PI * 2);
        ctx!.strokeStyle = colors.brand;
        ctx!.globalAlpha = 0.3;
        ctx!.stroke();
      }
      ctx!.globalAlpha = 1;

      if (!reduceMotion) raf = requestAnimationFrame(render);
    }

    function onPointerMove(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointerRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        active: true,
      };
    }
    function onPointerLeave() {
      pointerRef.current.active = false;
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);

    const themeObserver = new MutationObserver(readColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
