import { Sequelize } from "sequelize";
import { Config } from "@/utils/config.js";

const sequelize = new Sequelize(Config.database_url);

const db = {
  sequelize,
};

export default db;
