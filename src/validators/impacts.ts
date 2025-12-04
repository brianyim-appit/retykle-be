import { ImpactRecordSchema } from "@/models/impact-record.js";
import { validator } from "hono/validator";
import { DateTime } from "luxon";
import * as z from "zod";

const createImpactRecordsSchema = z.object({
  records: z
    .array(ImpactRecordSchema)
    .min(1, "At least one record is required"),
});

const queryParamsSchema = z.object({
  start: z.string().min(1, "Start date is required"),
  end: z.string().min(1, "End date is required"),
});

export type CreateImpactRecordsInput = z.infer<
  typeof createImpactRecordsSchema
>;
export type QueryParamsInput = z.infer<typeof queryParamsSchema>;

export const validateCreateImpactRecords = validator("json", (value, c) => {
  const parsed = createImpactRecordsSchema.safeParse(value);

  if (!parsed.success) {
    return c.json(
      {
        error: "Validation failed",
        details: parsed.error,
      },
      400,
    );
  }

  return parsed.data;
});

export const validateQueryParams = validator("query", (value, c) => {
  const parsed = queryParamsSchema.safeParse(value);

  if (!parsed.success) {
    return c.json(
      {
        error: "Invalid query parameters",
        details: parsed.error,
      },
      400,
    );
  }

  const { start, end } = parsed.data;
  const startDate = DateTime.fromISO(start);
  const endDate = DateTime.fromISO(end);

  if (!startDate.isValid || !endDate.isValid) {
    return c.json({ error: "Invalid date format" }, 400);
  }
  if (startDate > endDate) {
    return c.json({ error: "Invalid date range" }, 400);
  }

  return { start: startDate.toJSDate(), end: endDate.toJSDate() };
});
