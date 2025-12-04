import { Config } from "@/utils/config.js";
import crypto from "crypto";
import { validator } from "hono/validator";
import * as z from "zod";

const webhookSchema = z.object({
  id: z.number(),
  line_items: z.array(
    z.object({
      sku: z.string(),
    }),
  ),
});

const verifyHmac = (rawBody: string, hmacHeader: string): boolean => {
  const digest = crypto
    .createHmac("sha256", Config.shopify_secret)
    .update(rawBody, "utf8")
    .digest("base64");

  return crypto.timingSafeEqual(
    Buffer.from(digest, "base64"),
    Buffer.from(hmacHeader, "base64"),
  );
};

export const validateShopifyWebhookHeader = validator(
  "header",
  async (value, c) => {
    const hmacHeader = value["x-shopify-hmac-sha256"];

    if (!hmacHeader) {
      return c.json({ error: "Missing HMAC header" }, 401);
    }

    const rawBody = await c.req.text();
    const isValid = verifyHmac(rawBody, hmacHeader);

    if (!isValid) {
      return c.json({ error: "Invalid HMAC" }, 401);
    }
  },
);

export const validateShopifyWebhook = validator("json", async (value, c) => {
  const parsed = webhookSchema.safeParse(value);

  if (!parsed.success) {
    return c.json({ error: "Invalid body", details: parsed.error }, 400);
  }

  return parsed.data;
});
