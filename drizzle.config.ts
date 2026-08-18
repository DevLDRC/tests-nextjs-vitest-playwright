import { defineConfig } from "drizzle-kit";
import { getFullEnv } from "@/env/configs";

const { drizzleMigrationsFolder, databaseFile, drizzleSchemaFiles } =
   getFullEnv();

export default defineConfig({
   out: drizzleMigrationsFolder,
   schema: drizzleSchemaFiles,
   dialect: "sqlite",
   dbCredentials: {
      url: databaseFile,
   },
});
