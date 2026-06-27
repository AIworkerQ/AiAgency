import { MongoServerSelectionError } from "mongodb";

export function isMongoConnectionError(error: unknown): boolean {
  return (
    error instanceof MongoServerSelectionError ||
    (error instanceof Error &&
      (error.message.includes("MONGODB_URI") ||
        error.message.includes("Server selection timed out") ||
        error.message.includes("connect ECONNREFUSED")))
  );
}

export function mongoConnectionMessage(): string {
  return (
    "Database is unavailable. Start MongoDB with `docker compose up -d`, " +
    "or set MONGODB_URI in .env.local to a MongoDB Atlas connection string."
  );
}
