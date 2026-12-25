const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("ticket-close").setDescription("Cierra el ticket actual."),
  async execute(interaction, client) {
    if (!interaction.channel?.name.startsWith("ticket-")) return interaction.reply({ content: "Este comando solo se usa dentro de un ticket.", ephemeral: true });
    const ownerId = interaction.channel.topic?.match(/ticket-owner:(\d{17,20})/)?.[1];
    const member = await interaction.guild.members.fetch(interaction.user.id).catch(() => null);
    const isStaff = interaction.memberPermissions?.has(PermissionFlagsBits.ManageChannels) ||
      (client.config.staffRoleId && member?.roles.cache.has(client.config.staffRoleId));
    if (ownerId !== interaction.user.id && !isStaff) return interaction.reply({ content: "Solo quien abrió el ticket o el staff puede cerrarlo.", ephemeral: true });
    await interaction.reply("Ticket cerrado. El canal se eliminará en unos segundos.");
    setTimeout(() => interaction.channel?.delete("Ticket cerrado").catch(() => {}), 3000);
  }
};
