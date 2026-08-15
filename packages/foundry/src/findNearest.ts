import * as path from "path";
import * as fs from "fs";

export function findNearest(
  filename: string,
  start: string | undefined
): string {
  let dir: string;
  const mainPath = require.main?.path;
  if (typeof start === "string") {
    dir = path.normalize(start);
  } else if (mainPath) {
    dir = path.normalize(mainPath);
  } else {
    dir = process.cwd();
  }
  let fullPath = path.join(dir, filename);
  while (true) {
    if (fs.existsSync(fullPath)) {
      return path.normalize(fullPath);
    }
    const parent = path.dirname(dir);
    if (parent === dir) {
      break;
    }
    dir = parent;
    fullPath = path.join(dir, filename);
  }
  throw new Error(filename + " not found in path");
}
