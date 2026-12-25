# CapiSMP — Bot de Discord

Bot modular para la comunidad CapiSMP. Usa Node.js 20.11 o superior y discord.js v14.

## Estructura
```
src/
  commands/       # Un archivo independiente por comando
  events/         # Eventos de Discord
  config.js       # Variables de entorno y reglas
  index.js        # Cargador del bot
  deploy-commands.js
.env.example
```

## Instalación
1. Instala Node.js 20.11+.
2. Descarga el repositorio y abre una terminal en la carpeta del proyecto.
3. Ejecuta `npm install`.
4. Copia `.env.example` como `.env` y completa los valores.
5. En Discord Developer Portal, activa **Server Members Intent** en Bot > Privileged Gateway Intents.
6. Invita el bot con los scopes `bot` y `applications.commands`. Dale los permisos necesarios: View Channels, Send Messages, Embed Links, Read Message History, Manage Channels, Manage Messages, Ban Members, Kick Members y Moderate Members.
7. Ejecuta `npm run deploy` para registrar los comandos en el servidor de `GUILD_ID`.
8. Ejecuta `npm start`.

## Variables necesarias
- `DISCORD_TOKEN`: token privado del bot.
- `CLIENT_ID`: Application ID de Discord.
- `GUILD_ID`: ID del servidor de Discord.
- `WELCOME_CHANNEL_ID`, `GOODBYE_CHANNEL_ID`, `LOG_CHANNEL_ID`: canales opcionales.
- `SUGGESTIONS_CHANNEL_ID`: canal para sugerencias.
- `TICKETS_CATEGORY_ID`: categoría donde se crean tickets.
- `TICKET_LOG_CHANNEL_ID`: canal donde se registran cierres.
- `STAFF_ROLE_ID`: rol que puede ver y cerrar tickets.
- `MINECRAFT_IP`, `MINECRAFT_PORT`, `MINECRAFT_VERSION`: datos del servidor Java.

## Comandos
`/ping`, `/reglas`, `/minecraft`, `/ticket-panel`, `/ticket-close`, `/suggest`, `/ban`, `/kick`, `/timeout`, `/warn`, `/clear`, `/giveaway`, `/giveaway-end`.

## Importante
Los sorteos y sus participantes se guardan en memoria: si el proceso se reinicia, los sorteos activos se pierden. Las advertencias se envían al canal de logs; todavía no existe un historial persistente de advertencias. Las variables de recompensas por invitaciones están reservadas, pero aún no se asignan automáticamente.

Nunca subas el archivo `.env` ni compartas `DISCORD_TOKEN`. Si el token se expone, regeneralo desde Discord Developer Portal.
