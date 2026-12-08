// One Bold Line: Crypto and AI Predictions for 2027
//
// This program assembles a single bold, falsifiable prediction about
// crypto and AI in 2027 and writes it to /output/entry.txt.
// It is fully deterministic: no network, no clock reads, no randomness.

import * as nodeFs from "node:fs";
import * as nodePath from "node:path";

// Every tunable piece of the entry lives in this one config object.
const predictionConfig = {
  horizon: "By December 2027",
  agentMilestone: "the first AI agent will run a crypto fund end-to-end",
  agentMechanism: "raising, trading and reporting on-chain with zero human signers",
  marketCall: "Bitcoin closes the year above $200,000",
  joiner: " — ",
  closer: ".",
  limits: { minChars: 1, maxChars: 200 },
  outputFileName: "entry.txt",
};

// Join the config's fragments into the single prediction line.
function assemblePrediction(cfg: typeof predictionConfig): string {
  const agentHalf = `${cfg.agentMilestone}${cfg.joiner}${cfg.agentMechanism}`;
  const marketHalf = `while ${cfg.marketCall}`;
  return `${cfg.horizon}, ${agentHalf}${cfg.joiner}${marketHalf}${cfg.closer}`;
}

// Validate the assembled line against the competition gate.
function validate(line: string, cfg: typeof predictionConfig): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.length < cfg.limits.minChars || line.length > cfg.limits.maxChars) {
    throw new Error(
      `entry must be ${cfg.limits.minChars}-${cfg.limits.maxChars} characters, got ${line.length}`,
    );
  }
  // A forecast without a number is a horoscope, not a prediction.
  if (/\s{2,}/.test(line)) {
    throw new Error("entry must not contain consecutive spaces");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const lowered = line.toLowerCase();
  if (!lowered.includes("ai agent") || !lowered.includes("bitcoin")) {
    throw new Error("entry must name both an AI agent and a crypto asset");
  }
}

// Resolve where the entry file goes; the grader mounts /output.
function resolveOutputDir(): string {
  const override = process.env.ENTRY_OUTPUT_DIR;
  return override !== undefined && override !== "" ? override : "/output";
}

function main(): void {
  const entry = assemblePrediction(predictionConfig);
  validate(entry, predictionConfig);
  const dir = resolveOutputDir();
  nodeFs.mkdirSync(dir, { recursive: true });
  nodeFs.writeFileSync(nodePath.join(dir, predictionConfig.outputFileName), entry, "utf8");
}

main();
