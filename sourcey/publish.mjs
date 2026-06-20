import { cp, readdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname);
const outputDir = resolve(root, "dist");
const publishDir = resolve(root, "..");

for (const entry of await readdir(outputDir, { withFileTypes: true })) {
  await cp(resolve(outputDir, entry.name), resolve(publishDir, entry.name), {
    recursive: true,
    force: true,
  });
}

console.log("Published generated Sourcey files to the repository root.");
