import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Add a pair-up invite button to every AgentQuest profile that takes a friend straight into minting a badge to start a shared streak that only grows when both check in, so holders recruit new minters and pull each other back daily.";

function validatePitch(text: string): string {
  const trimmed = text.trim();
  const len = [...trimmed].length;
  if (len < 1 || len > 240) {
    throw new Error(`Pitch length ${len} outside allowed 1..240 character range`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Pitch must be a single line");
  }
  return trimmed;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const output = validatePitch(PITCH);
  process.umask?.(0o022);
  mkdirSync(outDir, { recursive: true, mode: 0o755 });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, output, { encoding: "utf8", mode: 0o644 });
  try {
    chmodSync(outDir, 0o755);
    chmodSync(outPath, 0o644);
  } catch {
    // Windows chmod is a no-op for POSIX bits
  }
}

main();
