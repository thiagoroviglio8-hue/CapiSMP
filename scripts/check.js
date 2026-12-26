const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

let checked = 0;

function checkJavaScript(file) {
  const result = spawnSync(process.execPath, ["--check", file], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status || 1);
  checked += 1;
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && full.endsWith(".js")) checkJavaScript(full);
  }
}

const root = path.join(__dirname, "..");
checkJavaScript(path.join(root, "index.js"));
walk(path.join(root, "src"));

const { loadCommandData } = require(path.join(root, "src", "handlers", "registerCommands"));
const commands = loadCommandData();
const names = commands.map(command => command.name);
if (new Set(names).size !== names.length) {
  throw new Error("Hay nombres de comandos slash duplicados.");
}

console.log(`OK: ${checked} archivos JavaScript revisados y ${commands.length} comandos válidos.`);
