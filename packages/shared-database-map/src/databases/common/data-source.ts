import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import * as path from "path";

dotenv.config({ path: path.resolve(__dirname, "../config/.env") });

const isUseBuildFiles = process.env.NODE_ENV === "production";

const currentDir = path.basename(__dirname);

const entitiesPath = isUseBuildFiles
  ? path.join(
      __dirname,
      `../../../dist/src/databases/${currentDir}/entities/**/*.js`
    )
  : path.join(__dirname, "entities/**/*.ts");

const migrationsPath = isUseBuildFiles
  ? path.join(
      __dirname,
      `../../../dist/src/databases/${currentDir}/migrations/*.js`
    )
  : path.join(__dirname, "migrations/*.ts");

export const CommonAppDataSource = new DataSource({
  type: "postgres",
  host: process.env.COMMON_DB_HOST!,
  port: Number(process.env.COMMON_DB_PORT!),
  username: process.env.COMMON_DB_USERNAME!,
  password: process.env.COMMON_DB_PASSWORD!,
  database: process.env.COMMON_DB_NAME!,
  entities: [entitiesPath],
  migrations: [migrationsPath],
  logging: true
});
