require("dotenv").config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,
  welcomeChannelId: process.env.WELCOME_CHANNEL_ID || null,
  logChannelId: process.env.LOG_CHANNEL_ID || null,
  supportRoleId: process.env.SUPPORT_ROLE_ID || null,
  suggestionsChannelId: process.env.SUGGESTIONS_CHANNEL_ID || null,
  minecraftHost: process.env.MINECRAFT_HOST || null,
  minecraftPort: Number(process.env.MINECRAFT_PORT || 25565),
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