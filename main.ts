// Writes the one-line excuse to entry.txt
const fs = require('node:fs');
const path = require('node:path');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), "Sorry I'm late \u2014 my cat slept on my phone and muffled my alarm. She denies everything. On my way, 15 minutes out.", 'utf8');
