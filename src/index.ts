import hono from "./app.js";
import db from "./db/sequelize.js";

await db.sync();
hono.serve();
