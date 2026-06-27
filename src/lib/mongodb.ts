import { MongoClient, Db } from "mongodb";

const dbName = process.env.MONGODB_DB ?? "agentai";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
  // eslint-disable-next-line no-var
  var _mongoMemoryUri: string | undefined;
  // eslint-disable-next-line no-var
  var _mongoConfiguredUri: string | undefined;
}

function isMemoryUri(uri: string): boolean {
  return uri === "memory" || uri.startsWith("memory://");
}

function isLocalUri(uri: string): boolean {
  return /mongodb(\+srv)?:\/\/(localhost|127\.0\.0\.1)/.test(uri);
}

async function resolveUri(): Promise<string> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not set");
  }

  if (isMemoryUri(uri)) {
    if (!global._mongoMemoryUri) {
      const { MongoMemoryServer } = await import("mongodb-memory-server");
      const memoryServer = await MongoMemoryServer.create();
      global._mongoMemoryUri = memoryServer.getUri();
      console.info("[mongodb] Using in-memory database for development");
    }
    return global._mongoMemoryUri;
  }

  if (
    process.env.NODE_ENV === "development" &&
    process.env.MONGODB_USE_MEMORY === "true" &&
    isLocalUri(uri)
  ) {
    if (!global._mongoMemoryUri) {
      const { MongoMemoryServer } = await import("mongodb-memory-server");
      const memoryServer = await MongoMemoryServer.create();
      global._mongoMemoryUri = memoryServer.getUri();
      console.info(
        "[mongodb] Local MongoDB unavailable — using in-memory database"
      );
    }
    return global._mongoMemoryUri;
  }

  return uri;
}

let clientPromise: Promise<MongoClient> | null = null;

async function connectClient(): Promise<MongoClient> {
  const uri = await resolveUri();

  if (isMemoryUri(process.env.MONGODB_URI ?? "") || global._mongoMemoryUri) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
    return client.connect();
  }

  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

  try {
    return await client.connect();
  } catch (error) {
    if (
      process.env.NODE_ENV === "development" &&
      isLocalUri(uri) &&
      process.env.MONGODB_USE_MEMORY !== "false"
    ) {
      console.warn(
        "[mongodb] Could not connect to local MongoDB, falling back to in-memory database"
      );
      const { MongoMemoryServer } = await import("mongodb-memory-server");
      const memoryServer = await MongoMemoryServer.create();
      global._mongoMemoryUri = memoryServer.getUri();
      const memoryClient = new MongoClient(global._mongoMemoryUri, {
        serverSelectionTimeoutMS: 10000,
      });
      return memoryClient.connect();
    }
    throw error;
  }
}

function getClientPromise(): Promise<MongoClient> {
  const currentUri = process.env.MONGODB_URI ?? "";
  if (global._mongoConfiguredUri !== currentUri) {
    global._mongoClientPromise = undefined;
    global._mongoMemoryUri = undefined;
    clientPromise = null;
    global._mongoConfiguredUri = currentUri;
  }

  if (clientPromise) return clientPromise;

  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = connectClient();
    }
    clientPromise = global._mongoClientPromise;
  } else {
    clientPromise = connectClient();
  }

  return clientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(dbName);
}

export { getClientPromise as clientPromise };
