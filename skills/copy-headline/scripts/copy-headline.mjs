#!/usr/bin/env node
// copy-headline 管理者 CLI：index 查詢與派工單檢查
import { readFileSync } from 'node:fs';
const idx = JSON.parse(readFileSync(new URL('../index.json', import.meta.url), 'utf8'));
const cmd = process.argv[2] || 'index';
if (cmd === 'index') console.log(JSON.stringify(idx, null, 2));
else if (cmd === 'check') {
  const ok = idx.name && idx.cli && idx.outcome;
  console.log(ok ? `${idx.name} ok` : `${idx.name} 缺欄位`);
  process.exit(ok ? 0 : 1);
} else { console.error('用法: index|check'); process.exit(2); }
