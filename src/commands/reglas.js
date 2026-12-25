const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("reglas").setDescription("Muestra las reglas de CapiSMP."),
  async execute(interaction, client, config) {
    const description = config.rules.map((rule, i) => `**${i + 1}.** ${rule}`).join("\n\n");
    const embed = new EmbedBuilder().setColor(config.embedColor).setTitle("Reglas de CapiSMP").setDescription(description);
    await interaction.reply({ embeds: [embed] });
  }
};
