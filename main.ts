import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse = "Sorry it's late. Dad fell off the ladder. Mom made me put him back up so she could yell, 'Get down!'";
const outputPath = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt');

writeFileSync(outputPath, excuse, 'utf8');
