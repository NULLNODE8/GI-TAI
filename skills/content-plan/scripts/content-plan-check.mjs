#!/usr/bin/env node
// content-plan-check：content-plan 散文機械驗證（文本規範 §5 機械檢查五項）
//   1 Intent 行齊（每頁一節必有）  2 uid 逐件查 spec-truth 真值（查不到擋）
//   3 數字越界（px/rem/圓角/字級等尺寸單位進散文擋，附錄除外）
//   4 收斂標註八軸（缺標註擋；缺軸警告，--strict 擋；軸名打錯擋）
//   5 形容詞掃描（警告，--strict 擋）
// 用法：node content-plan-check.mjs <散文.md...> [--json] [--strict]
// exit：0 通過（可帶警告）／1 有擋下項／2 用法或讀檔錯誤
// 真值來源：預設讀同目錄 examples/uids.json（輕量包範例 registry）；
// 有完整 spec-truth registry 時設環境變數 GI_TAI_REGISTRY_DIR 指向定義目錄（definitions.mjs 等），逐件查 uid/nodeRef。
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const AXES = ['layout', 'state', 'validation', 'permission', 'sync', 'notification', 'strength', 'exclude'];
// 文本規範 §5 明列四詞＋同類不可量測詞；只警告不擋（人工判）
export const ADJECTIVES = ['適當', '友善', '明顯', '快速', '恰當', '適度', '美觀', '好看', '舒適', '合理'];
export const ADJECTIVES_EN = ['appropriate', 'user-friendly', 'obvious', 'fast', 'proper', 'moderate', 'beautiful', 'nice-looking', 'comfortable', 'reasonable'];
const SIZE_PATTERNS = [
  { re: /\d+(?:\.\d+)?\s*(?:px|rem|em|vw|vh|vmin|vmax|pt)\b/i, why: '尺寸單位（歸白模型 token，引用 uid 不重述）' },
  { re: /\d+(?:\.\d+)?\s*ms\b/i, why: '動效時長（歸 motion-director/factor-bank，引用 fx: uid）' },
  { re: /(?:圓角|字級|行高|間距|內距|外距)\s*[:：]?\s*\d/, why: '尺寸數字（歸白模型 token）' },
  { re: /\b(?:padding|margin|gap|border-radius|font-size)\s*[:：]?\s*\d/i, why: 'CSS 尺寸（歸白模型 token）' },
  { re: /\d+\s*[×x]\s*\d+(?!\s*(?:秒|分|小時|天|件|個|人|元|%))/, why: '疑似尺寸乘積（如 96×96，歸白模型）' },
];

export async function loadRegistryUids(registryDir) {
  const uidsFile = join(registryDir, 'uids.json');
  if (existsSync(uidsFile)) return new Set(JSON.parse(readFileSync(uidsFile, 'utf8')));
  const files = ['definitions.mjs', 'content-nodes.mjs', 'site-nodes.mjs', 'expansion.mjs']
    .filter((f) => existsSync(join(registryDir, f)));
  const mods = await Promise.all(files.map((f) => import(pathToFileURL(join(registryDir, f)).href)));
  const uids = new Set();
  const walk = (v, d) => {
    if (!v || typeof v !== 'object' || d > 3) return;
    if (typeof v.uid === 'string') { uids.add(v.uid); if (v.uid.startsWith('node:web-')) uids.add('web:' + v.uid.slice(9)); } // canonical＋舊 web: 別名都算真值
    if (typeof v.nodeRef === 'string') uids.add(v.nodeRef);
    if (Array.isArray(v.aliases)) for (const a of v.aliases) if (typeof a === 'string' && a.includes(':')) uids.add(a);
    if (Array.isArray(v)) v.forEach((x) => walk(x, d + 1));
    else if (d < 2) Object.values(v).forEach((x) => walk(x, d + 1));
  };
  for (const m of mods) for (const v of Object.values(m)) if (typeof v !== 'function') walk(v, 0);
  return uids;
}

// 純函式核心（test 直接呼叫）：回 {errors:[],warnings:[],pages,uidsChecked}
export function checkText(text, registryUids, { strict = false } = {}) {
  const errors = [], warnings = [];
  const lines = text.split('\n');
  // 附錄（由定義生成）之後不掃數字/形容詞；uid 仍查
  const appendixAt = lines.findIndex((l) => /^#{1,3}\s*(?:附錄|Appendix)\b/i.test(l));
  const inAppendix = (i) => appendixAt >= 0 && i >= appendixAt;

  // --- 頁面切分與 Intent ---
  const pageStarts = [];
  lines.forEach((l, i) => { if (/^##\s+(?:頁面|Page)\s*[:：]/i.test(l)) pageStarts.push(i); });
  if (!pageStarts.length) errors.push('找不到頁面節（## 頁面：<頁名> 或 ## Page: <name>），散文須逐頁成節');
  const pages = pageStarts.map((s, k) => ({
    title: lines[s].replace(/^##\s+(?:頁面|Page)\s*[:：]\s*/i, '').trim(),
    from: s, to: k + 1 < pageStarts.length ? pageStarts[k + 1] : lines.length,
  }));
  for (const p of pages) {
    const body = lines.slice(p.from, p.to);
    const intent = body.find((l) => /^\*\*Intent\*\*\s*[:：]/.test(l) || /^Intent\s*[:：]/.test(l));
    if (!intent) errors.push(`頁「${p.title}」缺 Intent 行（**Intent**：一句話）`);
    else if (intent.replace(/^\*?\*?Intent\*?\*?\s*[:：]\s*/, '').trim().length < 8)
      warnings.push(`頁「${p.title}」Intent 過短，驗收無從對照`);
    // --- 收斂標註八軸 ---
    const markAt = body.findIndex((l) => /收斂標註|Convergence(?:\s+annotations?)?/i.test(l));
    if (markAt < 0) { errors.push(`頁「${p.title}」缺收斂標註（**收斂標註** 或 **Convergence annotations**，八軸逐項，缺軸寫「無」/none）`); continue; }
    const found = new Set();
    for (const l of body.slice(markAt + 1)) {
      const m = l.match(/^\s*[-*]\s*`?([a-z][a-z-]*)`?\s*[:：]/);
      if (!m) continue;
      if (!AXES.includes(m[1])) errors.push(`頁「${p.title}」收斂標註未知軸「${m[1]}」（八軸：${AXES.join('/')}）`);
      else found.add(m[1]);
      if (m[1] === 'strength' && !/[0-3]|無|\bnone\b/i.test(l))
        warnings.push(`頁「${p.title}」strength 未標 0–3（查 spec-truth，不自算）`);
    }
    const missing = AXES.filter((a) => !found.has(a));
    if (missing.length) {
      const msg = `頁「${p.title}」收斂標註缺軸 ${missing.join('/')}（規範：缺軸寫「無」不省略）`;
      (strict ? errors : warnings).push(msg);
    }
  }

  // --- uid 逐件查真值 ---
  const cited = new Map(); // uid -> 首現行號
  lines.forEach((l, i) => {
    for (const m of l.matchAll(/\b(?:node|fx|web|mod|layout|scene|formula):[\p{L}0-9][\p{L}0-9/-]*/gu)) { // mod/layout/scene/formula 母群前綴（2026-12-26）
      const uid = m[0].replace(/-+$/, '');
      if (!cited.has(uid)) cited.set(uid, i + 1);
    }
  });
  for (const [uid, ln] of cited)
    if (!registryUids.has(uid)) errors.push(`L${ln} uid 查無真值 ${uid}（spec-truth 未登記，查不到擋下）`);

  // --- 數字越界＋形容詞（附錄除外） ---
  let inFence = false;
  lines.forEach((l, i) => {
    if (/^```/.test(l)) inFence = !inFence;
    if (inFence || inAppendix(i)) return;
    for (const { re, why } of SIZE_PATTERNS) {
      const m = l.match(re);
      if (m) errors.push(`L${i + 1} 數字越界「${m[0]}」${why}`);
    }
    for (const adj of ADJECTIVES)
      if (l.includes(adj)) (strict ? errors : warnings).push(`L${i + 1} 形容詞「${adj}」單獨出現，換可量測敘述（人工判）`);
    for (const adj of ADJECTIVES_EN)
      if (new RegExp(`\\b${adj}\\b`, 'i').test(l)) (strict ? errors : warnings).push(`L${i + 1} adjective "${adj}" alone, use a measurable statement (human judgment)`);
  });

  return { errors, warnings, pages: pages.length, uidsChecked: cited.size };
}

async function main() {
  const args = process.argv.slice(2);
  const json = args.includes('--json'), strict = args.includes('--strict');
  const files = args.filter((a) => !a.startsWith('--'));
  if (!files.length || args.includes('--help') || args.includes('-h')) {
    console.log('用法：node content-plan-check.mjs <散文.md...> [--json] [--strict]\n'
      + '檢查：Intent 行齊／uid 逐件查 spec-truth 真值／數字越界（px 等）／收斂標註八軸／形容詞掃描\n'
      + 'exit：0 通過（可帶警告）／1 擋下／2 用法或讀檔錯誤；--strict 缺軸與形容詞也擋');
    process.exit(files.length ? 0 : 2);
  }
  const here = dirname(fileURLToPath(import.meta.url));
  const registryDir = process.env.GI_TAI_REGISTRY_DIR || join(here, 'examples');
  if (!existsSync(join(registryDir, 'uids.json')) && !existsSync(join(registryDir, 'definitions.mjs'))) {
    console.error(`✗ 找不到 registry（${registryDir} 需有 uids.json 或 definitions.mjs；設 GI_TAI_REGISTRY_DIR 覆寫）`);
    process.exit(2);
  }
  const t0 = Date.now();
  const registryUids = await loadRegistryUids(registryDir);
  const results = [];
  for (const f of files) {
    let text;
    try { text = readFileSync(f, 'utf8'); }
    catch (e) { console.error(`✗ 讀不到 ${f}：${e.code || e.message}`); process.exit(2); }
    results.push({ file: f, ...checkText(text, registryUids, { strict }) });
  }
  const failed = results.filter((r) => r.errors.length);
  const ms = Date.now() - t0;
  if (json) {
    console.log(JSON.stringify({ ok: !failed.length, command: 'content-plan-check', strict,
      registryUids: registryUids.size, ms, results }, null, 2));
  } else {
    for (const r of results) {
      console.log(`${r.errors.length ? '✗' : '✓'} ${r.file}（${r.pages} 頁、uid 查 ${r.uidsChecked} 件）`);
      r.errors.forEach((e) => console.log(`  ✗ ${e}`));
      r.warnings.forEach((w) => console.log(`  ⚠ ${w}`));
    }
    console.log(`結果：${results.length - failed.length} 通過 / ${failed.length} 擋下`
      + `（registry 真值 ${registryUids.size} 件，${ms}ms）`);
  }
  process.exit(failed.length ? 1 : 0);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
