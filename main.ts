// Last Words at One Percent — the battery gets one line, so it spends it well.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EMBEDDED_FAREWELL =
  "I die as I lived: ignored at 20%, blamed at 1%, with the charger in your bag the whole time.";

const here = dirname(fileURLToPath(import.meta.url));

function farewellFromDisk(): string {
  try {
    const raw = readFileSync(join(here, "entry.txt"), "utf8").trim();
    return raw.length > 0 ? raw : EMBEDDED_FAREWELL;
  } catch {
    return EMBEDDED_FAREWELL;
  }
}

function assertGate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`gate: line must be 1-200 chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("gate: exactly one line");
  }
  // The joke needs all three beats: the warning ignored, the blame at 1%,
  // and the charger that was in the bag all along.
  for (const beat of ["ignored at 20%", "blamed at 1%", "charger in your bag"]) {
    if (!line.includes(beat)) {
      throw new Error(`gate: missing beat "${beat}"`);
    }
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
}

const line = farewellFromDisk();
assertGate(line);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, line, "utf8");

// Read it back before the screen goes black: what landed must match exactly.
const landed = readFileSync(target, "utf8");
if (landed !== line) {
  throw new Error("verify: output does not match the farewell line");
}
