const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("suggest").setDescription("Envía una sugerencia para CapiSMP.")
    .addStringOption(o => o.setName("idea").setDescription("Tu sugerencia").setRequired(true).setMaxLength(1000)),
  async execute(interaction, client, config) {
    const channel = config.suggestionsChannelId ? await interaction.guild.channels.fetch(config.suggestionsChannelId).catch(() => null) : null;
    if (!channel?.isTextBased()) return interaction.reply({ content: "No encuentro el canal de sugerencias. Configura SUGGESTIONS_CHANNEL_ID.", ephemeral: true });
    const embed = new EmbedBuilder().setColor(config.embedColor).setTitle("Nueva sugerencia")
      .setDescription(interaction.options.getString("idea", true)).addFields({ name: "Autor", value: `${interaction.user.tag} (${interaction.user.id})` });
    const message = await channel.send({ embeds: [embed], allowedMentions: { parse: [] } });
    await message.react("👍");
    await message.react("👎");
    await interaction.reply({ content: "Tu sugerencia fue enviada. ¡Gracias!", ephemeral: true });
  }
};
