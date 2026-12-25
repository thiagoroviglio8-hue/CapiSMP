const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("ticket-panel").setDescription("Publica el panel para abrir tickets.").setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  async execute(interaction, client, config) {
    const embed = new EmbedBuilder().setColor(config.embedColor).setTitle("Soporte CapiSMP").setDescription("Pulsa el botón para abrir un canal privado y contactar con el equipo.");
    const row = new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId("ticket_open").setLabel("Abrir ticket").setStyle(ButtonStyle.Primary).setEmoji("🎫"));
    await interaction.reply({ embeds: [embed], components: [row] });
  }
};
