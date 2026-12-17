// Boost X 1216 entry: validates POSTS.json lists 1-4 X post URLs.
import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const posts = data.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must list between 1 and 4 post URLs");
  process.exit(1);
}
for (const p of posts) {
  if (typeof p !== "string" || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(p)) {
    console.error(`invalid post URL: ${String(p)}`);
    process.exit(1);
  }
}
console.log(`ok: ${posts.length} post(s)`);
for (const p of posts) console.log(p);

// Revision 2: reject duplicate post URLs (one post per pool post).
const seen = new Set<string>();
for (const p of posts as string[]) {
  if (seen.has(p)) {
    console.error(`duplicate post URL: ${p}`);
    process.exit(1);
  }
  seen.add(p);
}
