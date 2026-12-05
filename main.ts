// Sell a Comb to a Bald Man in One Line, one line only
// A dead-straight sales pitch for a treadmill to a sloth: the mismatch
// is the joke, and the laugh lands in the last few words.
// One line, at most 199 characters, written to /output/entry.txt.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function flag(name: string, fallback: string): string {
  const i = process.argv.indexOf(`--${name}`);
  if (i >= 0 && i + 1 < process.argv.length) return process.argv[i + 1]!;
  const eq = process.argv.find((a) => a.startsWith(`--${name}=`));
  return eq === undefined ? fallback : eq.slice(name.length + 3);
}

const pitch =
  "Treadmill, $49 — your sloth has been promising to start Monday for three years, and this one ships with a snooze button.";

if (pitch.length < 1 || pitch.length > 199) {
  process.stderr.write(`pitch: line is ${pitch.length} characters, outside the 1-199 cap\n`);
  process.exit(1);
}

const outDir = flag('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), pitch);
process.stdout.write(`pitch: wrote ${join(outDir, 'entry.txt')} (${pitch.length} characters)\n`);
