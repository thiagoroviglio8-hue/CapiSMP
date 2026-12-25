const fs = require("node:fs");
const path = require("node:path");
const { REST, Routes } = require("discord.js");

function loadCommandData() {
  const commandDir = path.join(__dirname, "..", "commands");
  const commands = [];
  for (const file of fs.readdirSync(commandDir).filter(file => file.endsWith(".js"))) {
    const command = require(path.join(commandDir, file));
    if (!command.data?.toJSON || typeof command.execute !== "function") {
      throw new Error(`Comando inválido en ${file}: debe exportar data y execute.`);
    }
    commands.push(command.data.toJSON());
  }
  return commands;
}

async function registerCommands(config) {
  if (!config.token || !config.clientId || !config.guildId) {
    throw new Error("Faltan DISCORD_TOKEN, CLIENT_ID o GUILD_ID en .env; no se pueden registrar los comandos.");
  }
  const commands = loadCommandData();
  const rest = new REST({ version: "10" }).setToken(config.token);
  await rest.put(Routes.applicationGuildCommands(config.clientId, config.guildId), { body: commands });
  console.log(`Comandos registrados automáticamente: ${commands.length} en el servidor ${config.guildId}.`);
  return commands.length;
}

module.exports = { loadCommandData, registerCommands };
