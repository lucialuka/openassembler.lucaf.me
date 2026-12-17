/**
 * Pure fluid-simulation & architectural "OA" Unicode glyph-field engine.
 * Decoupled from DOM/Canvas so physics, glyph composition, and pointer impulses
 * are deterministically testable via node:test.
 */

export type OAPatternId = 'monolith' | 'vortex' | 'circuit' | 'classic';

export interface OAPatternSpec {
  id: OAPatternId;
  label: string;
  subtitle: string;
  rows: readonly string[];
}

/**
 * Four distinct "OA" typographic/architectural ASCII-block compositions:
 * - monolith: Invented monumental extruded "OA" with inner light channels & bevels
 * - vortex: Invented interlocking orbital "O" ring & sharp precision "A" prism
 * - circuit: Invented SM80 register-lane matrix framing an architectural "OA" core
 * - classic: Direct homage to the canonical ░██████ / ░███ OpenAssembler motif
 */
export const OA_PATTERNS: Record<OAPatternId, OAPatternSpec> = {
  monolith: {
    id: 'monolith',
    label: 'Monolith Lattice',
    subtitle: 'Extruded 128-bit SASS bevel geometry',
    rows: [
      '      ░░▒▒▓▓████████▓▓▒▒░░                ░░▒▒▓▓████▓▓▒▒░░        ',
      '    ░▒▓██████████████████▓▒░            ░▒▓██████████████▓▒░      ',
      '   ░▓█████▓▓▒▒░░░░▒▒▓▓█████▓░          ░▓█████▓▒▒░░▒▒▓█████▓░     ',
      '  ░▓████▓▒░  ░░░░░░  ░▒▓████▓░        ░▓████▓▒░      ░▒▓████▓░    ',
      ' ░▓████▓░   ░▒▒▓▓▒▒░   ░▓████▓░      ░▓████▓░   ░▒▒░   ░▓████▓░   ',
      ' ▒█████▒   ░▓█▓░░▓█▓░   ▒█████▒     ░▓████▓░   ░▓██▓░   ░▓████▓░  ',
      ' ▓█████▒   ▒█▓░  ░▓█▒   ▒█████▓     ▒█████▒   ░▓████▓░   ▒█████▒  ',
      ' ▓█████▒   ▒█▓░  ░▓█▒   ▒█████▓    ░▓█████▓▒▒▓▓██████▓▓▒▒▓█████▓░ ',
      ' ▓█████▒   ▒█▓░  ░▓█▒   ▒█████▓    ▒████████████████████████████▒ ',
      ' ▒█████▒   ░▓█▓░░▓█▓░   ▒█████▒    ▓████████████████████████████▓ ',
      ' ░▓████▓░   ░▒▒▓▓▒▒░   ░▓████▓░    ▓█████▓▓▒▒░░░░░░░░░░▒▒▓▓█████▓ ',
      '  ░▓████▓▒░  ░░░░░░  ░▒▓████▓░     ▒█████▒                ▒█████▒ ',
      '   ░▓█████▓▓▒▒░░░░▒▒▓▓█████▓░      ░▓████▓░              ░▓████▓░ ',
      '    ░▒▓██████████████████▓▒░        ░▒▓██▓▒░            ░▒▓██▓▒░  ',
      '      ░░▒▒▓▓████████▓▓▒▒░░            ░░▒▒░░            ░░▒▒░░    ',
    ],
  },
  vortex: {
    id: 'vortex',
    label: 'Warp Topology',
    subtitle: 'Interlocking tensor-core O·A manifold',
    rows: [
      '       ░░▒▒▓▓██████▓▓▒▒░░                  ░░▒▒▓▓██▓▓▒▒░░         ',
      '    ░▒▓████▓▓▒▒░░▒▒▓▓████▓▒░             ░▒▓████████████▓▒░       ',
      '   ▒▓███▓▒░  ░░▒▒░░  ░▒▓███▓▒           ▒▓████▓▒▒░░▒▒▓████▓▒      ',
      '  ▒████▒░  ░▒▓████▓▒░  ░▒████▒         ▒████▓░  ░▒▒░  ░▓████▒     ',
      ' ░▓███▓░  ░▓██▓▒▒▓██▓░  ░▓███▓░       ▒████▒░  ░▓██▓░  ░▒████▒    ',
      ' ▒████▒  ░▓██▒░  ░▒██▓░  ▒████▒      ░▓███▓░  ░▓████▓░  ░▓███▓░   ',
      ' ▓████▒  ▒██▓░    ░▓██▒  ▒████▓      ▒████▒  ░▓██▓▓██▓░  ▒████▒   ',
      ' ▓████▒  ▒██▓░    ░▓██▒  ▒████▓     ░▓████▓▒▒▓████████▓▒▒▓████▓░  ',
      ' ▒████▒  ░▓██▒░  ░▒██▓░  ▒████▒     ▒██████████████████████████▒  ',
      ' ░▓███▓░  ░▓██▓▒▒▓██▓░  ░▓███▓░     ▓█████▓▓▒▒░░░░░░░░▒▒▓▓█████▓  ',
      '  ▒████▒░  ░▒▓████▓▒░  ░▒████▒     ░▓████▓░   ░░▒▒▒▒░░   ░▓████▓░ ',
      '   ▒▓███▓▒░  ░░▒▒░░  ░▒▓███▓▒      ▒█████▒                ▒█████▒ ',
      '    ░▒▓████▓▓▒▒░░▒▒▓▓████▓▒░       ░▓███▓░                ░▓███▓░ ',
      '       ░░▒▒▓▓██████▓▓▒▒░░           ░▒▓▓▒░                ░▒▓▓▒░  ',
      '         ░░░░▒▒▒▒▒▒░░░░               ░░                    ░░    ',
    ],
  },
  circuit: {
    id: 'circuit',
    label: 'SM80 Register Grid',
    subtitle: 'Dual-issue warp lanes & encoded SASS blocks',
    rows: [
      '··░▒▓██████████████████▓▒░················░▒▓▓██████▓▓▒░··········',
      '·░▓███▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓███▓░·············░▒▓████████████▓▒░········',
      '░▓██▓▒░░░░░░░░░░░░░░░░▒▓██▓░···········░▓████▓▓▒▒▒▒▓▓████▓░·······',
      '▒███▒··░▒▓▓████████▓▓▒░··▒███▒········░▓███▓▒░······░▒▓███▓░······',
      '▓███▒··▓██▓▒▒░░░░▒▒▓██▓··▒███▓·······░▓███▓░···░▒▒░···░▓███▓░·····',
      '▓███▒··▓██▒········▒██▓··▒███▓······░▓███▓░···░▓██▓░···░▓███▓░····',
      '▓███▒··▓██▒··░▒▒░··▒██▓··▒███▓·····░▓████▓▒▒▓▓██████▓▓▒▒▓████▓░···',
      '▓███▒··▓██▒··░▒▒░··▒██▓··▒███▓·····▒██████████████████████████▒···',
      '▓███▒··▓██▒········▒██▓··▒███▓·····▓██████████████████████████▓···',
      '▓███▒··▓██▓▒▒░░░░▒▒▓██▓··▒███▓·····▓████▓▓▒▒░░░░░░░░░░▒▒▓▓████▓···',
      '▒███▒··░▒▓▓████████▓▓▒░··▒███▒·····▒███▓░················░▓███▒···',
      '░▓██▓▒░░░░░░░░░░░░░░░░▒▓██▓░·······▒███▒··················▒███▒···',
      '·░▓███▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓███▓░········░▓██▓░················░▓██▓░···',
      '··░▒▓██████████████████▓▒░··········░▒▓▒░················░▒▓▒░····',
      '····░░░░░░░░░░░░░░░░░░░░·············░░░··················░░░·····',
    ],
  },
  classic: {
    id: 'classic',
    label: 'Canonical Block',
    subtitle: 'Original ░██████ ░███ terminal mark',
    rows: [
      '    ░██████          ░███      ',
      '   ░██   ░██        ░██░██     ',
      '  ░██     ░██      ░██  ░██    ',
      '  ░██     ░██     ░█████████   ',
      '  ░██     ░██     ░██    ░██   ',
      '   ░██   ░██      ░██    ░██   ',
      '    ░██████       ░██    ░██   ',
    ],
  },
};

export interface FluidFieldState {
  cols: number;
  rows: number;
  /** Heightfield (current wave amplitude) */
  h: Float32Array;
  /** Previous heightfield for Verlet wave propagation */
  prev: Float32Array;
  /** Horizontal fluid advection velocity */
  vx: Float32Array;
  /** Vertical fluid advection velocity */
  vy: Float32Array;
}

export function createFluidField(cols: number, rows: number): FluidFieldState {
  const size = cols * rows;
  return {
    cols,
    rows,
    h: new Float32Array(size),
    prev: new Float32Array(size),
    vx: new Float32Array(size),
    vy: new Float32Array(size),
  };
}

/**
 * Injects a localized Gaussian fluid impulse and directional wake at normalized
 * pointer coordinates (nx, ny in [0, 1]) with pointer velocity (dvx, dvy).
 */
export function injectPointerImpulse(
  field: FluidFieldState,
  nx: number,
  ny: number,
  dvx: number,
  dvy: number,
  radiusCells = 4.6,
  strength = 1.0
): void {
  const cx = nx * (field.cols - 1);
  const cy = ny * (field.rows - 1);
  const r2 = radiusCells * radiusCells;
  const minX = Math.max(1, Math.floor(cx - radiusCells * 2));
  const maxX = Math.min(field.cols - 2, Math.ceil(cx + radiusCells * 2));
  const minY = Math.max(1, Math.floor(cy - radiusCells * 2));
  const maxY = Math.min(field.rows - 2, Math.ceil(cy + radiusCells * 2));
  const speed = Math.min(3.5, Math.hypot(dvx, dvy));

  for (let y = minY; y <= maxY; y++) {
    const dy = y - cy;
    for (let x = minX; x <= maxX; x++) {
      const dx = x - cx;
      const dist2 = dx * dx + dy * dy;
      if (dist2 > r2 * 3.5) continue;
      const falloff = Math.exp(-dist2 / r2);
      const idx = y * field.cols + x;
      // Combine vertical ripple press with tangential wake
      field.h[idx] = Math.max(-2.4, Math.min(2.4, field.h[idx] + falloff * (0.42 + speed * 0.55) * strength));
      field.vx[idx] = Math.max(-4, Math.min(4, field.vx[idx] + dvx * falloff * 0.85));
      field.vy[idx] = Math.max(-4, Math.min(4, field.vy[idx] + dvy * falloff * 0.85));
    }
  }
}

/**
 * Advances the 2D fluid wave + velocity field by one discrete step using a
 * damped Laplacian wave equation so pointer ripples propagate organically across
 * the OA glyph surface and settle smoothly without instability.
 */
export function stepFluidField(field: FluidFieldState, damping = 0.945, waveSpeed = 0.24): void {
  const { cols, rows, h, prev, vx, vy } = field;
  const next = new Float32Array(cols * rows);

  for (let y = 1; y < rows - 1; y++) {
    const rowOff = y * cols;
    for (let x = 1; x < cols - 1; x++) {
      const i = rowOff + x;
      const laplacian = h[i - 1] + h[i + 1] + h[i - cols] + h[i + cols] - 4 * h[i];
      const val = (2 * h[i] - prev[i] + waveSpeed * laplacian) * damping;
      next[i] = Math.max(-2.6, Math.min(2.6, val));
      vx[i] *= 0.91;
      vy[i] *= 0.91;
    }
  }

  prev.set(h);
  h.set(next);
}

/**
 * Maps a character from an OA pattern into a normalized structural weight [0, 1].
 */
export function glyphBaseWeight(ch: string): number {
  switch (ch) {
    case '█':
      return 1.0;
    case '▓':
      return 0.78;
    case '▒':
      return 0.52;
    case '░':
      return 0.28;
    case '·':
      return 0.08;
    default:
      return 0.0;
  }
}

const FLUID_GLYPH_RAMP = [' ', '·', '░', '▒', '▓', '█'] as const;

/**
 * Selects the dynamic Unicode block glyph given the base letter weight and
 * local fluid displacement energy.
 */
export function resolveFluidGlyph(baseWeight: number, waveEnergy: number): string {
  const combined = Math.max(0, Math.min(1, baseWeight + waveEnergy * 0.42));
  if (combined < 0.04) return ' ';
  const idx = Math.min(FLUID_GLYPH_RAMP.length - 1, Math.max(1, Math.round(combined * (FLUID_GLYPH_RAMP.length - 1))));
  return FLUID_GLYPH_RAMP[idx];
}

/**
 * Samples an OA pattern onto a target fluid grid with padding, returning a flat
 * Float32Array of base weights aligned with the fluid simulation cells.
 */
export function rasterizePatternToGrid(patternId: OAPatternId, cols: number, rows: number): Float32Array {
  const spec = OA_PATTERNS[patternId];
  const patRows = spec.rows.length;
  const patCols = Math.max(...spec.rows.map((r) => [...r].length));
  const weights = new Float32Array(cols * rows);

  // Fit pattern cleanly with balanced breathing margins (approx 78% width, 72% height)
  const marginX = Math.floor(cols * 0.11);
  const marginY = Math.floor(rows * 0.14);
  const innerW = Math.max(1, cols - marginX * 2);
  const innerH = Math.max(1, rows - marginY * 2);

  for (let y = 0; y < rows; y++) {
    const py = ((y - marginY) / innerH) * patRows;
    if (py < 0 || py >= patRows) continue;
    const rowChars = [...spec.rows[Math.floor(py)]];
    for (let x = 0; x < cols; x++) {
      const px = ((x - marginX) / innerW) * patCols;
      if (px < 0 || px >= rowChars.length) continue;
      weights[y * cols + x] = glyphBaseWeight(rowChars[Math.floor(px)]);
    }
  }
  return weights;
}
