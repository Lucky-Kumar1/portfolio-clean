/** "Ada Lovelace" -> ["ADA", "LOVELACE"] for the nav brand mark. */
export function brandParts(name: string): [string, string] {
  const parts = name.trim().toUpperCase().split(/\s+/);
  if (parts.length === 1) return [parts[0] ?? "", ""];
  return [parts[0] ?? "", parts.slice(1).join("")];
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** "https://github.com/octocat" -> "@octocat" */
export function handleFromUrl(url: string): string {
  try {
    const last = new URL(url).pathname.split("/").filter(Boolean).pop();
    return last ? `@${last}` : url;
  } catch {
    return url;
  }
}
