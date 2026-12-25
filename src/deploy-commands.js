require("dotenv").config();
const fs = require("node:fs");
const path = require("node:path");
const { REST, Routes } = require("discord.js");
const config = require("./config");
if (!config.token || !config.clientId || !config.guildId) {
  console.error("Faltan DISCORD_TOKEN, CLIENT_ID o GUILD_ID en .env.");
  process.exit(1);
}
const commandDir = path.join(__dirname, "commands");
const commands = fs.readdirSync(commandDir).filter(file => file.endsWith(".js")).map(file => {
  const command = require(path.join(commandDir, file));
  if (!command.data?.toJSON) throw new Error(`El comando ${file} no exporta data válida.`);
  return command.data.toJSON();
});
const rest = new REST({ version: "10" }).setToken(config.token);
(async () => {
  try {
    await rest.put(Routes.applicationGuildCommands(config.clientId, config.guildId), { body: commands });
    console.log(`OK: ${commands.length} comandos registrados en ${config.guildId}.`);
  } catch (error) {
    console.error("Error registrando comandos:", error);
    process.exitCode = 1;
  }
})();
