import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "I sent it Friday, but to the wrong Dave, and he sent back notes, and honestly Dave's notes are good.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
