import { defineConfig } from "drizzle-kit";

// The database URL is read from the untracked .env.local, never written here (Node 20.12+).
process.loadEnvFile(".env.local");

export default defineConfig({
  dialect: "postgresql",
  schema: "./configs/schema.js",
  dbCredentials:{
    url: process.env.VITE_DRIZZLE_DATABASE_URL,
  }
});
