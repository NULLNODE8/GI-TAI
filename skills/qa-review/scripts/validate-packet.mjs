#!/usr/bin/env node
/**
 * Harness Mechanical Gate: Dispatch / Handoff Packet Validator
 * Zero-dependency Node.js CLI (--json, exit 0=PASS, 1=BLOCKED, 2=USAGE ERROR)
 *
 * Usage:
 *   node validate-packet.mjs <packet.json> [--type generic|art-director|motion-director] [--json]
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const jsonFlag = args.includes("--json");
const typeIdx = args.indexOf("--type");
const packetType = typeIdx !== -1 ? args[typeIdx + 1] : null;
const fileArg = args.find((a, i) => !a.startsWith("--") && (typeIdx === -1 || i !== typeIdx + 1));

if (!fileArg) {
  console.error("Usage: node validate-packet.mjs <packet.json> [--type generic|art-director|motion-director] [--json]");
  process.exit(2);
}

let packet;
try {
  packet = JSON.parse(fs.readFileSync(path.resolve(fileArg), "utf8"));
} catch (err) {
  const out = { status: "error", error: `Cannot read/parse JSON: ${err.message}` };
  console.log(jsonFlag ? JSON.stringify(out, null, 2) : out.error);
  process.exit(2);
}

const resolvedType = packetType || packet.type || "generic";
const errors = [];
const warnings = [];

const VAGUE_WORDS = ["好看", "不錯", "順眼", "完整", "專業", "高級", "正常", "looks good", "nice"];

// 1. qa-review 6-field universal contract
const requiredTop = ["goal", "constraints", "inputs", "source", "acceptance", "deadline", "owner", "artifactTarget", "skillPath"];
for (const k of requiredTop) {
  const v = packet[k];
  if (v === undefined || v === null || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && v.length === 0)) {
    errors.push({ code: "MISSING_FIELD", field: k, message: `缺少必填欄位: ${k}` });
  }
}

// Check vague acceptance criteria
if (typeof packet.acceptance === "string") {
  if (packet.acceptance.trim().length < 8) {
    errors.push({ code: "VAGUE_ACCEPTANCE", field: "acceptance", message: "驗收條件過短，必須寫明客觀量法或 CLI 指令" });
  }
  for (const w of VAGUE_WORDS) {
    if (packet.acceptance.includes(w) && !packet.acceptance.includes("audit-html") && !/\d/.test(packet.acceptance)) {
      errors.push({ code: "SUBJECTIVE_ACCEPTANCE", field: "acceptance", message: `驗收條件含主觀詞「${w}」且無數字或掃描指令` });
    }
  }
}

// 2. art-director mechanical rules
if (resolvedType === "art-director") {
  const VALID_STAGES = ["recipe", "style", "pattern", "material"];
  if (!VALID_STAGES.includes(packet.stage)) {
    errors.push({ code: "ART_DIRECTOR_INVALID_STAGE", field: "stage", message: `art-director stage 必須為 ${VALID_STAGES.join("/")}` });
  } else if (packet.stage !== "recipe" && packet.prevStageApproved !== true) {
    errors.push({
      code: "ART_DIRECTOR_STAGE_SKIP",
      field: "prevStageApproved",
      message: `art-director 嚴禁跳站或平行亂跑：進入 ${packet.stage} 前必須先通過前一站驗收 (prevStageApproved: true)`
    });
  }

  if (!packet.boundaryToken || !/^boundary-token/.test(String(packet.boundaryToken))) {
    errors.push({ code: "MISSING_BOUNDARY_TOKEN", field: "boundaryToken", message: "art-director 派工前必須先跑 boundary 並填入 boundary-token token" });
  }

  const sections = Array.isArray(packet.sections) ? packet.sections : [];
  if (sections.length === 0) {
    errors.push({ code: "ART_DIRECTOR_NO_SECTIONS", field: "sections", message: "sections 陣列不可為空" });
  } else {
    const peaks = sections.filter((s) => s.peak === true);
    if (peaks.length > 1) {
      errors.push({ code: "ART_DIRECTOR_MULTI_PEAK", field: "sections", message: `整頁最多 1 個視覺峰值，目前標記了 ${peaks.length} 個` });
    }
    for (let i = 0; i < sections.length; i++) {
      const s = sections[i];
      if (!s.id || !s.weight || !s.executor) {
        errors.push({ code: "ART_DIRECTOR_SECTION_INCOMPLETE", field: `sections[${i}]`, message: `段落 ${s.id || i} 缺少 id/weight/executor` });
      }
      if (i > 0 && s.recipe && sections[i - 1].recipe && s.recipe === sections[i - 1].recipe) {
        errors.push({
          code: "ART_DIRECTOR_ADJACENT_REPEAT",
          field: `sections[${i}]`,
          message: `相鄰段落「${sections[i - 1].id}」與「${s.id}」重複使用相同版型「${s.recipe}」，違反節奏變化`
        });
      }
    }
  }
}

// 3. motion-director mechanical rules
if (resolvedType === "motion-director") {
  const ACTION_TO_EXECUTOR = {
    "進場": "enter",
    "點擊": "interact",
    "按住": "interact",
    "切換": "interact",
    "輸入": "interact",
    "懸停": "move",
    "拖曳": "move",
    "捲動": "move",
    "常駐": "ambient",
    "狀態變化": "ambient"
  };
  const TOOL_ROLES = new Set(["nav", "form", "data", "admin", "tool", "後台", "表單", "導覽"]);
  const VALID_MOODS = new Set(["calm", "festive", "editorial", "tool"]);

  if (!packet.boundaryToken || !/^boundary-token/.test(String(packet.boundaryToken))) {
    errors.push({ code: "MISSING_BOUNDARY_TOKEN", field: "boundaryToken", message: "motion-director 派工前必須先跑 boundary 並填入 boundary-token token" });
  }
  if (!VALID_MOODS.has(packet.mood)) {
    errors.push({ code: "MOTION_DIRECTOR_INVALID_MOOD", field: "mood", message: "mood 必須為 calm / festive / editorial / tool" });
  }

  const sections = Array.isArray(packet.sections) ? packet.sections : [];
  if (sections.length === 0 && packet.siteIntensity !== 0) {
    errors.push({ code: "MOTION_DIRECTOR_NO_SECTIONS", field: "sections", message: "sections 不可為空（除非明寫 siteIntensity: 0 與 reason）" });
  }

  const peaks = sections.filter((s) => Number(s.intensity) === 3);
  if (peaks.length > 1) {
    errors.push({ code: "MOTION_DIRECTOR_MULTI_PEAK", field: "sections", message: `整頁最多 1 個強度 3 峰值，目前有 ${peaks.length} 個` });
  }

  let totalEnterMs = 0;
  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    const intensity = Number(s.intensity);
    if (!Number.isInteger(intensity) || intensity < 0 || intensity > 3) {
      errors.push({ code: "MOTION_DIRECTOR_BAD_INTENSITY", field: `sections[${i}].intensity`, message: `段落 ${s.id || i} 強度必須為 0–3 整數` });
    }
    if (TOOL_ROLES.has(String(s.role || "").toLowerCase()) && intensity > 1) {
      errors.push({ code: "MOTION_DIRECTOR_TOOL_OVER_INTENSITY", field: `sections[${i}]`, message: `工具/後台段「${s.id}」強度不可大於 1（目前 ${intensity}）` });
    }
    if (s.destructive === true && s.celebratory === true) {
      errors.push({ code: "MOTION_DIRECTOR_DESTRUCTIVE_CELEBRATE", field: `sections[${i}]`, message: `破壞性操作「${s.id}」禁止慶祝動效` });
    }
    if (intensity > 0) {
      const expectedExec = ACTION_TO_EXECUTOR[s.firstAction];
      if (!expectedExec) {
        errors.push({ code: "MOTION_DIRECTOR_BAD_ACTION", field: `sections[${i}].firstAction`, message: `未知的第一動作「${s.firstAction}」` });
      } else if (s.executor !== expectedExec) {
        errors.push({
          code: "MOTION_DIRECTOR_WRONG_EXECUTOR",
          field: `sections[${i}].executor`,
          message: `第一動作「${s.firstAction}」必須派給 ${expectedExec}，而非 ${s.executor}`
        });
      }
      if (s.durationMs !== undefined) {
        const d = Number(s.durationMs);
        if (expectedExec === "interact" && (d < 140 || d > 240)) {
          errors.push({ code: "MOTION_DIRECTOR_UI_DURATION_OOB", field: `sections[${i}].durationMs`, message: `UI 互動段「${s.id}」時長須在 140–240ms（目前 ${d}ms）` });
        }
        if (expectedExec === "enter") {
          if (d < 400 || d > 800) {
            errors.push({ code: "MOTION_DIRECTOR_ENTER_DURATION_OOB", field: `sections[${i}].durationMs`, message: `敘事進場段「${s.id}」時長須在 400–800ms（目前 ${d}ms）` });
          }
          totalEnterMs = Math.max(totalEnterMs, (Number(s.delayMs) || 0) + d);
        }
      } else {
        warnings.push({ code: "MOTION_DIRECTOR_NO_DURATION", field: `sections[${i}]`, message: `段落「${s.id}」未填 durationMs（請確認公式推導值）` });
      }
    }
  }
  if (totalEnterMs > 2500) {
    errors.push({ code: "MOTION_DIRECTOR_ENTER_SEQ_TOO_LONG", field: "sections", message: `總進場序列 ${totalEnterMs}ms 超過 2500ms 上限` });
  }
}

const passed = errors.length === 0;
const report = {
  status: passed ? "PASS" : "BLOCKED",
  type: resolvedType,
  file: fileArg,
  errorCount: errors.length,
  warningCount: warnings.length,
  errors,
  warnings
};

if (jsonFlag) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(`[${report.status}] ${resolvedType} packet (${fileArg}) — ${errors.length} error(s), ${warnings.length} warning(s)`);
  for (const e of errors) console.log(`  - [${e.code}] ${e.field}: ${e.message}`);
  for (const w of warnings) console.log(`  ! [${w.code}] ${w.field}: ${w.message}`);
}

process.exit(passed ? 0 : 1);
