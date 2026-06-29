import { MongoClient, type MongoClientOptions } from "mongodb";

const mongoClientOptions: MongoClientOptions = {
  appName: "mpp.nextjs.mongodb",
};

let productionMongoClient: MongoClient | undefined;

const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

export function getMongoClient(): MongoClient {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('Missing required environment variable: "MONGODB_URI"');
  }

  if (process.env.NODE_ENV === "development") {
    if (!globalForMongo.mongoClient) {
      globalForMongo.mongoClient = new MongoClient(
        mongoUri,
        mongoClientOptions,
      );
    }

    return globalForMongo.mongoClient;
  }

  if (!productionMongoClient) {
    productionMongoClient = new MongoClient(mongoUri, mongoClientOptions);
  }

  return productionMongoClient;
}
