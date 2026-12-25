import { MongoClient, ServerApiVersion } from "mongodb";

/**
 * Single MongoClient instance per Next.js process (Section 10 lifecycle).
 * - Cached on globalThis so dev HMR and server routes reuse one connection.
 * - Never calls client.close() inside requests, middleware, or finally blocks.
 * - If the initial connect fails, resets the cached promise ONLY if it is still active.
 */
const globalForMongo = globalThis;

function getUri() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("Please define the MONGODB_URI environment variable");
  }
  return uri;
}

export function getDatabaseName() {
  return (process.env.MONGODB_DATABASE || "mentorlagbeDB").trim();
}

export function getMongoClient() {
  if (!globalForMongo._mentorLagbeMongoClient) {
    globalForMongo._mentorLagbeMongoClient = new MongoClient(getUri(), {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });
  }
  return globalForMongo._mentorLagbeMongoClient;
}

export function getClientPromise() {
  if (!globalForMongo._mentorLagbeMongoPromise) {
    const client = getMongoClient();
    const currentPromise = client.connect();
    globalForMongo._mentorLagbeMongoPromise = currentPromise;

    currentPromise.catch(() => {
      if (globalForMongo._mentorLagbeMongoPromise === currentPromise) {
        globalForMongo._mentorLagbeMongoPromise = null;
      }
    });
  }
  return globalForMongo._mentorLagbeMongoPromise;
}

export async function getDb() {
  const client = await getClientPromise();
  return client.db(getDatabaseName());
}

/**
 * Returns the Db handle from the single cached MongoClient without triggering
 * an eager connection during `next build` module evaluation.
 * Call `await getDb()` in request handlers to guarantee connection lifecycle.
 */
export function getDbHandle() {
  return getMongoClient().db(getDatabaseName());
}
