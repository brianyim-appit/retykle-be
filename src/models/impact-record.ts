import db from "@/db/sequelize.js";
import type { UUID } from "node:crypto";
import {
  DataTypes,
  Model,
  type CreationOptional,
  type Optional,
} from "sequelize";
import * as z from "zod";

export const ImpactRecordSchema = z.object({
  orderId: z.number(),
  itemSku: z.string(),
  co2SavedKg: z.float64().positive(),
  waterSavedLiters: z.float64().positive(),
  calculatedAt: z.iso.datetime(),
});

export type TImpactRecord = z.infer<typeof ImpactRecordSchema> & {
  id?: CreationOptional<UUID>;
};

class ImpactRecord extends Model<TImpactRecord> {
  public id!: CreationOptional<UUID>;
  public orderId!: number;
  public itemSku!: string;
  public co2SavedKg!: number;
  public waterSavedLiters!: number;
  public calculatedAt!: Date;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

ImpactRecord.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    orderId: {
      type: DataTypes.BIGINT,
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
    indexes: [{ fields: ["calculatedAt"] }],
  },
);

export default ImpactRecord;
