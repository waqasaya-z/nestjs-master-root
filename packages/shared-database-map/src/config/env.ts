import { config } from "dotenv";
import { join } from "path";

config({ 
  path: join(__dirname, "../../../../config/.env") 
});

export const adminDbConfig = {
  host: process.env.ADMINISTRATION_DB_HOST || "localhost",
  port: parseInt(process.env.ADMINISTRATION_DB_PORT!) || 5432,
  username: process.env.ADMINISTRATION_DB_USERNAME || "postgres",
  password: process.env.ADMINISTRATION_DB_PASSWORD,
  database: process.env.ADMINISTRATION_DB_NAME,
};

export const commonDbConfig = {
  host: process.env.COMMON_DB_HOST || "localhost",
  port: parseInt(process.env.COMMON_DB_PORT!) || 5432,
  username: process.env.COMMON_DB_USERNAME || "postgres",
  password: process.env.COMMON_DB_PASSWORD,
  database: process.env.COMMON_DB_NAME,
};