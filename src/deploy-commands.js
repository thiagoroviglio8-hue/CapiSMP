require("dotenv").config();
const config = require("./config");
const { registerCommands } = require("./handlers/registerCommands");

registerCommands(config)
  .then(count => console.log(`Registro manual completado: ${count} comandos.`))
  .catch(error => {
    console.error("No se pudieron registrar los comandos:", error);
    process.exitCode = 1;
  });
