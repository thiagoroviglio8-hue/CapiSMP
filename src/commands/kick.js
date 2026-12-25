const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("kick").setDescription("Expulsa a un miembro.")
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
    .addUserOption(o => o.setName("usuario").setDescription("Miembro").setRequired(true))
    .addStringOption(o => o.setName("motivo").setDescription("Motivo").setMaxLength(400)),
  async execute(interaction, client) {
    const user = interaction.options.getUser("usuario", true);
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);
    if (!member || !member.kickable || user.id === interaction.user.id) return interaction.reply({ content: "No puedo expulsar a ese usuario.", ephemeral: true });
    const reason = interaction.options.getString("motivo") || "Sin motivo especificado";
    await member.kick(`${reason} | Por: ${interaction.user.tag}`);
    await interaction.reply({ content: `Se expulsó a **${user.tag}**. Motivo: ${reason}`, ephemeral: true });
    await client.logAction(interaction.guild, `KICK • ${user.tag} • ${reason} • Moderador: ${interaction.user.tag}`);
  }
};
