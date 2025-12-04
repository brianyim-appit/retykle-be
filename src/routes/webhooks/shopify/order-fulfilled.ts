import ImpactRecord, { type TImpactRecord } from "@/models/impact-record.js";
import { calculateImpact } from "@/services/calculate-impact.js";
import { createErrorResponse } from "@/utils/error.js";
import { validateShopifyWebhook } from "@/validators/order-fulfilled.js";
import { Hono } from "hono";
import { DateTime } from "luxon";

const shopifyApp = new Hono();

shopifyApp.post("/order-fulfilled", validateShopifyWebhook, async (c) => {
  try {
    const { id, line_items } = c.req.valid("json");

    const records: TImpactRecord[] = line_items.map((item) => {
      const impact = calculateImpact(item.sku);

      return {
        orderId: id,
        itemSku: item.sku,
        waterSavedLiters: impact.water,
        co2SavedKg: impact.co2,
        calculatedAt: DateTime.now().toISO(),
      };
    });

    await ImpactRecord.bulkCreate(records, { validate: true });

    return c.json({ success: true }, 200);
  } catch (error) {
    console.error("Webhook error:", error);

    return c.json(
      createErrorResponse(
        "Failed to process webhook",
        error instanceof Error ? error.message : "Unknown error",
      ),
      500,
    );
  }
});

export default shopifyApp;
