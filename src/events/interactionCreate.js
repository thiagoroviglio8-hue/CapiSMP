const { Events, ChannelType, PermissionsBitField, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction, client) {
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command) {
        return interaction.reply({
          content: "Ese comando no está cargado. Reinicia el bot para sincronizar los comandos.",
          ephemeral: true
        });
      }
      try {
        await command.execute(interaction, client, client.config);
      } catch (error) {
        console.error(`Error en /${interaction.commandName}:`, error);
        const payload = { content: "Hubo un error al ejecutar el comando. Revisa la consola y los permisos del bot.", ephemeral: true };
        if (interaction.deferred || interaction.replied) await interaction.followUp(payload).catch(() => {});
        else await interaction.reply(payload).catch(() => {});
      }
      return;
    }

    if (!interaction.isButton()) return;

    try {
      if (interaction.customId === "ticket_open") {
        const safeName = interaction.user.username.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 18) || "usuario";
        const existing = interaction.guild.channels.cache.find(ch =>
          ch.type === ChannelType.GuildText && ch.topic?.includes(`ticket-owner:${interaction.user.id}`)
        );
        if (existing) return interaction.reply({ content: `Ya tienes un ticket abierto: ${existing}`, ephemeral: true });

        const overwrites = [
          { id: interaction.guild.id, deny: [PermissionsBitField.Flags.ViewChannel] },
          {
            id: interaction.user.id,
            allow: [
              PermissionsBitField.Flags.ViewChannel,
              PermissionsBitField.Flags.SendMessages,
              PermissionsBitField.Flags.ReadMessageHistory,
              PermissionsBitField.Flags.AttachFiles
            ]
          },
          {
            id: client.user.id,
            allow: [
              PermissionsBitField.Flags.ViewChannel,
              PermissionsBitField.Flags.SendMessages,
              PermissionsBitField.Flags.ReadMessageHistory,
              PermissionsBitField.Flags.ManageChannels
            ]
          }
        ];
        if (client.config.staffRoleId) {
          overwrites.push({
            id: client.config.staffRoleId,
            allow: [
              PermissionsBitField.Flags.ViewChannel,
              PermissionsBitField.Flags.SendMessages,
              PermissionsBitField.Flags.ReadMessageHistory
            ]
          });
        }

        const category = client.config.ticketsCategoryId
          ? await interaction.guild.channels.fetch(client.config.ticketsCategoryId).catch(() => null)
          : null;
        const channel = await interaction.guild.channels.create({
          name: `ticket-${safeName}`,
          type: ChannelType.GuildText,
          parent: category?.type === ChannelType.GuildCategory ? category.id : undefined,
          topic: `ticket-owner:${interaction.user.id}`,
          permissionOverwrites: overwrites,
          reason: `Ticket abierto por ${interaction.user.tag}`
        });

        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId("ticket_close").setLabel("Cerrar ticket").setStyle(ButtonStyle.Danger)
        );
        await channel.send({
          content: `${interaction.user} abrió un ticket. Describe aquí tu consulta.`,
          components: [row],
          allowedMentions: { users: [interaction.user.id] }
        });
        await interaction.reply({ content: `Ticket creado: ${channel}`, ephemeral: true });
        return;
      }

      if (interaction.customId === "ticket_close") {
        if (!interaction.channel?.name.startsWith("ticket-")) {
          return interaction.reply({ content: "Este botón solo funciona dentro de un ticket.", ephemeral: true });
        }
        const ownerId = interaction.channel.topic?.match(/ticket-owner:(\d{17,20})/)?.[1];
        const member = await interaction.guild.members.fetch(interaction.user.id).catch(() => null);
        const isStaff = interaction.memberPermissions?.has(PermissionsBitField.Flags.ManageChannels) ||
          (client.config.staffRoleId && member?.roles.cache.has(client.config.staffRoleId));
        if (ownerId !== interaction.user.id && !isStaff) {
          return interaction.reply({ content: "Solo quien abrió el ticket o el staff puede cerrarlo.", ephemeral: true });
        }

        const logChannel = client.config.ticketLogChannelId
          ? await interaction.guild.channels.fetch(client.config.ticketLogChannelId).catch(() => null)
          : null;
        if (logChannel?.isTextBased()) {
          await logChannel.send({
            embeds: [
              new EmbedBuilder()
                .setColor(client.config.embedColor)
                .setTitle("Ticket cerrado")
                .setDescription(`Canal: #${interaction.channel.name}\nCerrado por: ${interaction.user.tag}\nID: ${interaction.channel.id}`)
                .setTimestamp()
            ]
          }).catch(() => {});
        }

        await interaction.reply("Ticket cerrado. El canal se eliminará en unos segundos.");
        const channel = interaction.channel;
        setTimeout(() => channel.delete("Ticket cerrado").catch(() => {}), 3000);
        return;
      }

      if (interaction.customId === "giveaway_join") {
        const giveaway = client.giveaways.get(interaction.message.id);
        if (!giveaway) return interaction.reply({ content: "Este sorteo ya terminó o el bot se reinició.", ephemeral: true });
        if (giveaway.entries.has(interaction.user.id)) {
          giveaway.entries.delete(interaction.user.id);
          return interaction.reply({ content: "Quitaste tu participación.", ephemeral: true });
        }
        giveaway.entries.add(interaction.user.id);
        return interaction.reply({ content: "¡Ya estás participando!", ephemeral: true });
      }
    } catch (error) {
      console.error("Error en botón:", error);
      const payload = { content: "No se pudo completar la acción. Revisa los permisos del bot.", ephemeral: true };
      if (interaction.deferred || interaction.replied) await interaction.followUp(payload).catch(() => {});
      else await interaction.reply(payload).catch(() => {});
    }
  }
};
