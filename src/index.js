const {
  Client, GatewayIntentBits, Partials, Events, EmbedBuilder,
  ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType,
  PermissionsBitField
} = require("discord.js");
const { status } = require("minecraft-server-util");
const config = require("./config");
const commands = require("./commands");

if (!config.token) {
  console.error("Falta DISCORD_TOKEN. Copia .env.example a .env y complétalo.");
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildInvites
  ],
  partials: [Partials.Channel, Partials.Message]
});

const inviteCache = new Map();
const giveawayEntries = new Map();

function embed(title, description) {
  return new EmbedBuilder()
    .setColor(config.embedColor)
    .setTitle(title)
    .setDescription(description)
    .setFooter({ text: "CapiSMP • Comunidad oficial" })
    .setTimestamp();
}

async function logAction(guild, description) {
  if (!config.logChannelId) return;
  const channel = await guild.channels.fetch(config.logChannelId).catch(() => null);
  if (channel?.isTextBased()) {
    await channel.send({ embeds: [embed("Registro de moderación", description)] }).catch(() => {});
  }
}

client.once(Events.ClientReady, async readyClient => {
  console.log(`CapiSMP conectado como ${readyClient.user.tag}`);
  for (const guild of readyClient.guilds.cache.values()) {
    const invites = await guild.invites.fetch().catch(() => null);
    if (invites) inviteCache.set(guild.id, new Map(invites.map(inv => [inv.code, inv.uses ?? 0])));
  }
});

client.on(Events.GuildMemberRemove, async member => {
  if (!config.goodbyeChannelId) return;
  const channel = await member.guild.channels.fetch(config.goodbyeChannelId).catch(() => null);
  if (channel?.isTextBased()) {
    await channel.send({ embeds: [embed("Hasta pronto", `**${member.user.tag}** salió de la comunidad de CapiSMP. ¡Te esperamos de vuelta!`)] }).catch(() => {});
  }
});

client.on(Events.GuildMemberAdd, async member => {
  if (config.welcomeChannelId) {
    const channel = await member.guild.channels.fetch(config.welcomeChannelId).catch(() => null);
    if (channel?.isTextBased()) {
      await channel.send({
        content: `¡Bienvenido/a ${member} a **CapiSMP**! Lee las reglas y disfruta de la comunidad.`,
        allowedMentions: { users: [member.id] }
      }).catch(() => {});
    }
  }

  const before = inviteCache.get(member.guild.id) || new Map();
  const afterInvites = await member.guild.invites.fetch().catch(() => null);
  let usedInvite = null;
  if (afterInvites) {
    usedInvite = afterInvites.find(inv => (inv.uses ?? 0) > (before.get(inv.code) ?? 0));
    inviteCache.set(member.guild.id, new Map(afterInvites.map(inv => [inv.code, inv.uses ?? 0])));
  }
  if (usedInvite) {
    await logAction(member.guild, `**Nueva entrada:** ${member.user.tag}\n**Invitación:** \`${usedInvite.code}\`\n**Invitador:** ${usedInvite.inviter?.tag || "No disponible"}`);
  }
});

client.on(Events.GuildCreate, async guild => {
  const invites = await guild.invites.fetch().catch(() => null);
  if (invites) inviteCache.set(guild.id, new Map(invites.map(inv => [inv.code, inv.uses ?? 0])));
});

client.on(Events.InteractionCreate, async interaction => {
  try {
    if (interaction.isChatInputCommand()) {
      const { commandName } = interaction;

      if (commandName === "ping") {
        return interaction.reply({ content: `Pong. Latencia: ${client.ws.ping} ms.`, ephemeral: true });
      }

      if (commandName === "reglas") {
        const description = config.rules.map((rule, i) => `**${i + 1}.** ${rule}`).join("\n\n");
        return interaction.reply({ embeds: [embed("Reglas de CapiSMP", description)], ephemeral: false });
      }

      if (commandName === "minecraft") {
        if (!config.minecraftIp) {
          return interaction.reply({ content: "El estado de Minecraft todavía no está configurado. Añade MINECRAFT_HOST al archivo .env.", ephemeral: true });
        }
        await interaction.deferReply();
        try {
          const result = await status(config.minecraftIp, config.minecraftPort, { timeout: 5000 });
          return interaction.editReply({
            embeds: [embed("Estado de CapiSMP", `**Estado:** 🟢 En línea\n**Jugadores:** ${result.players.online}/${result.players.max}\n**Versión:** ${config.minecraftVersion || result.version}`)]
          });
        } catch {
          return interaction.editReply({ embeds: [embed("Estado de CapiSMP", "🔴 No se pudo conectar con el servidor. Puede estar apagado o la dirección no está bien configurada.")] });
        }
      }

      if (commandName === "ticket-panel") {
        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId("ticket_open").setLabel("Abrir ticket").setStyle(ButtonStyle.Primary).setEmoji("🎫")
        );
        return interaction.reply({
          embeds: [embed("Centro de soporte CapiSMP", "¿Necesitas ayuda? Pulsa el botón para crear un canal privado con el equipo de soporte.")],
          components: [row]
        });
      }

      if (commandName === "ticket-close") {
        if (!interaction.channel?.name.startsWith("ticket-")) {
          return interaction.reply({ content: "Este comando solo se puede usar dentro de un ticket.", ephemeral: true });
        }
        await interaction.reply({ content: "Este ticket se cerrará en unos segundos." });
        setTimeout(() => interaction.channel?.delete("Ticket cerrado").catch(() => {}), 3000);
        return;
      }

      if (commandName === "suggest") {
        const idea = interaction.options.getString("idea", true);
        const channel = config.suggestionsChannelId
          ? await interaction.guild.channels.fetch(config.suggestionsChannelId).catch(() => null)
          : interaction.channel;
        if (!channel?.isTextBased()) return interaction.reply({ content: "No encuentro un canal válido para sugerencias. Configura SUGGESTIONS_CHANNEL_ID.", ephemeral: true });
        const message = await channel.send({
          embeds: [embed("Nueva sugerencia", `**De:** ${interaction.user}\n\n${idea}`)],
          allowedMentions: { users: [] }
        });
        await message.react("👍").catch(() => {});
        await message.react("👎").catch(() => {});
        return interaction.reply({ content: "Tu sugerencia fue enviada. ¡Gracias por ayudar a mejorar CapiSMP!", ephemeral: true });
      }

      if (["ban", "kick", "timeout", "warn"].includes(commandName)) {
        const user = interaction.options.getUser("usuario", true);
        const member = await interaction.guild.members.fetch(user.id).catch(() => null);
        const reason = interaction.options.getString("motivo") || "Sin motivo especificado";
        if (!member) return interaction.reply({ content: "No encontré a ese miembro en este servidor.", ephemeral: true });
        if (member.id === interaction.user.id || member.id === client.user.id) {
          return interaction.reply({ content: "No puedes aplicar esa acción a ese usuario.", ephemeral: true });
        }
        if (!member.manageable && commandName !== "warn") {
          return interaction.reply({ content: "No puedo moderar a ese miembro. Revisa la jerarquía de roles del bot.", ephemeral: true });
        }
        if (commandName === "ban") await member.ban({ reason: `${reason} | Por: ${interaction.user.tag}` });
        if (commandName === "kick") await member.kick(`${reason} | Por: ${interaction.user.tag}`);
        if (commandName === "timeout") {
          const minutes = interaction.options.getInteger("minutos", true);
          await member.timeout(minutes * 60_000, reason);
        }
        const action = commandName === "warn" ? "Advertencia" : commandName.toUpperCase();
        await logAction(interaction.guild, `**Acción:** ${action}\n**Usuario:** ${user.tag} (${user.id})\n**Motivo:** ${reason}\n**Moderador:** ${interaction.user.tag}`);
        return interaction.reply({ content: `Acción ${action.toLowerCase()} registrada para **${user.tag}**. Motivo: ${reason}`, ephemeral: true });
      }

      if (commandName === "clear") {
        const amount = interaction.options.getInteger("cantidad", true);
        const deleted = await interaction.channel.bulkDelete(amount, true);
        return interaction.reply({ content: `Se eliminaron ${deleted.size} mensajes. Discord no permite borrar mensajes de más de 14 días mediante esta función.`, ephemeral: true });
      }

      if (commandName === "giveaway") {
        const prize = interaction.options.getString("premio", true);
        const minutes = interaction.options.getInteger("minutos", true);
        const endsAt = Date.now() + minutes * 60_000;
        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId("giveaway_join").setLabel("Participar").setStyle(ButtonStyle.Success).setEmoji("🎉")
        );
        const msg = await interaction.channel.send({
          embeds: [embed("Sorteo CapiSMP", `**Premio:** ${prize}\n**Organiza:** ${interaction.user}\n**Finaliza:** <t:${Math.floor(endsAt / 1000)}:R>\n\nPulsa el botón para participar.`)],
          components: [row]
        });
        giveawayEntries.set(msg.id, new Set());
        setTimeout(async () => {
          const entries = giveawayEntries.get(msg.id);
          if (!entries) return;
          const winnerId = [...entries][Math.floor(Math.random() * entries.size)];
          const channel = await client.channels.fetch(msg.channelId).catch(() => null);
          if (channel?.isTextBased()) {
            await channel.send({ embeds: [embed("Sorteo finalizado", winnerId ? `Ganador/a: <@${winnerId}>\nPremio: **${prize}**` : "No hubo participantes.")], allowedMentions: { users: winnerId ? [winnerId] : [] } });
          }
          giveawayEntries.delete(msg.id);
          await msg.edit({ components: [] }).catch(() => {});
        }, minutes * 60_000);
        return interaction.reply({ content: "Sorteo publicado correctamente.", ephemeral: true });
      }

      if (commandName === "giveaway-end") {
        const messageId = interaction.options.getString("mensaje_id", true);
        const entries = giveawayEntries.get(messageId);
        if (!entries) return interaction.reply({ content: "No encuentro un sorteo activo con ese ID en esta sesión.", ephemeral: true });
        const winnerId = [...entries][Math.floor(Math.random() * entries.size)];
        giveawayEntries.delete(messageId);
        return interaction.reply({ content: winnerId ? `Ganador/a: <@${winnerId}>` : "El sorteo terminó sin participantes.", allowedMentions: { users: winnerId ? [winnerId] : [] } });
      }
    }

    if (interaction.isButton()) {
      if (interaction.customId === "ticket_open") {
        const existing = interaction.guild.channels.cache.find(ch =>
          ch.type === ChannelType.GuildText &&
          ch.name === `ticket-${interaction.user.username.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 15)}`
        );
        if (existing) return interaction.reply({ content: `Ya tienes un ticket abierto: ${existing}`, ephemeral: true });

        const overwrites = [
          { id: interaction.guild.id, deny: [PermissionsBitField.Flags.ViewChannel] },
          { id: interaction.user.id, allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages, PermissionsBitField.Flags.ReadMessageHistory, PermissionsBitField.Flags.AttachFiles] },
          ...(config.supportRoleId ? [{ id: config.supportRoleId, allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages, PermissionsBitField.Flags.ReadMessageHistory] }] : []),
          { id: client.user.id, allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages, PermissionsBitField.Flags.ManageChannels] }
        ];
        const channel = await interaction.guild.channels.create({
          name: `ticket-${interaction.user.username.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 15)}`,
          type: ChannelType.GuildText,
          permissionOverwrites: overwrites,
          reason: `Ticket abierto por ${interaction.user.tag}`
        });
        const closeRow = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId("ticket_close").setLabel("Cerrar ticket").setStyle(ButtonStyle.Danger)
        );
        await channel.send({
          content: `${interaction.user} gracias por contactar al soporte de **CapiSMP**. Explica tu consulta y el equipo te ayudará. `,
          components: [closeRow],
          allowedMentions: { users: [interaction.user.id] }
        });
        return interaction.reply({ content: `Tu ticket fue creado: ${channel}`, ephemeral: true });
      }

      if (interaction.customId === "ticket_close") {
        if (!interaction.channel?.name.startsWith("ticket-")) return interaction.reply({ content: "Este botón solo funciona dentro de un ticket.", ephemeral: true });
        const canClose = interaction.channel.permissionsFor(interaction.user)?.has(PermissionsBitField.Flags.ManageChannels);
        const isOwner = interaction.channel.permissionOverwrites.cache.has(interaction.user.id);
        if (!canClose && !isOwner) return interaction.reply({ content: "Solo quien abrió el ticket o el staff puede cerrarlo.", ephemeral: true });
        await interaction.reply({ content: "Ticket cerrado. El canal se eliminará en unos segundos." });
        setTimeout(() => interaction.channel?.delete("Ticket cerrado").catch(() => {}), 3000);
        return;
      }

      if (interaction.customId === "giveaway_join") {
        const entries = giveawayEntries.get(interaction.message.id);
        if (!entries) return interaction.reply({ content: "Este sorteo ya terminó o el bot se reinició.", ephemeral: true });
        if (entries.has(interaction.user.id)) {
          entries.delete(interaction.user.id);
          return interaction.reply({ content: "Quitaste tu participación del sorteo.", ephemeral: true });
        }
        entries.add(interaction.user.id);
        return interaction.reply({ content: "¡Ya estás participando en el sorteo de CapiSMP!", ephemeral: true });
      }
    }
  } catch (error) {
    console.error("Error procesando interacción:", error);
    const payload = { content: "Ocurrió un error al ejecutar esta acción. Revisa los permisos y la configuración del bot.", ephemeral: true };
    if (interaction.isRepliable()) {
      if (interaction.deferred || interaction.replied) await interaction.followUp(payload).catch(() => {});
      else await interaction.reply(payload).catch(() => {});
    }
  }
});

client.login(config.token);
