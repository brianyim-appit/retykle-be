import { Hono } from "hono";
import shopifyApp from "./order-fulfilled.js";

const webhookApp = new Hono();

webhookApp.route("/shopify", shopifyApp);

export default webhookApp;
