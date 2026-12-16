import { existsSync } from "node:fs";
import { defineConfig, env } from "prisma/config";

// Since version 7, the Prisma CLI no longer loads .env by itself
if (existsSync(".env")) {
    process.loadEnvFile(".env");
}

export default defineConfig({
    schema: "prisma/schema.prisma",
    datasource: {
        url: env("DATABASE_URL"),
    },
});
