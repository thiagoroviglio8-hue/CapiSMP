const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("giveaway-end").setDescription("Finaliza un sorteo por ID de mensaje.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addStringOption(o => o.setName("mensaje_id").setDescription("ID del mensaje").setRequired(true)),
  async execute(interaction, client) {
    const id = interaction.options.getString("mensaje_id", true);
    if (!client.giveaways.has(id)) return interaction.reply({ content: "No encuentro ese sorteo activo. Los sorteos actuales se guardan en memoria y se pierden si el bot se reinicia.", ephemeral: true });
    await client.finishGiveaway(id);
    await interaction.reply({ content: "Sorteo finalizado.", ephemeral: true });
  }
};
