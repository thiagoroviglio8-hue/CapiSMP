const { SlashCommandBuilder } = require("discord.js");
module.exports = {
  data: new SlashCommandBuilder().setName("ticket-close").setDescription("Cierra el ticket actual."),
  async execute(interaction) {
    if (!interaction.channel?.name.startsWith("ticket-")) return interaction.reply({ content: "Este comando solo se usa dentro de un ticket.", ephemeral: true });
    const ownerId = interaction.channel.topic?.match(/ticket-owner:(\d{17,20})/)?.[1];
    const isStaff = interaction.memberPermissions?.has("ManageChannels") || interaction.member.roles?.cache?.has(interaction.client.config.staffRoleId);
    if (ownerId !== interaction.user.id && !isStaff) return interaction.reply({ content: "Solo quien abrió el ticket o el staff puede cerrarlo.", ephemeral: true });
    await interaction.reply("Ticket cerrado. El canal se eliminará en unos segundos.");
    setTimeout(() => interaction.channel?.delete("Ticket cerrado").catch(() => {}), 3000);
  }
};
