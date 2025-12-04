import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import { app } from "@/app.js";
import ImpactRecord from "@/models/impact-record.js";
import db from "@/db/sequelize.js";

describe("Impact API Endpoints", () => {
  beforeAll(async () => {
    // Sync all models with the in-memory database
    await db.sequelize.sync({ force: true });
  });

  beforeEach(async () => {
    // Clear all data before each test
    await ImpactRecord.destroy({ where: {} });
  });

  afterAll(async () => {
    // Close the database connection after all tests
    await db.sequelize.close();
  });

  describe("POST /api/impact", () => {
    it("should create an impact record successfully", async () => {
      const requestBody = {
        records: [
          {
            orderId: 1001,
            itemSku: "SKU-TEST-1",
            co2SavedKg: 15.5,
            waterSavedLiters: 120.8,
            calculatedAt: new Date().toISOString(),
          },
        ],
      };

      const request = new Request("http://localhost/api/impact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      const response = await app.fetch(request);
      const responseBody = await response.json();

      expect(response.status).toBe(201);
      expect(responseBody.success).toBe(true);
      expect(responseBody.data[0].orderId).toBe(1001);

      const recordInDb = await ImpactRecord.findOne({
        where: { orderId: 1001 },
        raw: true,
      });

      expect(recordInDb).not.toBeNull();
      expect(recordInDb?.itemSku).toBe("SKU-TEST-1");
    });

    it("should return a 400 error if the request body is invalid", async () => {
      const invalidRequestBody = {
        // "records" array is missing
      };

      const request = new Request("http://localhost/api/impact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(invalidRequestBody),
      });

      const response = await app.fetch(request);
      expect(response.status).toBe(400);
    });
  });
});
