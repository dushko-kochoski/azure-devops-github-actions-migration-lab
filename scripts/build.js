'use strict';

const fs = require('node:fs');
const path = require('node:path');

const { createMigrationSummary } = require('../src/index');

const outputDir = path.join(__dirname, '..', 'dist');
const outputFile = path.join(outputDir, 'migration-summary.json');

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputFile, `${JSON.stringify(createMigrationSummary(), null, 2)}\n`);

console.log(`Build complete: ${path.relative(process.cwd(), outputFile)}`);
