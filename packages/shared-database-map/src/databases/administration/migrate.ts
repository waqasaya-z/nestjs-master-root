import { AdministrationAppDataSource } from "./data-source";

async function run() {
  await AdministrationAppDataSource.initialize();
  await AdministrationAppDataSource.runMigrations();
  await AdministrationAppDataSource.destroy();
  console.log("Administration migrations complete");
}

run().catch(console.error);
