import { Hono } from "hono";
import impactApp from "./impacts.js";

const apiApp = new Hono();

apiApp.route("/impact", impactApp);

export default apiApp;
