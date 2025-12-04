import ImpactRecord from "@/models/impact-record.js";
import { getMonthlyImpactSummary } from "@/services/impact-record.js";
import { createErrorResponse } from "@/utils/error.js";
import {
  validateCreateImpactRecords,
  validateQueryParams,
  type CreateImpactRecordsInput,
} from "@/validators/impacts.js";
import { Hono } from "hono";

const impactApp = new Hono();

impactApp.post("/", validateCreateImpactRecords, async (c) => {
  try {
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
  } catch (error) {
    console.error("Error creating impact records:", error);

    return c.json(
      createErrorResponse(
        "Failed to create impact records",
        error instanceof Error ? error.message : "Unknown error",
      ),
      500,
    );
  }
});

impactApp.get("/", validateQueryParams, async (c) => {
  try {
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
  } catch (error) {
    console.error("Error fetching impact summary:", error);

    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";

    return c.json(
      createErrorResponse(
        "Failed to fetch impact summary",
        error instanceof Error ? error.message : "Unknown error",
      ),
      500,
    );
  }
});

export default impactApp;
