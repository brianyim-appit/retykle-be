# Retraced Impact API

This project is a backend service for tracking the environmental impact (CO2 and water saved) of products. It's designed to receive order information from Shopify, calculate the environmental savings for each item, and provide an API to query the aggregated impact data.

## Tech Stack

- **Runtime**: Node.js (or Bun)
- **Framework**: [Hono](https://hono.dev/)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **ORM**: [Sequelize](https://sequelize.org/)
- **Validation**: [Zod](https://zod.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Testing**: [Vitest](https://vitest.dev/)

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add the required variables.
    *   `DATABASE_URL`: Your PostgreSQL connection string. Required for development/production. (e.g., `postgresql://user:password@host:port/database`)
    *   `SHOPIFY_SECRET`: Your Shopify webhook secret, essential for HMAC validation.
    *   `PORT`: The port your server will listen on. Defaults to `3000`.

    Example `.env` file:
    ```
    DATABASE_URL="postgresql://user:password@localhost:5432/retykle_db"
    SHOPIFY_SECRET="shpss_your_shopify_secret_here"
    PORT=3000
    ```

3.  **Database Setup:**
    Ensure your PostgreSQL database is running and the schema is created. This project uses Sequelize, but `sequelize.sync()` is not run on application startup to prevent schema changes in production. You will need to manage your database schema manually or using a migration tool (e.g., `sequelize-cli`).

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

The server will be running at `http://localhost:3000`.

## Testing

Run unit and integration tests:
```bash
npm test
```

## API Endpoints

### `POST /api/impact`

Creates one or more impact records. Useful for manually backfilling data.

**Request Body:**
```json
{
  "records": [
    {
      "orderId": 12345,
      "itemSku": "PNT_DEN_285",
      "co2SavedKg": 89.52,
      "waterSavedLiters": 6.88,
      "calculatedAt": "2025-12-04T10:00:00.000Z"
    }
  ]
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "1 impact record(s) created successfully",
  "data": [
    {
      "orderId": 12345,
      "itemSku": "PNT_DEN_285",
      "co2SavedKg": 89.52,
      "waterSavedLiters": 6.88,
      "calculatedAt": "2025-12-04T10:00:00.000Z"
    }
  ]
}
```

### `GET /api/impact`

Retrieves a monthly summary of environmental impact data within a specified date range.

**Query Parameters:**
- `start` (string, required): The start of the date range in ISO 8601 format.
- `end` (string, required): The end of the date range in ISO 8601 format.

**Example Request:**
`GET /api/impact?start=2025-01-01T00:00:00Z&end=2025-12-31T23:59:59Z`

**Success Response (200):**
```json
{
    "success": true,
    "message": "Impact summary retrieved successfully",
    "data": [
        {
            "month": "2025-12-01T00:00:00.000Z",
            "totalItem": 5,
            "co2SavedKgSum": "150.5"
        }
    ],
    "meta": {
        "startDate": "2025-12-01T00:00:00.000Z",
        "endDate": "2025-12-31T23:59:59.999Z",
        "recordCount": 1
    }
}
```

### `POST /webhooks/shopify/order-fulfilled`

This is an internal endpoint for receiving `order-fulfilled` webhooks from a Shopify store. The request body must be a valid Shopify webhook payload, and the request must include a valid `x-shopify-hmac-sha256` header for verification.


