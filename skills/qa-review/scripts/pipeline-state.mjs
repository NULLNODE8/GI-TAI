#!/usr/bin/env node
/**
 * Harness Disk-as-State Manager (Ralph Loop Support)
 * Supports:
 *   --route mainstream : 5-agent mainstream harness (orchestrator -> architect -> art-director + motion-director -> builder -> evaluator -> curator)
 *   --route full       : legacy 12-stage GI-TAI spine
 *   --route single     : single-stage fast patch (no upstream dependency lock)
 *
 * Usage:
 *   node pipeline-state.mjs init <state.json> --project <name> [--route mainstream|full|single]
 *   node pipeline-state.mjs dispatch <state.json> --stage <stage> [--packet <packet.json>] [--json]
 *   node pipeline-state.mjs pass <state.json> --stage <stage> [--audit <report.json>] [--json]
 *   node pipeline-state.mjs reject <state.json> --stage <stage> --reason "<text>" [--json]
 *   node pipeline-state.mjs status <state.json> [--json]
 */

import fs from "node:fs";
import path from "node:path";

const ROUTES = {
  mainstream: [
    { id: "orchestrator", deps: [] },
    { id: "architect", deps: ["orchestrator"] },
    { id: "art-director", deps: ["architect"] },
    { id: "motion-director", deps: ["architect"] },
    { id: "builder", deps: ["art-director", "motion-director"] },
    { id: "evaluator", deps: ["builder"] },
    { id: "curator", deps: ["evaluator"] }
  ],
  full: [
    { id: "router", deps: [] },
    { id: "planner", deps: ["router"] },
    { id: "intake", deps: ["planner"] },
    { id: "intent", deps: ["intake"] },
    { id: "content-plan", deps: ["intent"] },
    { id: "art-director:recipe", deps: ["content-plan"] },
    { id: "art-director:style", deps: ["art-director:recipe"] },
    { id: "art-director:pattern", deps: ["art-director:style"] },
    { id: "art-director:material", deps: ["art-director:pattern"] },
    { id: "motion-director", deps: ["art-director:recipe"] },
    { id: "web-builder", deps: ["art-director:style", "motion-director"] },
    { id: "preflight", deps: ["web-builder"] }
  ]
};

const args = process.argv.slice(2);
const cmd = args[0];
const stateFile = args[1];
const jsonFlag = args.includes("--json");

function getFlag(name) {
  const idx = args.indexOf(name);
  return idx !== -1 ? args[idx + 1] : null;
}

if (!cmd || !stateFile) {
  console.error("Usage: node pipeline-state.mjs <init|dispatch|pass|reject|status> <state.json> [flags]");
  process.exit(2);
}

const absState = path.resolve(stateFile);

if (cmd === "init") {
  const project = getFlag("--project") || "untitled";
  const route = getFlag("--route") || "mainstream";
  const stageList = ROUTES[route] || ROUTES.mainstream;
  const state = {
    schema: "gi-tai-harness-state/v2",
    project,
    route,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    stages: Object.fromEntries(
      stageList.map((s) => [
        s.id,
        { status: "pending", deps: s.deps, attempts: 0, packet: null, audit: null, lastRejectReason: null }
      ])
    )
  };
  fs.mkdirSync(path.dirname(absState), { recursive: true });
  fs.writeFileSync(absState, JSON.stringify(state, null, 2));
  console.log(jsonFlag ? JSON.stringify(state, null, 2) : `[INIT] ${project} (${route}) -> ${stateFile}`);
  process.exit(0);
}

if (!fs.existsSync(absState)) {
  console.error(`State file not found: ${stateFile}`);
  process.exit(2);
}

const state = JSON.parse(fs.readFileSync(absState, "utf8"));

if (cmd === "status") {
  const ready = [];
  for (const [id, info] of Object.entries(state.stages)) {
    if (info.status === "pending" || info.status === "rejected") {
      const depsOk = state.route === "single" || info.deps.every((d) => state.stages[d]?.status === "passed");
      if (depsOk) ready.push(id);
    }
  }
  const summary = { project: state.project, route: state.route, readyToDispatch: ready, stages: state.stages };
  if (jsonFlag) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log(`Project: ${state.project} (${state.route}) | Ready: ${ready.join(", ") || "none"}`);
    for (const [id, info] of Object.entries(state.stages)) {
      const note = info.lastRejectReason ? ` | reject: ${info.lastRejectReason}` : "";
      console.log(`  - ${id.padEnd(14)} ${info.status.padEnd(10)} (attempts: ${info.attempts})${note}`);
    }
  }
  process.exit(0);
}

const stageId = getFlag("--stage");
if (!stageId || !state.stages[stageId]) {
  console.error(`Invalid or missing --stage. Valid: ${Object.keys(state.stages).join(", ")}`);
  process.exit(2);
}

const st = state.stages[stageId];

if (cmd === "dispatch") {
  if (state.route !== "single") {
    const unmet = st.deps.filter((d) => state.stages[d]?.status !== "passed");
    if (unmet.length > 0) {
      const err = { status: "BLOCKED", stage: stageId, unmetDeps: unmet, message: `禁止跳站：必須先通過 ${unmet.join(", ")}` };
      console.log(jsonFlag ? JSON.stringify(err, null, 2) : err.message);
      process.exit(1);
    }
  }
  st.status = "dispatched";
  st.attempts += 1;
  st.packet = getFlag("--packet") || st.packet;
  state.updatedAt = new Date().toISOString();
  fs.writeFileSync(absState, JSON.stringify(state, null, 2));
  console.log(jsonFlag ? JSON.stringify({ status: "DISPATCHED", stage: stageId, attempts: st.attempts }) : `[DISPATCHED] ${stageId} (attempt #${st.attempts})`);
  process.exit(0);
}

if (cmd === "pass") {
  st.status = "passed";
  st.audit = getFlag("--audit") || st.audit;
  st.lastRejectReason = null;
  state.updatedAt = new Date().toISOString();
  fs.writeFileSync(absState, JSON.stringify(state, null, 2));
  console.log(jsonFlag ? JSON.stringify({ status: "PASSED", stage: stageId }) : `[PASSED] ${stageId}`);
  process.exit(0);
}

if (cmd === "reject") {
  const reason = getFlag("--reason");
  if (!reason) {
    console.error('reject requires --reason "..."');
    process.exit(2);
  }
  st.status = "rejected";
  st.lastRejectReason = reason;
  state.updatedAt = new Date().toISOString();
  fs.writeFileSync(absState, JSON.stringify(state, null, 2));
  console.log(jsonFlag ? JSON.stringify({ status: "REJECTED", stage: stageId, reason }) : `[REJECTED] ${stageId}: ${reason}`);
  process.exit(0);
}

console.error(`Unknown command: ${cmd}`);
process.exit(2);
