import { CommonAppDataSource } from "./data-source";

async function revertMigrations() {
  try {
    await CommonAppDataSource.initialize();
    console.log("Administration DataSource initialized");

    await CommonAppDataSource.undoLastMigration();
    console.log("Administration migration reverted successfully");

    await CommonAppDataSource.destroy();
  } catch (error) {
    console.error("Error reverting Administration migration:", error);
    process.exit(1);
  }
}

revertMigrations();
