import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  createFluidField,
  injectPointerImpulse,
  OA_PATTERNS,
  rasterizePatternToGrid,
  resolveFluidGlyph,
  stepFluidField,
  type FluidFieldState,
  type OAPatternId,
} from '../utils/fluidOA';
import { GlassTabs } from './liquid-glass';

interface FluidOACanvasProps {
  pattern: OAPatternId;
  onPatternChange: (next: OAPatternId) => void;
}

const GRID_COLS = 84;
const GRID_ROWS = 28;

const PATTERN_OPTIONS: readonly { value: OAPatternId; label: string }[] = [
  { value: 'monolith', label: 'Monolith' },
  { value: 'vortex', label: 'Topology' },
  { value: 'circuit', label: 'SM80 Grid' },
  { value: 'classic', label: 'Canonical' },
];

export function FluidOACanvas({ pattern, onPatternChange }: FluidOACanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fieldRef = useRef<FluidFieldState>(createFluidField(GRID_COLS, GRID_ROWS));
  const weightsRef = useRef<Float32Array>(rasterizePatternToGrid(pattern, GRID_COLS, GRID_ROWS));
  const prevPointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0.5, y: 0.5, active: false });
  const pointerPosRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0.5, y: 0.5, active: false });
  const [interactionCount, setInteractionCount] = useState(0);

  // Re-rasterize target OA geometry and fire a crisp transition ripple when pattern changes
  useEffect(() => {
    weightsRef.current = rasterizePatternToGrid(pattern, GRID_COLS, GRID_ROWS);
    injectPointerImpulse(fieldRef.current, 0.5, 0.5, 0, 0, 7.5, 1.15);
  }, [pattern]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let frame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, rect.width);
      height = Math.max(260, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Seed an inviting opening fluid wave so first paint already exhibits depth
    injectPointerImpulse(fieldRef.current, 0.34, 0.48, 0.6, -0.25, 6.2, 0.85);
    injectPointerImpulse(fieldRef.current, 0.68, 0.52, -0.5, 0.3, 6.2, 0.85);

    const drawFrame = () => {
      const field = fieldRef.current;
      const weights = weightsRef.current;
      const t = frame * 0.022;

      if (!reducedMotion) {
        // Gentle autonomous liquid tide when cursor rests
        if (!pointerPosRef.current.active && frame % 3 === 0) {
          const ax = 0.5 + Math.cos(t * 0.65) * 0.28;
          const ay = 0.5 + Math.sin(t * 0.92) * 0.22;
          injectPointerImpulse(field, ax, ay, -Math.sin(t * 0.65) * 0.35, Math.cos(t * 0.92) * 0.25, 4.2, 0.16);
        }
        stepFluidField(field, 0.946, 0.23);
      }

      // Pure obsidian black base
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // Subtle optical atmospheric lens behind the OA emblem tracking pointer
      const px = pointerPosRef.current.x * width;
      const py = pointerPosRef.current.y * height;
      const halo = ctx.createRadialGradient(px, py, 8, px, py, Math.max(width, height) * 0.44);
      halo.addColorStop(0, pointerPosRef.current.active ? 'rgba(96, 165, 250, 0.14)' : 'rgba(148, 163, 184, 0.08)');
      halo.addColorStop(0.42, 'rgba(56, 189, 248, 0.04)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      const cellW = width / GRID_COLS;
      const cellH = Math.min(height / GRID_ROWS, cellW * 2.15);
      const gridTotalH = cellH * GRID_ROWS;
      const offsetY = (height - gridTotalH) * 0.5;
      const fontSize = Math.max(7.5, Math.min(cellW * 1.48, cellH * 0.96));
      ctx.font = `600 ${fontSize.toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let r = 0; r < GRID_ROWS; r++) {
        const rowOff = r * GRID_COLS;
        const baseY = offsetY + (r + 0.5) * cellH;
        for (let c = 0; c < GRID_COLS; c++) {
          const idx = rowOff + c;
          const baseWeight = weights[idx];
          const hVal = field.h[idx];
          const vxVal = field.vx[idx];
          const vyVal = field.vy[idx];

          // Smooth organic carrier wave across the OA monolith
          const ambientWave = reducedMotion
            ? 0
            : Math.sin(c * 0.14 - t * 1.35 + r * 0.22) * 0.08 + Math.cos(r * 0.28 + t * 0.9) * 0.05;
          const waveEnergy = hVal * 0.58 + ambientWave;

          // Skip empty background cells unless excited by fluid wave
          const absWave = Math.abs(hVal);
          if (baseWeight <= 0.01 && absWave < 0.22) continue;

          // Liquid-glass coordinate advection from heightfield gradient + pointer wake
          const gradX = c > 0 && c < GRID_COLS - 1 ? field.h[idx + 1] - field.h[idx - 1] : 0;
          const gradY = r > 0 && r < GRID_ROWS - 1 ? field.h[idx + GRID_COLS] - field.h[idx - GRID_COLS] : 0;
          const drawX = (c + 0.5) * cellW + vxVal * 7.5 - gradX * 6.0;
          const drawY = baseY + vyVal * 7.5 - gradY * 6.0 + (baseWeight > 0 ? Math.sin(c * 0.16 + t * 1.4) * 1.6 : 0);

          const glyph = resolveFluidGlyph(baseWeight, waveEnergy);
          if (glyph === ' ') continue;

          // Proximity to pointer yields subtle sapphire/silver specular dispersion
          const dx = drawX - px;
          const dy = drawY - py;
          const distNorm = Math.hypot(dx, dy) / (Math.max(width, height) * 0.36);
          const focus = Math.max(0, 1 - distNorm);
          const specular = Math.min(1, Math.max(0, absWave * 0.72 + focus * 0.45));

          // Refined Apple platinum-to-ice-sapphire palette on pure black
          const alpha = Math.min(0.98, Math.max(0.14, baseWeight * 0.88 + absWave * 0.55));
          const red = Math.round(218 + 37 * baseWeight - 62 * specular * (1 - baseWeight * 0.5));
          const green = Math.round(224 + 31 * baseWeight - 18 * specular * (1 - baseWeight * 0.6));
          const blue = Math.round(234 + 21 * Math.min(1, baseWeight + specular));

          ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
          ctx.fillText(glyph, drawX, drawY);

          // Chromatic rim caustic on high-energy liquid crests
          if (absWave > 0.38 && baseWeight > 0.25) {
            ctx.fillStyle = `rgba(125, 211, 252, ${(Math.min(0.42, absWave * 0.28)).toFixed(3)})`;
            ctx.fillText(glyph, drawX + gradX * 2.4, drawY + gradY * 1.4);
          }
        }
      }

      // Specular refractive lens ring softly tracking active pointer
      if (pointerPosRef.current.active) {
        ctx.save();
        const ring = ctx.createRadialGradient(px, py, 2, px, py, 92);
        ring.addColorStop(0, 'rgba(255, 255, 255, 0.06)');
        ring.addColorStop(0.68, 'rgba(147, 197, 253, 0.05)');
        ring.addColorStop(0.96, 'rgba(255, 255, 255, 0.11)');
        ring.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = ring;
        ctx.beginPath();
        ctx.arc(px, py, 92, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      frame++;
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const prev = prevPointerRef.current;
    const dvx = prev.active ? (nx - prev.x) * 28 : 0;
    const dvy = prev.active ? (ny - prev.y) * 28 : 0;

    pointerPosRef.current = { x: nx, y: ny, active: true };
    prevPointerRef.current = { x: nx, y: ny, active: true };
    injectPointerImpulse(fieldRef.current, nx, ny, dvx, dvy, 4.8, 1.05);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    pointerPosRef.current = { x: nx, y: ny, active: true };
    injectPointerImpulse(fieldRef.current, nx, ny, 0, 0, 6.8, 1.85);
    setInteractionCount((c) => c + 1);
  };

  const handlePointerLeave = () => {
    pointerPosRef.current.active = false;
    prevPointerRef.current.active = false;
  };

  const spec = OA_PATTERNS[pattern];

  return (
    <section aria-label="Interactive OpenAssembler fluid emblem" className="relative w-full">
      <div
        ref={containerRef}
        data-testid="fluid-oa-canvas-stage"
        data-pattern={pattern}
        data-interactions={interactionCount}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerLeave={handlePointerLeave}
        className="relative w-full h-[220px] sm:h-[360px] lg:h-[450px] rounded-[28px] overflow-hidden border border-white/10 bg-black cursor-crosshair select-none touch-none"
      >
        <canvas
          ref={canvasRef}
          data-testid="fluid-oa-canvas"
          aria-label={`Interactive fluid OA block-glyph surface in ${spec.label} style`}
          className="block w-full h-full"
        />
        {/* Subtle edge vignette so the fluid OA melts into obsidian framing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[28px] shadow-[inset_0_0_80px_rgba(0,0,0,0.85)]"
        />
      </div>

      {/* Liquid Glass control rail: single row, 40px height, clean unboxed caption on leading edge */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-1">
        <div className="flex items-center gap-2 text-xs text-neutral-400">
          <span className="text-neutral-200 font-medium">{spec.label}</span>
          <span aria-hidden="true">·</span>
          <span>{spec.subtitle}</span>
          <span aria-hidden="true" className="hidden md:inline">·</span>
          <span className="hidden md:inline">Move or click to ripple the field</span>
        </div>

        <GlassTabs
          aria-label="OA Fluid Glyph Topology"
          value={pattern}
          onValueChange={onPatternChange}
          options={PATTERN_OPTIONS}
          size="sm"
          className="bg-white/[0.06] border border-white/10 text-neutral-300"
          highlightClassName="bg-white/[0.14] text-white"
        />
      </div>
    </section>
  );
}
