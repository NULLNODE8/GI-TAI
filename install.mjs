#!/usr/bin/env node
// GI-TAI 輕量包安裝：把 skills/＋registry/（及選配 AGENTS.md）複製到目標專案。
// 預設 dry-run 只列清單不寫入；加 --apply 才真的複製。目標已有同名檔預設跳過，--force 才覆寫。
import { cpSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const get = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const target = get('--target');
if (!target || args.includes('--help')) {
  console.log('用法: node install.mjs --target <專案目錄> [--with-agents] [--apply] [--force]');
  console.log('預設 dry-run；--apply 才寫入；目標已有同名檔跳過，--force 覆寫。');
  process.exit(target ? 0 : 2);
}
const apply = args.includes('--apply'), force = args.includes('--force');
const dest = resolve(target);
const items = [['skills', join(dest, 'skills')], ['registry', join(dest, 'registry')]];
if (args.includes('--with-agents')) items.push(['AGENTS.md', join(dest, 'AGENTS.md')]);
let files = 0, skipped = 0;
const walk = (src, dst) => {
  for (const name of readdirSync(src)) {
    const s = join(src, name), d = join(dst, name);
    if (statSync(s).isDirectory()) walk(s, d);
    else if (existsSync(d) && !force) { skipped++; console.log(`skip (exists) ${d}`); }
    else { files++; console.log(`${apply ? 'copy' : 'would copy'} ${s} -> ${d}`); if (apply) cpSync(s, d, { recursive: true }); }
  }
};
for (const [rel, dst] of items) {
  const src = join(here, rel);
  if (statSync(src).isDirectory()) walk(src, dst);
  else if (existsSync(dst) && !force) { skipped++; console.log(`skip (exists) ${dst}`); }
  else { files++; console.log(`${apply ? 'copy' : 'would copy'} ${src} -> ${dst}`); if (apply) cpSync(src, dst); }
}
console.log(`${apply ? 'installed' : 'dry-run'}: ${files} files, ${skipped} skipped -> ${dest}${apply ? '' : ' (加 --apply 才寫入)'}`);
