import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { auth } from "./auth";
import { getDb } from "./mongodb";

const isValidObjectId = (id) =>
  typeof id === "string" && /^[0-9a-fA-F]{24}$/.test(id);

/**
 * Fetches the authenticated user session via Better Auth and enriches it
 * directly from MongoDB `users` so `role` and `plan` are always authoritative.
 */
export async function getServerUser() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) {
      return null;
    }

    const db = await getDb();
    const users = db.collection("users");
    const userId = session.user.id;

    let dbUser = null;
    if (isValidObjectId(userId)) {
      dbUser = await users.findOne({ _id: new ObjectId(userId) });
    }
    if (!dbUser) {
      dbUser = await users.findOne({
        $or: [{ _id: userId }, { id: userId }, { email: session.user.email }],
      });
    }

    if (!dbUser) {
      return null;
    }

    return {
      _id: dbUser._id.toString(),
      id: dbUser._id.toString(),
      name: dbUser.name || session.user.name || "",
      email: dbUser.email || session.user.email || "",
      image: dbUser.image || session.user.image || "",
      role: dbUser.role || "student",
      plan: dbUser.plan || "free",
      phone: dbUser.phone || "",
      bio: dbUser.bio || "",
      createdAt: dbUser.createdAt ? new Date(dbUser.createdAt).toISOString() : null,
    };
  } catch (error) {
    console.error("[getServerUser]", error?.message || error);
    return null;
  }
}

export async function getServerToken() {
  try {
    const res = await auth.api.getToken({
      headers: await headers(),
    });
    return res?.token || null;
  } catch {
    return null;
  }
}
