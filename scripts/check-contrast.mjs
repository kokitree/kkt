/**
 * Checks every palette in src/styles/palettes.css against WCAG 2.2 AA.
 * Text pairs need 4.5:1, control outlines and focus rings need 3:1.
 * Exits with code 1 when any pair fails, so it can gate CI.
 */
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/palettes.css', import.meta.url), 'utf8');

const blocks = [...css.matchAll(/\[data-palette='(\w+)'\](\[data-theme='dark'\])?\s*\{([^}]*)\}/g)];

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const surfaces = ['bg', 'surface', 'surface-2'];
const checks = [
  ...surfaces.flatMap((s) => [
    ['text', s, 4.5],
    ['muted', s, 4.5],
    ['accent-text', s, 4.5],
  ]),
  ['text', 'accent-soft', 4.5],
  ['accent-text', 'accent-soft', 4.5],
  ['accent-ink', 'accent', 4.5],
  ['border-strong', 'bg', 3],
  ['border-strong', 'surface', 3],
  ['focus', 'bg', 3],
  ['focus', 'surface', 3],
  ['accent', 'bg', 3],
];

let failures = 0;
for (const [, name, dark, body] of blocks) {
  const tokens = Object.fromEntries(
    [...body.matchAll(/--ld-([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(([, k, v]) => [k, v]),
  );
  const label = `${name} ${dark ? 'dark' : 'light'}`;
  let worst = Infinity;
  for (const [fg, bg, min] of checks) {
    const r = ratio(tokens[fg], tokens[bg]);
    worst = Math.min(worst, r / min);
    if (r < min) {
      failures++;
      console.error(`FAIL ${label}: ${fg} on ${bg} = ${r.toFixed(2)} (needs ${min})`);
    }
  }
  console.log(`${label.padEnd(12)} ${checks.length} pairs, tightest margin ${(worst * 100 - 100).toFixed(0)}% above minimum`);
}

if (blocks.length !== 2) {
  console.error(`Expected 2 palette blocks, found ${blocks.length}`);
  process.exit(1);
}
process.exit(failures ? 1 : 0);
