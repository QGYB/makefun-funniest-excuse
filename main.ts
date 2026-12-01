import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse = "Sorry it's late. Dad fell off the ladder. I put him right back up so Mom could tell him to get down.";
const outputPath = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt');

writeFileSync(outputPath, excuse, 'utf8');
