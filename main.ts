// JSONL object filter entry for make.fun.
//
// Reads the single /input/<id>.in file (MAKEFUN_INPUT_DIR /
// MAKEFUN_OUTPUT_DIR override the directories) and writes to
// /output/<id>.out every line that is exactly one JSON object
// (RFC 8259), byte-for-byte as read, each followed by LF, in input
// order. Lines end only at LF; CR is part of the line; a final line
// without LF still counts; an empty input yields an empty output.

import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const decoder = new TextDecoder("utf-8", { fatal: true });

function isJsonObjectLine(line: Buffer): boolean {
  // Fast reject: ignoring JSON whitespace (space, tab, CR; LF cannot
  // appear inside a line), an object line must start with "{" and end
  // with "}". Anything else cannot parse as exactly one JSON object.
  let lo = 0;
  let hi = line.length - 1;
  while (lo <= hi && (line[lo] === 0x20 || line[lo] === 0x09 || line[lo] === 0x0d)) lo++;
  while (hi >= lo && (line[hi] === 0x20 || line[hi] === 0x09 || line[hi] === 0x0d)) hi--;
  if (lo > hi || line[lo] !== 0x7b || line[hi] !== 0x7d) return false;

  let text: string;
  try {
    text = decoder.decode(line);
  } catch {
    return false; // invalid UTF-8 is not valid JSON text
  }
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    return false;
  }
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function main(): void {
  let names: string[] = [];
  try {
    names = fs.readdirSync(inputDir).filter((n) => n.endsWith(".in")).sort();
  } catch {
    names = [];
  }
  if (names.length === 0) return;

  const name = names[0];
  const id = name.slice(0, -".in".length);
  const data = fs.readFileSync(path.join(inputDir, name));

  const kept: Buffer[] = [];
  const LF = 0x0a;
  const LF_BUF = Buffer.from("\n");
  let start = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === LF) {
      const line = data.subarray(start, i);
      if (isJsonObjectLine(line)) {
        kept.push(line, LF_BUF);
      }
      start = i + 1;
    }
  }
  if (start < data.length) {
    const line = data.subarray(start);
    if (isJsonObjectLine(line)) {
      kept.push(line, LF_BUF);
    }
  }

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, id + ".out"), Buffer.concat(kept));
}

main();
