// main.ts — Node 22, standard library only, no network needed.
// Program sederhana: baca POSTS.json, tampilkan ringkasan entry.
import { readFileSync } from "node:fs";

interface Post {
  address: string; // URL post di X
  quoting: string; // URL post make.fun yang di-quote/reply
}

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const posts: Post[] = JSON.parse(raw).posts ?? JSON.parse(raw);

if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  console.error("POSTS.json harus berisi 1-4 post.");
  process.exit(1);
}

console.log(`Boost entry: ${posts.length} post (maks 4)`);
for (const [i, p] of posts.entries()) {
  console.log(`  ${i + 1}. ${p.address}`);
  console.log(`     → ${p.quoting}`);
}
