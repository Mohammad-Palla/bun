// Trivial helper used only by the indexing smoke-test PR.
// Not wired into the build; safe to delete.

export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function truncate(input: string, max: number): string {
  if (max <= 0) return "";
  return input.length <= max ? input : input.slice(0, max - 1) + "…";
}