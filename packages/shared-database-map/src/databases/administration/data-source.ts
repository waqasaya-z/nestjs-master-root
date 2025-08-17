import { DataSource } from "typeorm";
import { AdminUser } from "./entities/AdminUser/admin-user.entity";
import { AdminActivityLog } from "./entities/AdminActivityLog/admin-activity-log.entity";
import { adminDbConfig } from "../../config/env";

export const AdminDataSource = new DataSource({
  type: "postgres",
  ...adminDbConfig,
  synchronize: false,
  logging: true,
  entities: [AdminUser, AdminActivityLog],
  migrations: ["src/databases/administration/migrations/*.ts"]
});
