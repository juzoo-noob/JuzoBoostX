import { readFileSync } from "node:fs";

type PostsFile = { posts: string[] };

function main(): void {
  const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
  const data = JSON.parse(raw) as PostsFile;
  const posts = data.posts;

  if (posts.length > 4) {
    console.error(`rejected: ${posts.length} posts submitted, maximum is 4`);
    process.exit(1);
  }

  const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
  let validated = 0;

  for (const url of posts) {
    if (!POST_URL.test(url)) {
      console.error(`rejected: malformed post URL ${url}`);
      process.exit(1);
    }
    console.log(url);
    validated++;
  }

  console.log(`${validated} posts validated`);
}

main();
