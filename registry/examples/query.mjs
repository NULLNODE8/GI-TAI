#!/usr/bin/env node
// 範例 registry 查詢（輕量版自帶 36 件 grade A 母體，只示範定義形狀與容量門禁）。
// 全庫定義在姊妹專案 veri-spine：https://github.com/NULLNODE8/veri-spine
// 用法：
//   node registry/examples/query.mjs list [layout|mod|fx|formula|node]
//   node registry/examples/query.mjs get <uid>
//   node registry/examples/query.mjs check <uid> <數量>   # 超 soft 警告、超 hard 擋下（exit 1）
// 全部支援 --json。查不到 uid exit 1，不默默猜。
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const reg = JSON.parse(readFileSync(join(here, 'registry.json'), 'utf8'));
const args = process.argv.slice(2).filter((a) => a !== '--json');
const json = process.argv.includes('--json');
const [cmd, a1, a2] = args;
const out = (obj, text) => console.log(json ? JSON.stringify(obj, null, 2) : text);

if (cmd === 'list') {
  const items = reg.items.filter((i) => !a1 || i.uid.startsWith(a1 + ':'));
  out({ count: items.length, uids: items.map((i) => i.uid) },
    items.map((i) => `${i.uid}\t${i.name}\t容量 ${i.capacity.sweet}/${i.capacity.soft}/${i.capacity.hard} ${i.capacity.unit ?? ''}`).join('\n')
    + `\n共 ${items.length} 件（範例 registry；全庫見 veri-spine）`);
} else if (cmd === 'get' || cmd === 'check') {
  const item = reg.items.find((i) => i.uid === a1);
  if (!item) {
    console.error(`查不到 uid：${a1}（範例 registry 只有 ${reg.count} 件；全庫定義在 https://github.com/NULLNODE8/veri-spine）`);
    process.exit(1);
  }
  if (cmd === 'get') {
    out(item, [
      `${item.uid} — ${item.name}（grade ${item.grade}，證據 ${item.evidence}）`,
      `槽位：${item.slots.map((s) => s.key + (s.required ? '*' : '')).join('、') || '—'}`,
      `狀態：${item.states.join('、') || '—'}`,
      `容量 sweet/soft/hard：${item.capacity.sweet}/${item.capacity.soft}/${item.capacity.hard} ${item.capacity.unit ?? ''}`
        + (item.capacity.escalateTo.length ? `；超量改用 ${item.capacity.escalateTo.join('、')}` : ''),
      ...(item.implementation ? [`實作：registry/examples/${item.implementation}（定義與實作成對，可播）`] : []),
      ...item.gates.map((g) => `門禁：${g}`),
    ].join('\n'));
  } else {
    const n = Number(a2);
    if (!Number.isFinite(n)) { console.error('用法: check <uid> <數量>'); process.exit(2); }
    const { sweet, soft, hard, unit, escalateTo } = item.capacity;
    const verdict = n > hard ? 'REJECT' : n > soft ? 'WARN' : 'PASS';
    const msg = verdict === 'REJECT'
      ? `擋下：${a1} 數量 ${n} 超 hard ${hard} ${unit ?? ''}，改用 ${escalateTo.join('、') || '更大母體（查全庫 veri-spine）'}`
      : verdict === 'WARN'
        ? `警告：${a1} 數量 ${n} 超 soft ${soft}（hard ${hard}），開始擠，考慮拆分或改用 ${escalateTo.join('、') || '更大母體'}`
        : `通過：${a1} 數量 ${n} 在容量內（sweet ${sweet}／soft ${soft}／hard ${hard} ${unit ?? ''}）`;
    out({ uid: a1, items: n, sweet, soft, hard, verdict }, msg);
    process.exit(verdict === 'REJECT' ? 1 : 0);
  }
} else {
  console.log('用法: node registry/examples/query.mjs list [母群] | get <uid> | check <uid> <數量> [--json]');
  process.exit(cmd ? 2 : 0);
}
