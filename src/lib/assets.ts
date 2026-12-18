import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";

/** True when a file inside /public exists (checked on the server at render/build time). */
export function publicFileExists(publicPath?: string): boolean {
  if (!publicPath) return false;
  return existsSync(join(process.cwd(), "public", publicPath.replace(/^\/+/, "")));
}
