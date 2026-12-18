/**
 * GitHub Pages serves a project site from /<repo-name>/, so every file in /public
 * must be prefixed with that base path. Locally and in Docker the base path is empty.
 * Set at build time with NEXT_PUBLIC_BASE_PATH (e.g. "/portfolio").
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** asset("/resume.pdf") -> "/portfolio/resume.pdf" on GitHub Pages, "/resume.pdf" elsewhere. */
export const asset = (path: string): string => `${basePath}${path}`;
