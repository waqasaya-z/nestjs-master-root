import { AdministrationAppDataSource } from "./data-source";

async function revertMigrations() {
  try {
    await AdministrationAppDataSource.initialize();
    console.log("Administration DataSource initialized");

    await AdministrationAppDataSource.undoLastMigration();
    console.log("Administration migration reverted successfully");

    await AdministrationAppDataSource.destroy();
  } catch (error) {
    console.error("Error reverting Administration migration:", error);
    process.exit(1);
  }
}

revertMigrations();
