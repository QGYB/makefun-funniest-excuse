import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse = "Sorry it's late. My four-year-old locked me out. I had to teach him clockwise through the mail slot.";
const outputPath = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt');

writeFileSync(outputPath, excuse, 'utf8');
