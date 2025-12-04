import db from "@/db/sequelize.js";
import ImpactRecord from "@/models/impact-record.js";
import { Op } from "sequelize";

export const getMonthlyImpactSummary = async (
  startDate: Date,
  endDate: Date,
) => {
  return ImpactRecord.findAll({
    where: { calculatedAt: { [Op.between]: [startDate, endDate] } },
    attributes: [
      [
        db.sequelize.fn(
          "date_trunc",
          "month",
          db.sequelize.col("calculatedAt"),
        ),
        "month",
      ],
      [
        db.sequelize.fn(
          "COUNT",
          db.sequelize.fn("DISTINCT", db.sequelize.col("itemSku")),
        ),
        "totalItem",
      ],
      [db.sequelize.fn("SUM", db.sequelize.col("co2SavedKg")), "co2SavedKgSum"],
    ],
    group: ["month"],
    raw: true,
  });
};
