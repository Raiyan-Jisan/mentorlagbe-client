import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";

async function handle(request) {
  // Ensure the singleton MongoClient is connected before Better Auth runs queries
  await getDb();
  const { GET, POST } = toNextJsHandler(getAuth());
  return request.method === "GET" ? GET(request) : POST(request);
}

export async function GET(request) {
  return handle(request);
}

export async function POST(request) {
  return handle(request);
}
