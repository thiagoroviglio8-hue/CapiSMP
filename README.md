# CapiSMP — Discord Bot

Bot de Discord para la comunidad CapiSMP, construido con Node.js 20+ y discord.js v14.

## Incluye
- Bienvenida configurable por variables de entorno.
- Comando de reglas.
- Moderación: ban, kick, timeout, warn y clear.
- Tickets privados con botones para abrir y cerrar.
- Sugerencias enviadas a un canal configurable.
- Sorteos básicos con botón para participar y comando para finalizar.
- Registro de invitaciones usadas.
- Consulta del estado de un servidor Minecraft Java (opcional).
- Registro básico de errores y acciones de moderación.

## Instalación
1. Instala Node.js 20.11 o superior.
2. Descarga/clona este repositorio.
3. Ejecuta `npm install`.
4. Copia `.env.example` a `.env` y completa las variables.
5. En el portal de desarrolladores de Discord crea una aplicación y un bot. Activa el intent **Server Members** y habilita los permisos necesarios.
6. Ejecuta `npm run deploy` para registrar los comandos en el servidor indicado por `GUILD_ID`.
7. Ejecuta `npm start`.

**Nunca publiques tu archivo .env ni compartas el token del bot.** Si un token se filtra, regeneralo desde el portal de Discord.

## Comandos principales
- `/reglas`
- `/ping`
- `/minecraft`
- `/ticket-panel`
- `/suggest`
- `/giveaway`
- `/giveaway-end`
- `/ban`, `/kick`, `/timeout`, `/warn`, `/clear`

Los comandos de moderación requieren permisos de Discord. Configura también los permisos y roles desde los ajustes del servidor.

## Reglas de CapiSMP
El comando `/reglas` publica las reglas generales editables en `src/config.js`. Ajusta el texto para que coincida con las normas oficiales de tu comunidad.