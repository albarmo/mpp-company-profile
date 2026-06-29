import { getMongoClient } from "@/lib/mongodb";

import { DATABASE_STATUS_MESSAGES } from "../constants/database-status-constant";
import type { DatabaseConnectionResult } from "../types/database-status-type";

function logDatabaseConnectionError(error: unknown) {
  if (process.env.NODE_ENV === "production") {
    return;
  }

  if (error instanceof Error) {
    console.error("MongoDB connection check failed:", error.message);
    return;
  }

  console.error("MongoDB connection check failed:", error);
}

export async function getDatabaseConnectionStatus(): Promise<DatabaseConnectionResult> {
  try {
    const mongoClient = getMongoClient();

    await mongoClient.connect();
    await mongoClient.db("admin").command({ ping: 1 });

    return {
      checkedAt: new Date().toISOString(),
      description: DATABASE_STATUS_MESSAGES.connected.description,
      isConnected: true,
      state: "connected",
      title: DATABASE_STATUS_MESSAGES.connected.title,
    };
  } catch (error: unknown) {
    logDatabaseConnectionError(error);

    return {
      checkedAt: new Date().toISOString(),
      description: DATABASE_STATUS_MESSAGES.disconnected.description,
      isConnected: false,
      state: "disconnected",
      title: DATABASE_STATUS_MESSAGES.disconnected.title,
    };
  }
}
