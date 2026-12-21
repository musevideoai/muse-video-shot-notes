#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { parse } from 'csv-parse/sync';

const ratios = new Set(['16:9', '9:16', '1:1', '4:3', '3:4', '21:9']);
const creditsPerSecond = 4;
const required = ['clip_id', 'status', 'aspect_ratio', 'requested_duration_s'];

function estimate(csv) {
  const [header, ...rows] = parse(csv, { bom: true, trim: true, skip_empty_lines: true });
  if (!header || required.some(name => !header.includes(name))) {
    throw new Error('Required CSV columns: ' + required.join(', '));
  }
  if (new Set(header).size !== header.length) throw new Error('Duplicate column name.');

  const seen = new Set();
  const lines = [];
  let total = 0;
  for (const [index, row] of rows.entries()) {
    const field = name => row[header.indexOf(name)].trim();
    const id = field('clip_id');
    if (!id || !field('status')) throw new Error('Missing clip_id or status in record ' + (index + 2));
    if (seen.has(id)) throw new Error('Duplicate clip_id: ' + id);
    seen.add(id);
    if (field('status').toLowerCase() !== 'planned') continue;

    const ratio = field('aspect_ratio');
    const duration = field('requested_duration_s');
    if (!ratios.has(ratio)) throw new Error(id + ': unsupported aspect ratio ' + ratio);
    if (!/^\d+$/.test(duration) || Number(duration) < 4 || Number(duration) > 30) {
      throw new Error(id + ': expected a whole number of seconds from 4 to 30.');
    }
    const seconds = Number(duration);
    total += seconds;
    lines.push([id, ratio, seconds + 's', seconds * creditsPerSecond + ' credits'].join('  '));
  }
  lines.push('Planned: ' + lines.length + ' | Skipped: ' + (rows.length - lines.length));
  lines.push('Estimated: ' + total + 's at ' + creditsPerSecond + ' credits/s = ' + total * creditsPerSecond + ' credits');
  return lines.join('\n');
}

const args = process.argv.slice(2);
if (args.length !== 1 || args[0] === '--help') {
  console.log('Usage: muse-video-shot-notes <shot-log.csv>');
  if (args.length !== 1) process.exitCode = 1;
} else {
  try {
    console.log(estimate(readFileSync(args[0], 'utf8')));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
