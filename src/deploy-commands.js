const { REST, Routes } = require("discord.js");
const config = require("./config");
const commands = require("./commands");

if (!config.token || !config.clientId || !config.guildId) {
  console.error("Faltan DISCORD_TOKEN, CLIENT_ID o GUILD_ID en .env");
  process.exit(1);
}

const rest = new REST({ version: "10" }).setToken(config.token);

(async () => {
  try {
    await rest.put(
      Routes.applicationGuildCommands(config.clientId, config.guildId),
      { body: commands.map(command => command.toJSON()) }
    );
    console.log(`Registrados ${commands.length} comandos para CapiSMP.`);
  } catch (error) {
    console.error("No se pudieron registrar los comandos:", error);
    process.exitCode = 1;
  }
})();