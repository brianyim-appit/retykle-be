import dotenv from "dotenv";

dotenv.config();

type TConfig = {
  database_url: string;
  port: number;
  shopify_secret: string;
};

export const Config: TConfig = {
  database_url: process.env.DATABASE_URL || "",
  port: Number(process.env.PORT) || 3000,
  shopify_secret: process.env.SHOPIFY_SECRET || "",
};
