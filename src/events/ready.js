const { Events } = require("discord.js");
const { registerCommands } = require("../handlers/registerCommands");

module.exports = {
  name: Events.ClientReady,
  once: true,
  async execute(client) {
    console.log(`CapiSMP conectado como ${client.user.tag}`);
    console.log(`Comandos cargados localmente: ${client.commands.size}`);

    // Wispbyte puede inyectar variables desde Startup en lugar de usar un .env.
    // CLIENT_ID se puede obtener de la aplicación una vez conectado el bot.
    try {
      await registerCommands({
        ...client.config,
        clientId: client.config.clientId || client.application.id
      });
    } catch (error) {
      console.error("El bot quedó conectado, pero no se pudieron registrar los comandos:", error.message);
      console.error("Revisa DISCORD_TOKEN y, si quieres comandos instantáneos en un solo servidor, CLIENT_ID y GUILD_ID.");
    }
  }
};
