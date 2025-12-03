import { Sequelize } from "sequelize";
import { Config } from "@/utils/config.js";

const sequelize = new Sequelize(Config.database_url);

const sync = async () => {
  await sequelize.sync({ force: true });
};

const db = {
  sync,
  sequelize,
};

export default db;
