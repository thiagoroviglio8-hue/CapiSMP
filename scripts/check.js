const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && full.endsWith(".js")) {
      const result = spawnSync(process.execPath, ["--check", full], { stdio: "inherit" });
      if (result.status !== 0) process.exit(result.status || 1);
    }
  }
}
walk(path.join(__dirname, "..", "src"));
console.log("OK: sintaxis JavaScript válida en todos los archivos de src/.");
