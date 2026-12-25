const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("warn").setDescription("Registra una advertencia.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName("usuario").setDescription("Miembro").setRequired(true))
    .addStringOption(o => o.setName("motivo").setDescription("Motivo").setMaxLength(400).setRequired(true)),
  async execute(interaction, client) {
    const user = interaction.options.getUser("usuario", true);
    if (user.id === interaction.user.id || user.bot) return interaction.reply({ content: "No puedes advertir a ese usuario.", ephemeral: true });
    const reason = interaction.options.getString("motivo", true);
    await interaction.reply({ content: `Advertencia registrada para **${user.tag}**. Motivo: ${reason}`, ephemeral: true });
    await client.logAction(interaction.guild, `WARN • ${user.tag} • ${reason} • Moderador: ${interaction.user.tag}`);
  }
};
