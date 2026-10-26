/** Firestore rejects `undefined`. This strips it before any write. */
export function clean<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

export const now = () => Date.now();

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}