const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("giveaway").setDescription("Inicia un sorteo.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addStringOption(o => o.setName("premio").setDescription("Premio").setRequired(true).setMaxLength(200))
    .addIntegerOption(o => o.setName("minutos").setDescription("Duración (1-10080)").setMinValue(1).setMaxValue(10080).setRequired(true)),
  async execute(interaction, client, config) {
    const prize = interaction.options.getString("premio", true);
    const minutes = interaction.options.getInteger("minutos", true);
    const endsAt = Date.now() + minutes * 60000;
    const embed = new EmbedBuilder().setColor(config.embedColor).setTitle("Sorteo CapiSMP")
      .setDescription(`**Premio:** ${prize}\n**Organiza:** ${interaction.user}\n**Termina:** <t:${Math.floor(endsAt / 1000)}:R>\n\nPulsa participar para entrar.`);
    const row = new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId("giveaway_join").setLabel("Participar").setStyle(ButtonStyle.Success));
    const message = await interaction.channel.send({ embeds: [embed], components: [row] });
    client.giveaways.set(message.id, { prize, channelId: message.channelId, entries: new Set(), endsAt });
    const timer = setTimeout(() => client.finishGiveaway(message.id), minutes * 60000);
    client.giveawayTimers.set(message.id, timer);
    await interaction.reply({ content: `Sorteo publicado. ID del mensaje: ${message.id}`, ephemeral: true });
  }
};
