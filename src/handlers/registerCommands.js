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
  if (!config.token) {
    throw new Error("Falta DISCORD_TOKEN. Añade el token en Startup/Variables de Wispbyte.");
  }
  if (!config.clientId) {
    throw new Error("No se pudo obtener CLIENT_ID de la aplicación de Discord.");
  }

  const commands = loadCommandData();
  const rest = new REST({ version: "10" }).setToken(config.token);
  const route = config.guildId
    ? Routes.applicationGuildCommands(config.clientId, config.guildId)
    : Routes.applicationCommands(config.clientId);

  await rest.put(route, { body: commands });

  const scope = config.guildId ? `servidor ${config.guildId}` : "todos los servidores (registro global)";
  console.log(`Comandos registrados: ${commands.length} en ${scope}.`);
  return commands.length;
}

module.exports = { loadCommandData, registerCommands };
