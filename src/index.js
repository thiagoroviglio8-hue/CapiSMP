require("dotenv").config();
const fs = require("node:fs");
const path = require("node:path");
const { Client, Collection, GatewayIntentBits, EmbedBuilder } = require("discord.js");
const config = require("./config");
const { registerCommands } = require("./handlers/registerCommands");

if (!config.token) {
  console.error("ERROR: falta DISCORD_TOKEN en .env.");
  process.exit(1);
}

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildMessages] });
client.config = config;
client.commands = new Collection();
client.giveaways = new Map();
client.giveawayTimers = new Map();

client.logAction = async (guild, description) => {
  if (!config.logChannelId) return;
  const channel = await guild.channels.fetch(config.logChannelId).catch(() => null);
  if (!channel?.isTextBased()) return;
  const logEmbed = new EmbedBuilder().setColor(config.embedColor).setTitle("Registro").setDescription(description).setTimestamp();
  await channel.send({ embeds: [logEmbed] }).catch(console.error);
};

client.finishGiveaway = async messageId => {
  const giveaway = client.giveaways.get(messageId);
  if (!giveaway) return;
  clearTimeout(client.giveawayTimers.get(messageId));
  client.giveawayTimers.delete(messageId);
  client.giveaways.delete(messageId);
  const winnerId = [...giveaway.entries][Math.floor(Math.random() * giveaway.entries.size)];
  const channel = await client.channels.fetch(giveaway.channelId).catch(() => null);
  if (!channel?.isTextBased()) return;
  const resultEmbed = new EmbedBuilder().setColor(config.embedColor).setTitle("Sorteo finalizado")
    .setDescription(winnerId ? `Ganador/a: <@${winnerId}>\nPremio: **${giveaway.prize}**` : `No hubo participantes. Premio: **${giveaway.prize}**`).setTimestamp();
  await channel.send({ embeds: [resultEmbed], allowedMentions: { users: winnerId ? [winnerId] : [] } }).catch(console.error);
  const message = await channel.messages.fetch(messageId).catch(() => null);
  if (message) await message.edit({ components: [] }).catch(() => {});
};

const commandDir = path.join(__dirname, "commands");
for (const file of fs.readdirSync(commandDir).filter(file => file.endsWith(".js"))) {
  const command = require(path.join(commandDir, file));
  if (!command.data?.name || typeof command.execute !== "function") throw new Error(`Comando inválido: ${file}`);
  client.commands.set(command.data.name, command);
}
const eventDir = path.join(__dirname, "events");
for (const file of fs.readdirSync(eventDir).filter(file => file.endsWith(".js"))) {
  const event = require(path.join(eventDir, file));
  const handler = (...args) => event.execute(...args, client);
  if (event.once) client.once(event.name, handler);
  else client.on(event.name, handler);
}

process.on("unhandledRejection", error => console.error("Promesa rechazada:", error));
process.on("uncaughtException", error => console.error("Excepción no controlada:", error));

async function startBot() {
  try {
    // Registra/actualiza comandos en Discord en cada arranque, antes de iniciar sesión.
    await registerCommands(config);
    await client.login(config.token);
  } catch (error) {
    console.error("No se pudo iniciar el bot o registrar los comandos:", error);
    process.exit(1);
  }
}

startBot();
