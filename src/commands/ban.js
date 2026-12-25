const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("ban").setDescription("Banea a un miembro.")
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .addUserOption(o => o.setName("usuario").setDescription("Miembro").setRequired(true))
    .addStringOption(o => o.setName("motivo").setDescription("Motivo").setMaxLength(400).setRequired(false)),
  async execute(interaction, client) {
    const user = interaction.options.getUser("usuario", true);
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);
    if (!member) return interaction.reply({ content: "No encontré a ese miembro.", ephemeral: true });
    if (user.id === interaction.user.id || user.id === client.user.id || !member.bannable) return interaction.reply({ content: "No puedo banear a ese usuario. Revisa la jerarquía y permisos.", ephemeral: true });
    const reason = interaction.options.getString("motivo") || "Sin motivo especificado";
    await member.ban({ reason: `${reason} | Por: ${interaction.user.tag}` });
    await interaction.reply({ content: `Se baneó a **${user.tag}**. Motivo: ${reason}`, ephemeral: true });
    await client.logAction(interaction.guild, `BAN • ${user.tag} • ${reason} • Moderador: ${interaction.user.tag}`);
  }
};
