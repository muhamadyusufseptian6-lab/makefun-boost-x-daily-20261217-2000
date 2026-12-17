// Boost-X 17 Dec entry program (Node 22, standard library only).
// The posts on X are the entry; this program only checks the address
// list in POSTS.json and copies it, byte for byte, to the output folder
// the grader mounts. Nothing else is written and nothing is fetched.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

function reject(reason: string): never {
  console.error(`POSTS.json rejected: ${reason}`);
  process.exit(1);
}

let rawBytes: Buffer;
try {
  rawBytes = readFileSync(join(sourceDir, "POSTS.json"));
} catch {
  reject(`no POSTS.json readable under ${sourceDir}`);
}

let document: unknown;
try {
  document = JSON.parse(rawBytes.toString("utf8"));
} catch {
  reject("file is not valid JSON");
}

if (typeof document !== "object" || document === null || !("posts" in document)) {
  reject("expected an object holding a posts list");
}

const entries = (document as { posts: unknown }).posts;
if (!Array.isArray(entries) || entries.length === 0 || entries.length > 4) {
  reject("posts must name between one and four addresses");
}

const addressShape =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[/?#].*)?$/;

const idsAlreadySeen = new Set<string>();
let account: string | undefined;

for (const entry of entries) {
  if (typeof entry !== "string") {
    reject("every address must be a string");
  }
  const parts = addressShape.exec(entry);
  if (parts === null) {
    reject(`not an X status address: ${entry}`);
  }
  const [, handle, statusId] = parts;
  if (idsAlreadySeen.has(statusId)) {
    reject(`status id listed twice: ${statusId}`);
  }
  idsAlreadySeen.add(statusId);
  const folded = handle.toLowerCase();
  if (account === undefined) {
    account = folded;
  } else if (folded !== account) {
    reject("all four posts must come from a single X account");
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), rawBytes);
console.log(`POSTS.json ok: ${entries.length} post(s) from @${account}`);
