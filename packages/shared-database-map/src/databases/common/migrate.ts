import { CommonAppDataSource } from "./data-source";

async function run() {
  await CommonAppDataSource.initialize();
  await CommonAppDataSource.runMigrations();
  await CommonAppDataSource.destroy();
  console.log("Common migrations complete");
}

run().catch(console.error);
