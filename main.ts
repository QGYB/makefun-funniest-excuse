import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse = "Sorry it's late. My kid changed the Wi-Fi password. I could have it back when I finished my peas.";
const outputPath = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.txt');

writeFileSync(outputPath, excuse, 'utf8');
