# CapiSMP — Bot de Discord

Bot modular para la comunidad CapiSMP. Usa Node.js 18.17 o superior y discord.js v14.

## Inicio en Wispbyte

1. En **Startup**, configura el archivo de inicio como `index.js`.
2. En **Startup / Variables** (o Environment Variables), añade `DISCORD_TOKEN` con el token del bot.
3. Opcionalmente añade `CLIENT_ID` y `GUILD_ID`. Si no los configuras, el bot obtiene el ID de aplicación al conectarse y registra los comandos globalmente. El registro global puede tardar un rato en aparecer. Con `GUILD_ID`, los comandos se registran en ese servidor y suelen aparecer enseguida.
4. Selecciona Node.js 22 LTS si está disponible. El proyecto también es compatible con Node.js 18.17 o superior.
5. Reinicia el servidor. Wispbyte instalará las dependencias con `npm install`.

**No pongas el token en el código ni lo publiques en GitHub.** Si se expone, regénéralo en Discord Developer Portal.

## Instalación local

1. Instala Node.js 18.17 o superior.
2. Descarga el repositorio y abre una terminal en la carpeta del proyecto.
3. Ejecuta `npm install`.
4. Copia `.env.example` como `.env` y completa `DISCORD_TOKEN`.
5. Para comandos instantáneos en un servidor, completa también `CLIENT_ID` y `GUILD_ID`.
6. En Discord Developer Portal, activa **Server Members Intent** en Bot > Privileged Gateway Intents.
7. Invita el bot con los scopes `bot` y `applications.commands`, y concede los permisos que necesiten sus funciones.
8. Ejecuta `npm start`.

## Variables

- Obligatoria: `DISCORD_TOKEN`.
- Opcionales para registro de comandos: `CLIENT_ID`, `GUILD_ID`. Sin ellas, el bot intenta registrar comandos globales al conectarse.
- Canales: `WELCOME_CHANNEL_ID`, `GOODBYE_CHANNEL_ID`, `LOG_CHANNEL_ID`, `SUGGESTIONS_CHANNEL_ID`, `TICKETS_CATEGORY_ID`, `TICKET_LOG_CHANNEL_ID`.
- Staff: `STAFF_ROLE_ID`.
- Minecraft Java: `MINECRAFT_IP`, `MINECRAFT_PORT`, `MINECRAFT_VERSION`.
- Color opcional: `EMBED_COLOR`.

## Comandos

`/ping`, `/reglas`, `/minecraft`, `/ticket-panel`, `/ticket-close`, `/suggest`, `/ban`, `/kick`, `/timeout`, `/warn`, `/clear`, `/giveaway`, `/giveaway-end`.

## Limitaciones conocidas

- Los sorteos y sus participantes se guardan en memoria: si el proceso se reinicia, los sorteos activos se pierden.
- Las advertencias se envían al canal de logs; todavía no existe un historial persistente.
- Las variables de recompensas por invitaciones están reservadas, pero todavía no se asignan automáticamente.
- Las variables de solicitudes y anuncios están reservadas; esos módulos aún no están implementados.
