import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const distDir = resolve(root, "dist");
const sourceStyles = resolve(root, "src", "styles", "globals.css");
const outputStyles = resolve(distDir, "styles", "globals.css");

function run(command, args) {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(command, args, {
      cwd: root,
      stdio: "inherit",
      shell: process.platform === "win32",
    });

    child.on("exit", (code) => {
      if (code === 0) {
        resolvePromise();
        return;
      }
      rejectPromise(new Error(`${command} ${args.join(" ")} failed with exit code ${code}`));
    });
  });
}

await rm(distDir, { force: true, recursive: true });
await run("tsc", ["-p", "tsconfig.json"]);
await mkdir(dirname(outputStyles), { recursive: true });
await cp(sourceStyles, outputStyles);
