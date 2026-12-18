// JSON Cleanup Sprint: the entry text is the program itself.
// The judge reads the code in /output/entry.txt (gate: 1 to 1000 chars)
// and weighs correctness first, then efficiency, then clarity.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The program: read a JSON array from stdin, keep the first record per
// id, sort by ascending numeric id (negatives sort numerically, empty
// array stays empty), and write the array to stdout with every field
// preserved. A Set tracks seen ids, so dedupe is one linear pass; the
// sort is the only superlinear step and it runs on the survivors only.
const program = [
  "// JSON cleanup: dedupe by id (first record wins), sort by numeric id.",
  "let input = '';",
  "process.stdin.setEncoding('utf8');",
  "process.stdin.on('data', (chunk) => { input += chunk; });",
  "process.stdin.on('end', () => {",
  "  const seen = new Set();",
  "  const kept = [];",
  "  for (const record of JSON.parse(input)) {",
  "    if (!seen.has(record.id)) {",
  "      seen.add(record.id);",
  "      kept.push(record);",
  "    }",
  "  }",
  "  kept.sort((a, b) => a.id - b.id);",
  "  process.stdout.write(JSON.stringify(kept));",
  "});",
].join("\n");

const limit = 1000;
if (program.length < 1 || program.length > limit) {
  throw new Error(`program is ${program.length} chars, gate allows 1-${limit}`);
}
if (!program.includes("seen.has(record.id)")) {
  throw new Error("the dedupe check went missing from the program");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== program) {
  throw new Error("read-back mismatch: entry.txt is not the program we sent");
}
console.log(`json cleanup program verified: ${program.length}/${limit} chars`);
