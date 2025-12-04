import ImpactRecord from "@/models/impact-record.js";
import { getMonthlyImpactSummary } from "@/services/impact-record.js";
import {
  validateCreateImpactRecords,
  validateQueryParams,
  type CreateImpactRecordsInput,
} from "@/validators/impacts.js";
import { Hono } from "hono";

const impactApp = new Hono();

impactApp.post("/", validateCreateImpactRecords, async (c) => {
  const body = c.req.valid("json") as CreateImpactRecordsInput;

  await ImpactRecord.bulkCreate(body.records, { validate: true });

  return c.json(
    {
      success: true,
      message: `${body.records.length} impact record(s) created successfully`,
      data: body.records,
    },
    201,
  );
});

impactApp.get("/", validateQueryParams, async (c) => {
  const query = c.req.valid("query") as { start: Date; end: Date };

  const result = await getMonthlyImpactSummary(query.start, query.end);

  return c.json({
    success: true,
    message: "Impact summary retrieved successfully",
    data: result,
    meta: {
      startDate: query.start,
      endDate: query.end,
      recordCount: result.length,
    },
  });
});

export default impactApp;

