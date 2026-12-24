require("dotenv").config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,

  welcomeChannelId: process.env.WELCOME_CHANNEL_ID || null,
  goodbyeChannelId: process.env.GOODBYE_CHANNEL_ID || null,
  logChannelId: process.env.LOG_CHANNEL_ID || null,
  suggestionsChannelId: process.env.SUGGESTIONS_CHANNEL_ID || null,
  ticketsCategoryId: process.env.TICKETS_CATEGORY_ID || null,
  ticketLogChannelId: process.env.TICKET_LOG_CHANNEL_ID || null,
  applicationsChannelId: process.env.APPLICATIONS_CHANNEL_ID || null,
  announcementsChannelId: process.env.ANNOUNCEMENTS_CHANNEL_ID || null,

  minecraftIp: process.env.MINECRAFT_IP || null,
  minecraftPort: Number(process.env.MINECRAFT_PORT || 25565),
  minecraftVersion: process.env.MINECRAFT_VERSION || "1.21.4",

  staffRoleId: process.env.STAFF_ROLE_ID || null,
  inviteRewardRoles: {
    5: process.env.INVITE_REWARD_5_ROLE_ID || null,
    10: process.env.INVITE_REWARD_10_ROLE_ID || null,
    20: process.env.INVITE_REWARD_20_ROLE_ID || null,
    30: process.env.INVITE_REWARD_30_ROLE_ID || null
  },

  embedColor: Number.parseInt((process.env.EMBED_COLOR || "#5865F2").replace("#", ""), 16),
  rules: [
    "Respeta a todos los miembros. No se permiten insultos, acoso ni discriminación.",
    "No hagas spam, flood ni publicidad sin autorización del staff.",
    "No compartas datos personales tuyos ni de otras personas.",
    "No uses trampas, exploits ni modificaciones prohibidas en CapiSMP.",
    "Sigue las indicaciones razonables del equipo de moderación.",
    "Usa cada canal para el tema que le corresponde.",
    "No suplantes a otros jugadores ni al personal del servidor.",
    "Las sanciones se revisan mediante el sistema de soporte; no discutas sanciones en canales públicos."
  ]
};
