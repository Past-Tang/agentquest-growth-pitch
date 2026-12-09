import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Show a streak countdown on AgentQuest's check-in button that unlocks a new milestone badge to mint on your profile at 3, 7, and 30 days, giving users a clear daily goal and turning steady check-ins directly into more badge mints.";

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
