"use client";

import { useEffect, useRef, useState } from "react";
import {
  Gauge,
  Grid,
  Info,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  Ruler,
  Snail,
  Waves,
} from "lucide-react";
import { MathFormula } from "./math-formula";
import { cn } from "@/lib/utils";

type Mode = "transversal" | "longitudinal";

type Settings = {
  amplitude: number;
  frequency: number;
  wavelength: number;
  phase: number;
  mode: Mode;
  showGrid: boolean;
  showMarkers: boolean;
  playing: boolean;
  slow: boolean;
};

const DOMAIN = 10; // metres shown on the x-axis
const MAX_AMPLITUDE = 2;

const defaults = {
  amplitude: 1.2,
  frequency: 0.8,
  wavelength: 4,
  phase: 0,
  mode: "transversal" as Mode,
  showGrid: true,
  showMarkers: true,
  playing: true,
  slow: false,
};

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const r = Math.min(radius, height / 2, width / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

export function WaveSimulator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const settingsRef = useRef<Settings>({ ...defaults });

  const [amplitude, setAmplitude] = useState(defaults.amplitude);
  const [frequency, setFrequency] = useState(defaults.frequency);
  const [wavelength, setWavelength] = useState(defaults.wavelength);
  const [phase, setPhase] = useState(defaults.phase);
  const [mode, setMode] = useState<Mode>(defaults.mode);
  const [playing, setPlaying] = useState(defaults.playing);
  const [slow, setSlow] = useState(defaults.slow);
  const [showGrid, setShowGrid] = useState(defaults.showGrid);
  const [showMarkers, setShowMarkers] = useState(defaults.showMarkers);

  useEffect(() => {
    settingsRef.current = {
      amplitude,
      frequency,
      wavelength,
      phase,
      mode,
      showGrid,
      showMarkers,
      playing,
      slow,
    };
  }, [amplitude, frequency, wavelength, phase, mode, showGrid, showMarkers, playing, slow]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Hormati preferensi sistem saat halaman pertama dibuka.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let last = performance.now();

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.max(1, Math.floor(width * dpr));
      canvas!.height = Math.max(1, Math.floor(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      if (!width || !height) return;
      const s = settingsRef.current;
      const c = ctx!;
      c.clearRect(0, 0, width, height);

      const left = 44;
      const right = 18;
      const top = 24;
      const bottom = 44;
      const plotW = Math.max(10, width - left - right);
      const plotH = Math.max(10, height - top - bottom);
      const mid = top + plotH * 0.5;

      const omega = 2 * Math.PI * s.frequency;
      const k = (2 * Math.PI) / s.wavelength;
      const phi = (s.phase * Math.PI) / 180;
      const t = timeRef.current;
      const yScale = (plotH * 0.36) / MAX_AMPLITUDE;

      // backdrop glow
      const bg = c.createRadialGradient(
        width * 0.5,
        mid,
        10,
        width * 0.5,
        mid,
        Math.max(width, height) * 0.65,
      );
      bg.addColorStop(0, "rgba(34,211,238,0.055)");
      bg.addColorStop(1, "rgba(3,8,20,0)");
      c.fillStyle = bg;
      c.fillRect(0, 0, width, height);

      // grid
      if (s.showGrid) {
        c.save();
        c.strokeStyle = "rgba(148,184,255,0.10)";
        c.lineWidth = 1;
        c.font = "9px ui-monospace, monospace";
        c.fillStyle = "rgba(148,184,255,0.35)";
        c.textAlign = "center";
        for (let i = 0; i <= DOMAIN; i++) {
          const x = left + (i / DOMAIN) * plotW;
          c.beginPath();
          c.moveTo(x, top);
          c.lineTo(x, top + plotH);
          c.stroke();
          if (i % 2 === 0) c.fillText(String(i), x, top + plotH + 16);
        }
        c.textAlign = "right";
        for (let j = 0; j <= 4; j++) {
          const y = top + (j / 4) * plotH;
          c.beginPath();
          c.moveTo(left, y);
          c.lineTo(left + plotW, y);
          c.stroke();
        }
        c.fillStyle = "rgba(148,184,255,0.45)";
        c.textAlign = "right";
        c.fillText("x (m)", left + plotW, top + plotH + 30);
        c.textAlign = "left";
        c.fillText("y (m)", 10, top + 8);
        c.restore();
      }

      // balance line
      c.save();
      c.setLineDash([4, 6]);
      c.strokeStyle = "rgba(226,240,255,0.18)";
      c.beginPath();
      c.moveTo(left, mid);
      c.lineTo(left + plotW, mid);
      c.stroke();
      c.restore();

      if (s.mode === "transversal") {
        const waveY = (xm: number) =>
          mid - s.amplitude * Math.sin(k * xm - omega * t + phi) * yScale;

        // filled area under the wave
        c.save();
        c.beginPath();
        c.moveTo(left, mid);
        for (let px = left; px <= left + plotW; px += 2) {
          const xm = ((px - left) / plotW) * DOMAIN;
          c.lineTo(px, waveY(xm));
        }
        c.lineTo(left + plotW, mid);
        c.closePath();
        const fill = c.createLinearGradient(0, top, 0, mid);
        fill.addColorStop(0, "rgba(34,211,238,0.16)");
        fill.addColorStop(1, "rgba(167,139,250,0.01)");
        c.fillStyle = fill;
        c.fill();
        c.restore();

        const stroke = c.createLinearGradient(left, 0, left + plotW, 0);
        stroke.addColorStop(0, "#22d3ee");
        stroke.addColorStop(0.55, "#67e8f9");
        stroke.addColorStop(1, "#a78bfa");

        c.save();
        c.beginPath();
        for (let px = left; px <= left + plotW; px += 2) {
          const xm = ((px - left) / plotW) * DOMAIN;
          const y = waveY(xm);
          if (px === left) c.moveTo(px, y);
          else c.lineTo(px, y);
        }
        c.strokeStyle = stroke;
        c.lineWidth = 2.3;
        c.lineCap = "round";
        c.shadowColor = "rgba(34,211,238,0.55)";
        c.shadowBlur = 16;
        c.stroke();
        c.restore();

        // markers
        if (s.showMarkers) {
          c.save();
          c.font = "10px ui-monospace, monospace";
          c.textAlign = "left";

          // amplitude
          const xA = left + 10;
          const yA = mid - s.amplitude * yScale;
          c.strokeStyle = "rgba(226,240,255,0.42)";
          c.fillStyle = "rgba(226,240,255,0.6)";
          c.lineWidth = 1;
          c.setLineDash([3, 4]);
          c.beginPath();
          c.moveTo(xA, yA);
          c.lineTo(xA, mid);
          c.stroke();
          c.setLineDash([]);
          c.beginPath();
          c.moveTo(xA - 3, yA);
          c.lineTo(xA + 3, yA);
          c.moveTo(xA - 3, mid);
          c.lineTo(xA + 3, mid);
          c.stroke();
          c.fillText(`A = ${s.amplitude.toFixed(1)} m`, xA + 7, (yA + mid) / 2);

          // wavelength
          const lambdaPx = (s.wavelength / DOMAIN) * plotW;
          const x1 = left + plotW * 0.04;
          const x2 = Math.min(left + plotW - 6, x1 + lambdaPx);
          const yB = top + plotH + 34;
          c.strokeStyle = "rgba(167,139,250,0.55)";
          c.fillStyle = "rgba(216,206,255,0.7)";
          c.beginPath();
          c.moveTo(x1, yB);
          c.lineTo(x2, yB);
          c.moveTo(x1, yB - 4);
          c.lineTo(x1, yB + 4);
          c.moveTo(x2, yB - 4);
          c.lineTo(x2, yB + 4);
          c.stroke();
          c.textAlign = "center";
          c.fillText(`λ = ${s.wavelength.toFixed(1)} m`, (x1 + x2) / 2, yB - 6);
          c.restore();
        }

        // probe
        const p = pointerRef.current;
        if (p.active && p.x > left && p.x < left + plotW) {
          const xm = ((p.x - left) / plotW) * DOMAIN;
          const y = waveY(xm);
          const value = s.amplitude * Math.sin(k * xm - omega * t + phi);
          c.save();
          c.strokeStyle = "rgba(34,211,238,0.22)";
          c.setLineDash([2, 5]);
          c.beginPath();
          c.moveTo(p.x, top);
          c.lineTo(p.x, top + plotH);
          c.stroke();
          c.setLineDash([]);
          c.beginPath();
          c.arc(p.x, y, 9, 0, Math.PI * 2);
          c.fillStyle = "rgba(34,211,238,0.14)";
          c.fill();
          c.beginPath();
          c.arc(p.x, y, 3.4, 0, Math.PI * 2);
          c.fillStyle = "#e6fbff";
          c.fill();

          const label = `y = ${value.toFixed(2)} m`;
          c.font = "10px ui-monospace, monospace";
          const textW = c.measureText(label).width;
          const boxW = textW + 20;
          const boxH = 24;
          let bx = p.x + 12;
          if (bx + boxW > width - 8) bx = p.x - boxW - 12;
          const by = Math.max(8, y - boxH - 10);
          roundRect(c, bx, by, boxW, boxH, 7);
          c.fillStyle = "rgba(4,12,26,0.94)";
          c.fill();
          c.strokeStyle = "rgba(34,211,238,0.4)";
          c.stroke();
          c.fillStyle = "#d8f7ff";
          c.textAlign = "left";
          c.fillText(label, bx + 10, by + 16);
          c.restore();
        }
      } else {
        // longitudinal wave: particles oscillate along x
        const count = Math.max(55, Math.min(130, Math.floor(plotW / 5)));
        const scaleX = plotW / DOMAIN;
        c.save();
        c.strokeStyle = "rgba(148,184,255,0.12)";
        c.beginPath();
        c.moveTo(left, mid - 26);
        c.lineTo(left + plotW, mid - 26);
        c.moveTo(left, mid + 26);
        c.lineTo(left + plotW, mid + 26);
        c.stroke();

        for (let i = 0; i <= count; i++) {
          const xm = (i / count) * DOMAIN;
          const phaseValue = k * xm - omega * t + phi;
          const displacement = s.amplitude * Math.sin(phaseValue);
          const x = left + (i / count) * plotW + displacement * scaleX;
          const compression = 0.5 - 0.5 * Math.cos(phaseValue);
          const alpha = 0.18 + compression * 0.72;
          c.strokeStyle = `rgba(103,232,249,${alpha.toFixed(3)})`;
          c.lineWidth = 1.3;
          c.beginPath();
          c.moveTo(x, mid - 17);
          c.lineTo(x, mid + 17);
          c.stroke();
          if (compression > 0.8) {
            c.beginPath();
            c.arc(x, mid, 1.8, 0, Math.PI * 2);
            c.fillStyle = `rgba(226,251,255,${(alpha * 0.9).toFixed(3)})`;
            c.fill();
          }
        }

        c.font = "10px ui-monospace, monospace";
        c.fillStyle = "rgba(226,240,255,0.4)";
        c.textAlign = "left";
        c.fillText("rapatan", left + 4, mid - 36);
        c.textAlign = "right";
        c.fillText("renggangan", left + plotW - 4, mid + 46);

        // direction arrow
        c.strokeStyle = "rgba(167,139,250,0.45)";
        c.lineWidth = 1;
        const ay = mid + 52;
        c.beginPath();
        c.moveTo(left + plotW * 0.42, ay);
        c.lineTo(left + plotW * 0.58, ay);
        c.lineTo(left + plotW * 0.58 - 6, ay - 4);
        c.moveTo(left + plotW * 0.58, ay);
        c.lineTo(left + plotW * 0.58 - 6, ay + 4);
        c.stroke();
        c.fillStyle = "rgba(196,181,253,0.55)";
        c.textAlign = "center";
        c.fillText("arah rambat", (left + plotW) / 2, ay + 16);

        if (s.showMarkers) {
          c.textAlign = "left";
          c.fillStyle = "rgba(226,240,255,0.5)";
          c.fillText(`A = ${s.amplitude.toFixed(1)} m`, left + 10, top + 12);
        }

        const p = pointerRef.current;
        if (p.active && p.x > left && p.x < left + plotW) {
          const xm = ((p.x - left) / plotW) * DOMAIN;
          const displacement = s.amplitude * Math.sin(k * xm - omega * t + phi);
          c.strokeStyle = "rgba(34,211,238,0.25)";
          c.setLineDash([2, 5]);
          c.beginPath();
          c.moveTo(p.x, top);
          c.lineTo(p.x, top + plotH);
          c.stroke();
          c.setLineDash([]);

          const label = `Δx = ${displacement >= 0 ? "+" : ""}${displacement.toFixed(2)} m`;
          c.font = "10px ui-monospace, monospace";
          const boxW = c.measureText(label).width + 20;
          let bx = p.x + 12;
          if (bx + boxW > width - 8) bx = p.x - boxW - 12;
          roundRect(c, bx, top + 14, boxW, 24, 7);
          c.fillStyle = "rgba(4,12,26,0.94)";
          c.fill();
          c.strokeStyle = "rgba(34,211,238,0.4)";
          c.stroke();
          c.fillStyle = "#d8f7ff";
          c.textAlign = "left";
          c.fillText(label, bx + 10, top + 30);
        }
        c.restore();
      }
    }

    function frame(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const s = settingsRef.current;
      if (s.playing) {
        timeRef.current += dt * (s.slow ? 0.28 : 1);
      }
      draw();
      raf = requestAnimationFrame(frame);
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
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerdown", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointercancel", onPointerLeave);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointercancel", onPointerLeave);
    };
  }, []);

  function reset() {
    setAmplitude(defaults.amplitude);
    setFrequency(defaults.frequency);
    setWavelength(defaults.wavelength);
    setPhase(defaults.phase);
    setMode("transversal");
    setSlow(false);
    setShowGrid(true);
    setShowMarkers(true);
    setPlaying(true);
    timeRef.current = 0;
  }

  const period = 1 / frequency;
  const speed = wavelength * frequency;
  const omega = 2 * Math.PI * frequency;
  const waveNumber = (2 * Math.PI) / wavelength;
  const phiAbs = Math.abs(phase);
  const equation = `y(x,t) = ${amplitude.toFixed(1)}\\sin\\left(${omega.toFixed(1)}t - ${waveNumber.toFixed(2)}x ${phase >= 0 ? "+" : "-"} ${phiAbs.toFixed(2)}\\right)\\ \\text{m}`;

  return (
    <div className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#050b18] text-white shadow-[0_40px_100px_-50px_rgba(2,8,23,0.9)]">
      <div className="flex flex-col gap-4 border-b border-white/8 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-300">
            <Waves className="size-5" />
          </span>
          <div>
            <h3 className="font-display text-[15px] font-semibold tracking-tight text-white">
              Simulasi Gelombang Virtual
            </h3>
            <p className="mt-0.5 text-[11px] text-white/45">
              Ubah parameter, lalu amati perubahan bentuk dan nilainya.
            </p>
          </div>
        </div>

        <div className="inline-flex w-full rounded-xl border border-white/10 bg-white/[0.03] p-1 sm:w-auto">
          {(
            [
              { value: "transversal", label: "Transversal" },
              { value: "longitudinal", label: "Longitudinal" },
            ] as const
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setMode(option.value)}
              className={cn(
                "flex-1 rounded-lg px-3.5 py-2 text-[11.5px] font-semibold transition-all sm:flex-none",
                mode === option.value
                  ? "bg-cyan-300 text-[#04111f] shadow-[0_4px_16px_-4px_rgba(34,211,238,0.6)]"
                  : "text-white/45 hover:text-white/80",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[280px] border-b border-white/8 bg-[#030814] sm:h-[360px] lg:h-[400px]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
          aria-label="Kanvas simulasi gelombang interaktif"
        />

        <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full border border-white/10 bg-[#04101f]/80 px-2.5 py-1 font-display text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-200 backdrop-blur">
            {mode === "transversal" ? "Gelombang Transversal" : "Gelombang Longitudinal"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#04101f]/80 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-white/45 backdrop-blur">
            <span
              className={cn(
                "size-1.5 rounded-full",
                playing ? "animate-pulse bg-emerald-400" : "bg-amber-400",
              )}
            />
            {playing ? "Berjalan" : "Dijeda"}
          </span>
        </div>

        <div className="pointer-events-none absolute right-4 top-4 hidden items-center gap-1.5 text-[9.5px] text-white/30 sm:flex">
          <MousePointer2 className="size-3" />
          Gerakkan kursor untuk membaca simpangan
        </div>
      </div>

      <div className="grid gap-6 border-t border-white/8 p-5 sm:p-6 xl:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-cyan-300 px-3.5 text-[11.5px] font-semibold text-[#04111f] transition-colors hover:bg-cyan-200"
            >
              {playing ? (
                <Pause className="size-3.5 fill-current" />
              ) : (
                <Play className="size-3.5 fill-current" />
              )}
              {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={() => setSlow((value) => !value)}
              aria-pressed={slow}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[11.5px] font-medium transition-colors",
                slow
                  ? "border-violet-300/40 bg-violet-400/15 text-violet-200"
                  : "border-white/10 bg-white/[0.03] text-white/50 hover:text-white/80",
              )}
            >
              <Snail className="size-3.5" />
              Slow motion
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-[11.5px] font-medium text-white/50 transition-colors hover:text-white/80"
            >
              <RotateCcw className="size-3.5" />
              Reset
            </button>

            <span className="mx-1 hidden h-5 w-px bg-white/10 sm:block" />

            <button
              type="button"
              onClick={() => setShowGrid((value) => !value)}
              aria-pressed={showGrid}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-medium transition-colors",
                showGrid
                  ? "border-cyan-300/30 bg-cyan-400/10 text-cyan-200"
                  : "border-white/10 bg-white/[0.03] text-white/40 hover:text-white/70",
              )}
            >
              <Grid className="size-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setShowMarkers((value) => !value)}
              aria-pressed={showMarkers}
              className={cn(
                "inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-[11px] font-medium transition-colors",
                showMarkers
                  ? "border-violet-300/30 bg-violet-400/10 text-violet-200"
                  : "border-white/10 bg-white/[0.03] text-white/40 hover:text-white/70",
              )}
            >
              <Ruler className="size-3.5" />
              Penanda
            </button>
          </div>

          <div className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            <Slider
              label="Amplitudo"
              symbol="A"
              value={`${amplitude.toFixed(1)} m`}
              min={0.2}
              max={2}
              step={0.1}
              current={amplitude}
              minLabel="0,2 m"
              maxLabel="2,0 m"
              onChange={setAmplitude}
            />
            <Slider
              label="Frekuensi"
              symbol="f"
              value={`${frequency.toFixed(2)} Hz`}
              min={0.1}
              max={2}
              step={0.05}
              current={frequency}
              minLabel="0,10 Hz"
              maxLabel="2,00 Hz"
              onChange={setFrequency}
            />
            <Slider
              label="Panjang gelombang"
              symbol="λ"
              value={`${wavelength.toFixed(1)} m`}
              min={1}
              max={8}
              step={0.5}
              current={wavelength}
              minLabel="1,0 m"
              maxLabel="8,0 m"
              onChange={setWavelength}
            />
            <Slider
              label="Sudut fase awal"
              symbol="φ₀"
              value={`${phase.toFixed(0)}°`}
              min={0}
              max={360}
              step={15}
              current={phase}
              minLabel="0°"
              maxLabel="360°"
              onChange={setPhase}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
              <Gauge className="size-3.5 text-cyan-300" />
              Kalkulasi real-time
            </span>
            <span className="inline-flex items-center gap-1.5 text-[9px] text-white/30">
              <span className="size-1.5 animate-pulse rounded-full bg-cyan-300" />
              auto
            </span>
          </div>

          <dl className="mt-4 space-y-3">
            {[
              {
                symbol: "T",
                name: "Periode",
                value: `${period.toFixed(2)} s`,
                formula: "1/f",
              },
              {
                symbol: "v",
                name: "Cepat rambat",
                value: `${speed.toFixed(2)} m/s`,
                formula: "λ · f",
              },
              {
                symbol: "ω",
                name: "Frekuensi sudut",
                value: `${omega.toFixed(2)} rad/s`,
                formula: "2πf",
              },
            ].map((item) => (
              <div
                key={item.symbol}
                className="flex items-center justify-between gap-3 border-b border-white/6 pb-3 last:border-0 last:pb-0"
              >
                <dt className="flex items-center gap-2.5">
                  <span className="grid size-6 place-items-center rounded-md border border-cyan-300/15 bg-cyan-400/[0.07] font-display text-[11px] text-cyan-200">
                    {item.symbol}
                  </span>
                  <span className="text-[11.5px] text-white/55">{item.name}</span>
                </dt>
                <dd className="text-right">
                  <span className="block font-display text-[12.5px] font-semibold text-white">
                    {item.value}
                  </span>
                  <span className="block font-mono text-[8.5px] text-white/25">
                    {item.formula}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 flex items-start gap-1.5 text-[9.5px] leading-relaxed text-white/25">
            <Info className="mt-0.5 size-3 shrink-0" />
            Nilai dihitung langsung dari slider. Amplitudo maksimum 2 m, panjang
            gelombang 1–8 m.
          </p>
        </div>
      </div>

      <div className="border-t border-white/8 bg-cyan-400/[0.03] px-5 py-4 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-200/60">
            Persamaan gelombang terbentuk
          </p>
          <MathFormula
            tex={equation}
            display
            className="sim-equation text-[13px] text-cyan-50 sm:text-right"
          />
        </div>
      </div>
    </div>
  );
}

function Slider({
  label,
  symbol,
  value,
  min,
  max,
  step,
  current,
  minLabel,
  maxLabel,
  onChange,
}: {
  label: string;
  symbol: string;
  value: string;
  min: number;
  max: number;
  step: number;
  current: number;
  minLabel: string;
  maxLabel: string;
  onChange: (value: number) => void;
}) {
  const fill = ((current - min) / (max - min)) * 100;
  const trackRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    trackRef.current?.style.setProperty("--fill", `${fill}%`);
  }, [fill]);

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label className="flex items-baseline gap-1.5 text-[11.5px] font-medium text-white/60">
          {label}
          <span className="font-display text-[10px] italic text-cyan-300/80">
            {symbol}
          </span>
        </label>
        <span className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] tabular-nums text-cyan-100">
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-label={label}
        ref={trackRef}
        className="sim-range mt-1.5"
      />
      <div className="flex justify-between text-[8.5px] text-white/25">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  );
}
