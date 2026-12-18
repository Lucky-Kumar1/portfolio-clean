// Runs before `npm run build`. Warns (never fails) when personal assets are missing.
import { existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const checks = [
  ["public/resume.pdf", "Resume download buttons will return 404 until you add your PDF."],
  ["public/images/profile.jpg", "About section will show a neutral placeholder instead of your portrait."],
];
for (const [file, note] of checks) {
  if (!existsSync(join(root, file))) console.warn(`\n⚠  Missing ${file}\n   ${note}`);
}
console.log("");
