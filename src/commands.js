const {
  SlashCommandBuilder, PermissionFlagsBits, ChannelType
} = require("discord.js");

const commands = [
  new SlashCommandBuilder().setName("ping").setDescription("Comprueba si el bot responde."),
  new SlashCommandBuilder().setName("reglas").setDescription("Muestra las reglas oficiales de CapiSMP."),
  new SlashCommandBuilder().setName("minecraft").setDescription("Consulta el estado del servidor Minecraft."),
  new SlashCommandBuilder().setName("ticket-panel").setDescription("Publica el panel para abrir tickets.").setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  new SlashCommandBuilder().setName("ticket-close").setDescription("Cierra el ticket actual."),
  new SlashCommandBuilder().setName("suggest").setDescription("Envía una sugerencia para CapiSMP.")
    .addStringOption(o => o.setName("idea").setDescription("Tu sugerencia").setRequired(true).setMaxLength(1000)),
  new SlashCommandBuilder().setName("ban").setDescription("Banea a un miembro.")
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
    .addUserOption(o => o.setName("usuario").setDescription("Miembro").setRequired(true))
    .addStringOption(o => o.setName("motivo").setDescription("Motivo").setRequired(false)),
  new SlashCommandBuilder().setName("kick").setDescription("Expulsa a un miembro.")
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
    .addUserOption(o => o.setName("usuario").setDescription("Miembro").setRequired(true))
    .addStringOption(o => o.setName("motivo").setDescription("Motivo").setRequired(false)),
  new SlashCommandBuilder().setName("timeout").setDescription("Aplica timeout a un miembro.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName("usuario").setDescription("Miembro").setRequired(true))
    .addIntegerOption(o => o.setName("minutos").setDescription("Duración en minutos (1-40320)").setRequired(true).setMinValue(1).setMaxValue(40320))
    .addStringOption(o => o.setName("motivo").setDescription("Motivo").setRequired(false)),
  new SlashCommandBuilder().setName("warn").setDescription("Advierte a un miembro.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
    .addUserOption(o => o.setName("usuario").setDescription("Miembro").setRequired(true))
    .addStringOption(o => o.setName("motivo").setDescription("Motivo").setRequired(true)),
  new SlashCommandBuilder().setName("clear").setDescription("Borra mensajes recientes del canal.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
    .addIntegerOption(o => o.setName("cantidad").setDescription("Cantidad (1-100)").setRequired(true).setMinValue(1).setMaxValue(100)),
  new SlashCommandBuilder().setName("giveaway").setDescription("Inicia un sorteo.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addStringOption(o => o.setName("premio").setDescription("Premio").setRequired(true))
    .addIntegerOption(o => o.setName("minutos").setDescription("Duración en minutos").setRequired(true).setMinValue(1).setMaxValue(10080)),
  new SlashCommandBuilder().setName("giveaway-end").setDescription("Finaliza un sorteo por ID de mensaje.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addStringOption(o => o.setName("mensaje_id").setDescription("ID del mensaje del sorteo").setRequired(true))
];

module.exports = commands;