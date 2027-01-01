import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
type PostEntry = { postId: string; quotedPostId: string; text: string };
const posts: PostEntry[] = JSON.parse(readFileSync("POSTS.json", "utf8"));
mkdirSync("/output", { recursive: true });
writeFileSync("/output/posts.txt", posts.map((p) => p.text).join("\n") + "\n");
console.log(`entry posts: ${posts.length}`);
