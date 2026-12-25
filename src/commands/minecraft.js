const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { status } = require("minecraft-server-util");
module.exports = {
  data: new SlashCommandBuilder().setName("minecraft").setDescription("Consulta el estado del servidor Minecraft."),
  async execute(interaction, client, config) {
    if (!config.minecraftIp) return interaction.reply({ content: "Falta configurar MINECRAFT_IP en el archivo .env.", ephemeral: true });
    await interaction.deferReply();
    try {
      const result = await status(config.minecraftIp, config.minecraftPort, { timeout: 7000 });
      const embed = new EmbedBuilder().setColor(config.embedColor).setTitle("Estado de CapiSMP")
        .setDescription(`🟢 **En línea**\n**Jugadores:** ${result.players.online}/${result.players.max}\n**Versión configurada:** ${config.minecraftVersion}`);
      await interaction.editReply({ embeds: [embed] });
    } catch {
      await interaction.editReply({ content: "🔴 No se pudo consultar el servidor. Revisa IP, puerto y que el servidor Java esté encendido." });
    }
  }
};
