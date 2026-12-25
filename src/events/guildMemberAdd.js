const { Events, EmbedBuilder } = require("discord.js");
module.exports = {
  name: Events.GuildMemberAdd,
  async execute(member, client) {
    if (!client.config.welcomeChannelId) return;
    const channel = await member.guild.channels.fetch(client.config.welcomeChannelId).catch(() => null);
    if (!channel?.isTextBased()) return;
    const embed = new EmbedBuilder().setColor(client.config.embedColor).setTitle("¡Bienvenido/a a CapiSMP!")
      .setDescription(`¡Hola ${member}! Lee las reglas y disfruta de la comunidad.`).setThumbnail(member.user.displayAvatarURL());
    await channel.send({ embeds: [embed], allowedMentions: { users: [member.id] } }).catch(console.error);
  }
};
