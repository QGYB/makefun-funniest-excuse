import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "I gave my nan remote access to fix her email and she's been in my computer since Sunday. She's tidied.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
