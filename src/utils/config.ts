type TConfig = {
  database_url: string;
};

export const Config: TConfig = {
  database_url: process.env.DATABASE_URL || "",
};
