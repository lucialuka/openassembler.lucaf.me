import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createFluidField,
  glyphBaseWeight,
  injectPointerImpulse,
  OA_PATTERNS,
  rasterizePatternToGrid,
  resolveFluidGlyph,
  stepFluidField,
} from './fluidOA';

test('all four OA patterns rasterize non-empty architectural geometry', () => {
  for (const id of ['monolith', 'vortex', 'circuit', 'classic'] as const) {
    assert.ok(OA_PATTERNS[id].rows.length >= 7, `${id} should have >= 7 rows`);
    const grid = rasterizePatternToGrid(id, 84, 28);
    assert.equal(grid.length, 84 * 28);
    let nonZero = 0;
    for (let i = 0; i < grid.length; i++) {
      if (grid[i] > 0) nonZero++;
    }
    assert.ok(nonZero > 120, `${id} should populate >120 active cells, got ${nonZero}`);
  }
});

test('pointer impulse creates localized fluid energy that propagates and damps cleanly', () => {
  const field = createFluidField(40, 20);
  injectPointerImpulse(field, 0.5, 0.5, 1.5, -0.5, 3.0, 1.0);

  const centerIdx = 10 * 40 + 20;
  const initialPeak = field.h[centerIdx];
  assert.ok(initialPeak > 0.4, `expected peak > 0.4, got ${initialPeak}`);
  assert.ok(field.vx[centerIdx] > 0.5, 'expected positive horizontal wake');

  // Step 40 iterations and confirm finite bounded propagation + energy decay
  for (let i = 0; i < 40; i++) {
    stepFluidField(field);
  }
  let maxAbs = 0;
  for (let i = 0; i < field.h.length; i++) {
    assert.ok(Number.isFinite(field.h[i]), 'fluid height must stay finite');
    maxAbs = Math.max(maxAbs, Math.abs(field.h[i]));
  }
  assert.ok(maxAbs < initialPeak, 'damped wave should lose peak amplitude over time');
});

test('glyph weight and fluid glyph ramp map cleanly across block densities', () => {
  assert.equal(glyphBaseWeight('█'), 1.0);
  assert.equal(glyphBaseWeight('░'), 0.28);
  assert.equal(glyphBaseWeight(' '), 0.0);
  assert.equal(resolveFluidGlyph(0, 0), ' ');
  assert.equal(resolveFluidGlyph(1.0, 0.4), '█');
  assert.notEqual(resolveFluidGlyph(0.3, 0.35), ' ');
});
