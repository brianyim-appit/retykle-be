import { serve } from "@hono/node-server";
import { Hono } from "hono";

const app = new Hono();

const hono = {
  app,
  serve: () =>
    serve(
      {
        fetch: app.fetch,
        port: 3000,
      },
      (info) => {
        console.log(`Server is running on http://localhost:${info.port}`);
      },
    ),
};

export default hono;
