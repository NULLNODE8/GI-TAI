#!/usr/bin/env node
/**
 * Harness Mechanical Gate: Deterministic HTML Artifact Auditor
 * Zero-dependency Node.js CLI (--json, exit 0=PASS, 1=REJECT, 2=USAGE ERROR)
 *
 * Scans built HTML against qa-review / art-director / art-director / motion-director / web-builder hard rules:
 *  - web-builder data-node attribute count (>0)
 *  - <img> missing onerror or alt
 *  - Project forbidden color (env GI_TAI_FORBIDDEN_COLOR, e.g. #RRGGBB; unset = no check)
 *  - Hardcoded hex colors outside :root
 *  - Font size < 13px (unless marked exempt: hud or .msg-status)
 *  - Left border ban on card / note / blockquote / scrollspy
 *  - Line-as-shadow/hint ban (2026-12-27 user rule): border/outline strokes,
 *    divider lines, <hr>, hard offset shadow (box-shadow blur=0);
 *    exempt only with a line-exempt user-request marker on the line
 *  - Infinite animation loops
 *  - Layout-thrashing animated properties & transition: all
 *  - Missing prefers-reduced-motion when animations/transitions exist
 *
 * Usage:
 *   node audit-html.mjs <file.html> [--skip-data-node] [--json]
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const jsonFlag = args.includes("--json");
const skipDataNode = args.includes("--skip-data-node");
const forbiddenColor = (process.env.GI_TAI_FORBIDDEN_COLOR || "").replace(/^#/, "").toLowerCase();
const fileArg = args.find((a) => !a.startsWith("--"));

if (!fileArg) {
  console.error("Usage: node audit-html.mjs <file.html> [--skip-data-node] [--json]");
  process.exit(2);
}

let html;
try {
  html = fs.readFileSync(path.resolve(fileArg), "utf8");
} catch (err) {
  console.error(`Cannot read file: ${err.message}`);
  process.exit(2);
}

const lines = html.split(/\r?\n/);
const violations = [];

function addViolation(code, owner, line, detail) {
  violations.push({ code, owner, line, detail });
}

// 1. web-builder data-node check
const dataNodes = html.match(/data-node=["'][^"']+["']/gi) || [];
if (!skipDataNode && dataNodes.length === 0) {
  addViolation("DATA_NODE_ZERO", "web-builder", 1, "成品未發現任何 data-node uid 標記，違反 web-builder 門禁");
}

// 2. <img> onerror & alt check
const imgRegex = /<img\b[^>]*>/gi;
let match;
while ((match = imgRegex.exec(html)) !== null) {
  const tag = match[0];
  const lineNum = html.slice(0, match.index).split(/\r?\n/).length;
  if (!/\bonerror\s*=/i.test(tag)) {
    addViolation("IMG_NO_ONERROR", "art-director", lineNum, `<img> 缺少 onerror fallback: ${tag.slice(0, 80)}`);
  }
  if (!/\balt\s*=/i.test(tag)) {
    addViolation("IMG_NO_ALT", "art-director", lineNum, `<img> 缺少 alt 屬性: ${tag.slice(0, 80)}`);
  }
}

// Extract <style> blocks with line offsets
const styleRegex = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
let hasMotion = false;
let hasReducedMotion = /prefers-reduced-motion/i.test(html);

while ((match = styleRegex.exec(html)) !== null) {
  const css = match[1];
  const baseLine = html.slice(0, match.index).split(/\r?\n/).length;
  const cssLines = css.split(/\r?\n/);

  let inRoot = false;
  let inKeyframes = false;
  let currentSelector = "";

  for (let i = 0; i < cssLines.length; i++) {
    const raw = cssLines[i];
    const lineNum = baseLine + i;
    const trimmed = raw.trim();

    if (/:root\b/.test(trimmed)) inRoot = true;
    if (/@keyframes\b/i.test(trimmed)) {
      inKeyframes = true;
      hasMotion = true;
    }
    if (trimmed.includes("{") && !trimmed.startsWith("@")) {
      currentSelector = trimmed.split("{")[0].trim();
    }

    // Project forbidden color (opt-in via env)
    if (forbiddenColor && new RegExp("#" + forbiddenColor + "\\b", "i").test(trimmed)) {
      addViolation("COLOR_FORBIDDEN", "style-lead", lineNum, `出現專案禁用色 #${forbiddenColor}`);
    }

    // Hardcoded hex outside :root (skip comments)
    if (!inRoot && !trimmed.startsWith("/*") && /#[0-9a-fA-F]{3,8}\b/.test(trimmed) && !/var\(/.test(trimmed)) {
      addViolation("TOKEN_HARDCODED_HEX", "style-lead", lineNum, `非 :root 區出現寫死色碼，應改用語意 token var(--*): ${trimmed.slice(0, 80)}`);
    }

    // Font size < 13px
    const fsMatch = trimmed.match(/font-size\s*:\s*(\d+(?:\.\d+)?)px/i);
    if (fsMatch) {
      const px = parseFloat(fsMatch[1]);
      const isExempt = /exempt\s*:\s*hud/i.test(trimmed) || /\.msg-status/.test(currentSelector);
      if (px < 13 && !isExempt) {
        addViolation("FONT_SIZE_UNDER_13PX", "art-director", lineNum, `字級 ${px}px 低於 13px 紅線且未標註合法豁免`);
      }
    }

    // Left border ban on card / note / blockquote / scrollspy
    if (/border-left(?:-width|-color)?\s*:|border-inline-start\s*:/i.test(trimmed)) {
      const borderVal = trimmed.match(/(?:border-left(?:-width|-color)?|border-inline-start)\s*:\s*([^;]+)/i)?.[1] || "";
      if (/(card|note|blockquote|quote|scrollspy|toc)/i.test(currentSelector) && !/^(?:none|0(?:px)?\b)/i.test(borderVal.trim())) {
        addViolation("LEFT_BORDER_BANNED", "art-director", lineNum, `禁用左線出現在 ${currentSelector}: ${trimmed.slice(0, 70)}`);
      }
    }

    // Line-as-shadow/hint ban (2026-12-27): no strokes/dividers/hard shadows
    // to express depth, separation or hints unless user explicitly requested.
    if (!/line-exempt\s*:\s*user-request/i.test(trimmed)) {
      const borderMatch = trimmed.match(/(?:^|[;{\s])border(?:-(?:top|bottom|left|right|inline(?:-start|-end)?|block(?:-start|-end)?))?\s*:\s*([^;}]+)/i)
        || trimmed.match(/(?:^|[;{\s])outline\s*:\s*([^;}]+)/i);
      if (borderMatch) {
        const v = borderMatch[1].trim().toLowerCase();
        const width = v.match(/(\d+(?:\.\d+)?)px/);
        if (!/^(none|0(?:px)?\b|hidden)/.test(v) && !/transparent/.test(v)
            && /(solid|dashed|dotted|double)/.test(v) && (!width || parseFloat(width[1]) > 0)) {
          addViolation("LINE_SHADOW_HINT_BANNED", "art-director", lineNum, `禁用線條表示陰影/分隔/提示（改底色階差/柔影/字重/間距；使用者明確要求才標 line-exempt: user-request）: ${trimmed.slice(0, 80)}`);
        }
      }
      const shadowMatch = trimmed.match(/box-shadow\s*:\s*([^;}]+)/i);
      if (shadowMatch && !/^none/i.test(shadowMatch[1].trim())) {
        for (const part of shadowMatch[1].split(/,(?![^()]*\))/)) {
          const lens = [...part.matchAll(/(-?\d+(?:\.\d+)?)(?:px)?(?=\s|$)/g)].map((m) => parseFloat(m[1]));
          // offset-x offset-y blur(=0 or omitted) => hard line-like shadow
          if (lens.length >= 2 && (lens[0] !== 0 || lens[1] !== 0) && (lens.length < 3 || lens[2] === 0)) {
            addViolation("LINE_SHADOW_HINT_BANNED", "art-director", lineNum, `禁用硬邊偏移陰影（blur=0，改柔影 blur>0）: ${trimmed.slice(0, 80)}`);
            break;
          }
        }
      }
    }

    // Motion checks
    if (/\b(animation|transition)\s*:/i.test(trimmed)) {
      hasMotion = true;
    }
    if (/\banimation(?:-[a-z-]+)?\s*:[^;]*\binfinite\b/i.test(trimmed)) {
      addViolation("MOTION_INFINITE", "motion-director", lineNum, `禁止 infinite 無限循環動畫: ${trimmed.slice(0, 80)}`);
    }
    if (/\btransition\s*:\s*all\b/i.test(trimmed)) {
      addViolation("MOTION_TRANSITION_ALL", "motion-director", lineNum, "禁止 transition: all，須限定 transform / opacity");
    }
    if (inKeyframes && /(?:^|[{;\s])(top|left|right|bottom|width|height|margin|padding)\s*:/i.test(raw)) {
      addViolation("MOTION_LAYOUT_PROP", "motion-director", lineNum, `動畫禁止作用於 layout 屬性（僅限 transform/opacity）: ${trimmed}`);
    }

    if (trimmed.includes("}")) {
      if (inRoot) inRoot = false;
      if (inKeyframes && trimmed === "}") inKeyframes = false;
    }
  }
}

// Inline style check for project forbidden color
lines.forEach((raw, idx) => {
  if (forbiddenColor && new RegExp("style=[\"'][^\"']*#" + forbiddenColor + "\\b", "i").test(raw)) {
    addViolation("COLOR_FORBIDDEN", "style-lead", idx + 1, `行內樣式出現專案禁用色 #${forbiddenColor}`);
  }
});

// <hr> divider line ban (same rule)
lines.forEach((raw, idx) => {
  if (/<hr\b/i.test(raw) && !/line-exempt\s*:\s*user-request/i.test(raw)) {
    addViolation("LINE_SHADOW_HINT_BANNED", "art-director", idx + 1, "禁用 <hr> 分隔線（改間距/底色階差）");
  }
});

if (hasMotion && !hasReducedMotion) {
  addViolation("MOTION_NO_REDUCED_MEDIA", "motion-director", 1, "頁面含動畫或過渡效果，但缺少 @media (prefers-reduced-motion: reduce)");
}

const passed = violations.length === 0;
const report = {
  status: passed ? "PASS" : "REJECT",
  file: fileArg,
  metrics: {
    dataNodeCount: dataNodes.length,
    hasMotion,
    hasReducedMotion,
    violationCount: violations.length
  },
  reworkOwners: [...new Set(violations.map((v) => v.owner))],
  violations
};

if (jsonFlag) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`[${report.status}] ${fileArg} — data-node: ${dataNodes.length}, violations: ${violations.length}`);
  for (const v of violations) {
    console.log(`  - [${v.code}] (${v.owner}) L${v.line}: ${v.detail}`);
  }
}

process.exit(passed ? 0 : 1);
