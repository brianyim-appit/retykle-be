import startServer from "./app.js";
import db from "./db/sequelize.js";

await db.sequelize.sync();
startServer();
