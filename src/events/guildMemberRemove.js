const { Events, EmbedBuilder } = require("discord.js");
module.exports = {
  name: Events.GuildMemberRemove,
  async execute(member, client) {
    if (!client.config.goodbyeChannelId) return;
    const channel = await member.guild.channels.fetch(client.config.goodbyeChannelId).catch(() => null);
    if (!channel?.isTextBased()) return;
    const embed = new EmbedBuilder().setColor(client.config.embedColor).setTitle("Hasta pronto")
      .setDescription(`**${member.user.tag}** salió de CapiSMP.`).setTimestamp();
    await channel.send({ embeds: [embed] }).catch(console.error);
  }
};
