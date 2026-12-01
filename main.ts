import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse = "It's done, it's just on the laptop at my ex's, and I'm not ready to see how happy the dog is without me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), excuse, 'utf8');
