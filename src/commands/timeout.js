const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("timeout").setDescription("Aplica timeout a un miembro.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName("usuario").setDescription("Miembro").setRequired(true))
    .addIntegerOption(o => o.setName("minutos").setDescription("Duración (1-40320)").setMinValue(1).setMaxValue(40320).setRequired(true))
    .addStringOption(o => o.setName("motivo").setDescription("Motivo").setMaxLength(400)),
  async execute(interaction, client) {
    const user = interaction.options.getUser("usuario", true);
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);
    if (!member || !member.moderatable || user.id === interaction.user.id) return interaction.reply({ content: "No puedo aplicar timeout a ese usuario.", ephemeral: true });
    const minutes = interaction.options.getInteger("minutos", true);
    const reason = interaction.options.getString("motivo") || "Sin motivo especificado";
    await member.timeout(minutes * 60000, reason);
    await interaction.reply({ content: `Timeout aplicado a **${user.tag}** por ${minutes} minutos.`, ephemeral: true });
    await client.logAction(interaction.guild, `TIMEOUT • ${user.tag} • ${minutes} min • ${reason} • Moderador: ${interaction.user.tag}`);
  }
};
