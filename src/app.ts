import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { Config } from "./utils/config.js";
import apiApp from "./routes/api/index.js";
import webhookApp from "./routes/webhooks/shopify/index.js";
import { createErrorResponse } from "./utils/error.js";

export const app = new Hono();

app.onError((err, c) => {
  console.error(`[Unhandled Error]: ${err.stack || err}`);
  const errorMessage =
    err instanceof Error ? err.message : "An internal server error occurred";
  return c.json(createErrorResponse("Internal Server Error", errorMessage), 500);
});

app.route("/api", apiApp);
app.route("/webhooks", webhookApp);

const startServer = () => {
  serve(
    {
      fetch: app.fetch,
      port: Config.port,
    },
    (info) => {
      console.log(`Server is running on http://localhost:${info.port}`);
    },
  );
};

export default startServer;
