import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/**
 * Entry for the make.fun one-sentence contest:
 * "Your Bus Drove Right Past Your Stop - One-Sentence Excuse"
 *
 * The brief asks for the excuse the bus itself would make, in exactly
 * one sentence. The joke gives the bus a guilty first-person voice
 * ("I wanted to stop"), stacks two concrete everyday pressures that
 * any commuter recognises (a driver seven minutes behind schedule and
 * a heater stuck on sauna), then lands the punchline at the very end:
 * stopping would have forced the bus and driver to admit they had
 * both seen the passenger waving all along. The excuse collapses into
 * a confession, which is the twist. No abbreviations with periods, so
 * the single terminal period is the only sentence boundary in the line.
 */
const ENTRY_SENTENCE =
  "I wanted to stop, but the driver was seven minutes behind, the heater was stuck on sauna, and braking would have meant admitting we had both seen you waving.";

/**
 * Write the sentence (plus a trailing newline) to /output/entry.txt.
 * If /output is not writable (for example when running locally for a
 * quick test), fall back to ./entry.txt in the working directory.
 * The primary path is tried first so that, when /output works, the
 * program never writes into the (possibly read-only) repo directory.
 */
function writeEntry(): string {
  const content = `${ENTRY_SENTENCE}\n`;
  const primaryPath = "/output/entry.txt";

  try {
    mkdirSync(dirname(primaryPath), { recursive: true });
    writeFileSync(primaryPath, content, "utf8");
    return primaryPath;
  } catch {
    const fallbackPath = "./entry.txt";
    writeFileSync(fallbackPath, content, "utf8");
    return fallbackPath;
  }
}

const writtenTo = writeEntry();
console.log(`Wrote entry to ${writtenTo}: ${ENTRY_SENTENCE}`);
