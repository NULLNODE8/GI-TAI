#!/usr/bin/env node
/**
 * Harness Evaluator-Optimizer Bounded Loop Controller
 * Runs audit-html.mjs against an artifact, writes rework-ticket.json on failure,
 * updates harness-state.json, and escalates to human once maxRetries is reached.
 *
 * Exit codes:
 *   0 = PASS (mechanical gates cleared)
 *   1 = REWORK (rework-ticket.json generated; return to builder for targeted fix)
 *   2 = USAGE ERROR
 *   3 = ESCALATE_HUMAN (max retries exhausted; stop automatic loop)
 *
 * Usage:
 *   node run-eval-loop.mjs <out.html> --state <state.json> --ticket <rework-ticket.json> [--max-retries 3] [--json]
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const auditScript = path.join(__dirname, "audit-html.mjs");

const args = process.argv.slice(2);
const jsonFlag = args.includes("--json");
const htmlArg = args.find((a) => !a.startsWith("--"));

function getFlag(name, fallback = null) {
  const idx = args.indexOf(name);
  return idx !== -1 ? args[idx + 1] : fallback;
}

const statePath = getFlag("--state");
const ticketPath = getFlag("--ticket", "rework-ticket.json");
const maxRetries = Number(getFlag("--max-retries", "3"));

if (!htmlArg || !statePath) {
  console.error("Usage: node run-eval-loop.mjs <out.html> --state <state.json> [--ticket <rework-ticket.json>] [--max-retries 3] [--json]");
  process.exit(2);
}

const absState = path.resolve(statePath);
if (!fs.existsSync(absState)) {
  console.error(`State file not found: ${statePath}`);
  process.exit(2);
}

let auditOut = "";
let auditCode = 0;
try {
  auditOut = execFileSync("node", [auditScript, path.resolve(htmlArg), "--json"], { encoding: "utf8" });
} catch (err) {
  auditCode = err.status || 1;
  auditOut = err.stdout || "{}";
}

const audit = JSON.parse(auditOut);
const state = JSON.parse(fs.readFileSync(absState, "utf8"));
const evalStage = state.stages.evaluator || state.stages.preflight;
const builderStage = state.stages.builder || state.stages.web-builder;

if (auditCode === 0) {
  if (evalStage) {
    evalStage.status = "passed";
    evalStage.lastRejectReason = null;
  }
  state.updatedAt = new Date().toISOString();
  fs.writeFileSync(absState, JSON.stringify(state, null, 2));
  const res = { status: "PASS", html: htmlArg, metrics: audit.metrics };
  console.log(jsonFlag ? JSON.stringify(res, null, 2) : `[PASS] ${htmlArg} cleared all mechanical gates.`);
  process.exit(0);
}

const currentRound = (evalStage ? evalStage.attempts : 0) + 1;
if (evalStage) {
  evalStage.attempts = currentRound;
  evalStage.status = "rejected";
  evalStage.lastRejectReason = `${audit.metrics.violationCount} violation(s): ${audit.violations.map((v) => v.code).join(", ")}`;
}
if (builderStage) {
  builderStage.status = "rejected";
  builderStage.lastRejectReason = "See rework-ticket.json (fix failed items only)";
}
state.updatedAt = new Date().toISOString();
fs.writeFileSync(absState, JSON.stringify(state, null, 2));

const escalated = currentRound >= maxRetries;
const ticket = {
  schema: "gi-tai-rework-ticket/v1",
  round: currentRound,
  maxRetries,
  action: escalated ? "ESCALATE_HUMAN" : "REWORK_BUILDER_ONLY",
  targetHtml: htmlArg,
  reworkOwners: audit.reworkOwners,
  instruction: escalated
    ? "已達自動重試上限，停止自動迴圈，將本退件單交由使用者裁決。"
    : "僅修復下方 violations 所列項目與行號，其餘未報錯區塊不得改動。",
  violations: audit.violations
};

const absTicket = path.resolve(ticketPath);
fs.mkdirSync(path.dirname(absTicket), { recursive: true });
fs.writeFileSync(absTicket, JSON.stringify(ticket, null, 2));

if (jsonFlag) {
  console.log(JSON.stringify(ticket, null, 2));
} else {
  console.log(`[${ticket.action}] Round ${currentRound}/${maxRetries} — ${audit.violations.length} violation(s) written to ${ticketPath}`);
}

process.exit(escalated ? 3 : 1);
