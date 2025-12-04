import { Sequelize } from "sequelize";
import { Config } from "@/utils/config.js";

const isTest = process.env.NODE_ENV === "test";

const sequelize = isTest
  ? new Sequelize("sqlite::memory:", { logging: false })
  : new Sequelize(Config.database_url!, { logging: false });

const db = {
  sequelize,
};

export default db;
