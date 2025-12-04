import ImpactRecord, { type TImpactRecord } from "@/models/impact-record.js";
import { calculateImpact } from "@/services/calculate-impact.js";
import {
  validateShopifyWebhook,
  validateShopifyWebhookHeader,
} from "@/validators/order-fulfilled.js";
import { Hono } from "hono";

const shopifyApp = new Hono();

shopifyApp.post(
  "/order-fulfilled",
  validateShopifyWebhookHeader,
  validateShopifyWebhook,
  async (c) => {
    const { id, line_items } = c.req.valid("json");

    const records: TImpactRecord[] = line_items.map((item) => {
      const impact = calculateImpact(item.sku);

      return {
        orderId: id,
        itemSku: item.sku,
        waterSavedLiters: impact.water,
        co2SavedKg: impact.co2,
        calculatedAt: new Date().toISOString(),
      };
    });

    await ImpactRecord.bulkCreate(records, { validate: true });

    return c.json({ success: true }, 200);
  },
);

export default shopifyApp;
