// All experiment data goes to tmp/ (ignored by git).
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const TMP_DIR = join(dirname(fileURLToPath(import.meta.url)), "tmp");
mkdirSync(TMP_DIR, { recursive: true });
