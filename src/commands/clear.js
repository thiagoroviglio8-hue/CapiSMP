const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("clear").setDescription("Borra mensajes recientes.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addIntegerOption(o => o.setName("cantidad").setDescription("Cantidad (1-100)").setMinValue(1).setMaxValue(100).setRequired(true)),
  async execute(interaction) {
    const amount = interaction.options.getInteger("cantidad", true);
    const deleted = await interaction.channel.bulkDelete(amount, true);
    await interaction.reply({ content: `Se eliminaron ${deleted.size} mensajes recientes.`, ephemeral: true });
  }
};
