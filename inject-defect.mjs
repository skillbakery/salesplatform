#!/usr/bin/env node
// Lab 20, Part 3: plants ONE cross-stack defect for you to diagnose.
// Usage (from the sales-platform folder):  node ../Lab_Assets_20/given/scripts/inject-defect.mjs
// (or node ../given/scripts/inject-defect.mjs when the pack's setup script made sales-platform)
// It changes a single line somewhere between the database and the browser and
// records nothing about where. Find it with the five-hop method, fix it, re-test.
import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2] ?? '.';
const file = path.join(root, 'server', 'services', 'saleService.js');
if (!fs.existsSync(file)) {
  console.error('Run this from the sales-platform folder (or pass its path).');
  process.exit(1);
}
const before = fs.readFileSync(file, 'utf8');
const marker = 'c.name            AS "customerName",';
if (!before.includes(marker)) {
  console.error('Defect already planted, or the file has changed. Restore saleService.js from git first.');
  process.exit(1);
}
fs.writeFileSync(file, before.replace(marker, 'c.name            AS customer_name,'));
console.log('A defect has been planted. Restart the API, open the Sales page, and start diagnosing.');
