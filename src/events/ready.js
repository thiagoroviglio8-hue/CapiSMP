const { Events } = require("discord.js");
module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    console.log(`CapiSMP conectado como ${client.user.tag}`);
    console.log(`Comandos cargados: ${client.commands.size}`);
  }
};
