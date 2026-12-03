import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "The world ends February 29, 2028 \u2014 the calendar finally repossesses every leap day we've borrowed since Caesar, with interest.";

function isDirArg(value: string): boolean {
  if (value.endsWith(path.sep)) return true;
  try {
    return fs.statSync(value).isDirectory();
  } catch {
    return false;
  }
}

function resolveTarget(): string {
  const fromMakefun = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromMakefun !== undefined && fromMakefun !== "") {
    return path.join(path.resolve(fromMakefun), "entry.txt");
  }
  const fromOutput = process.env.OUTPUT_PATH;
  if (fromOutput !== undefined && fromOutput !== "") {
    return path.resolve(fromOutput);
  }
  const arg = process.argv[2];
  if (arg !== undefined && arg !== "") {
    const absolute = path.resolve(arg);
    return isDirArg(arg) ? path.join(absolute, "entry.txt") : absolute;
  }
  return "/output/entry.txt";
}

const target = resolveTarget();
const directory = path.dirname(target);
if (!fs.existsSync(directory)) {
  fs.mkdirSync(directory, { recursive: true });
}
const handle = fs.openSync(target, "w");
try {
  fs.writeSync(handle, ENTRY, null, "utf8");
} finally {
  fs.closeSync(handle);
}
