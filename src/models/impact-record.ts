import db from "@/db/sequelize.js";
import { DataTypes, Model } from "sequelize";

class ImpactRecord extends Model {}

ImpactRecord.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    itemSku: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    co2SavedKg: {
      type: DataTypes.REAL,
      allowNull: false,
      validate: { min: 0 },
    },
    waterSavedLiters: {
      type: DataTypes.REAL,
      allowNull: false,
      validate: { min: 0 },
    },
    calculatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize: db.sequelize,
    indexes: [{ unique: true, fields: ["calculatedAt"] }],
  },
);

export default ImpactRecord;
