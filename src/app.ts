import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { Config } from "./utils/config.js";
import apiApp from "./routes/api/index.js";
import webhookApp from "./routes/webhooks/shopify/index.js";

const app = new Hono();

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
