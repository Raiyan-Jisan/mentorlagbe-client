import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { getDbHandle } from "./mongodb";

const ALLOWED_SIGNUP_ROLES = new Set(["student", "tutor"]);

const baseURL = (process.env.BETTER_AUTH_URL || "http://localhost:3000")
  .trim()
  .replace(/\/+$/, "");

const socialProviders =
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        },
      }
    : {};

let authInstance = null;

/**
 * Lazily initializes Better Auth reusing the single process-wide MongoClient
 * Db handle from src/lib/mongodb.js. Prevents eager DB handshakes during
 * `next build` static collection.
 */
export function getAuth() {
  if (!authInstance) {
    authInstance = betterAuth({
      baseURL,
      secret: process.env.BETTER_AUTH_SECRET,
      trustedOrigins: [baseURL],
      database: mongodbAdapter(getDbHandle()),
      emailAndPassword: {
        enabled: true,
        minPasswordLength: 6,
      },
      socialProviders,
      user: {
        modelName: "users",
        additionalFields: {
          role: {
            type: "string",
            required: false,
            defaultValue: "student",
            input: true,
          },
          plan: {
            type: "string",
            required: false,
            defaultValue: "free",
            input: false,
          },
          phone: {
            type: "string",
            required: false,
            defaultValue: "",
            input: true,
          },
          bio: {
            type: "string",
            required: false,
            defaultValue: "",
            input: true,
          },
        },
      },
      databaseHooks: {
        user: {
          create: {
            before: async (user) => {
              const requestedRole =
                typeof user.role === "string" && user.role.trim()
                  ? user.role.trim().toLowerCase()
                  : "student";

              if (!ALLOWED_SIGNUP_ROLES.has(requestedRole)) {
                throw new APIError("BAD_REQUEST", {
                  message: "Invalid role. Only student or tutor accounts can sign up.",
                });
              }

              return {
                data: {
                  ...user,
                  role: requestedRole,
                  // Plan can never be set by the client on signup
                  plan: "free",
                  phone: typeof user.phone === "string" ? user.phone.trim() : "",
                  bio: typeof user.bio === "string" ? user.bio.trim() : "",
                },
              };
            },
          },
          update: {
            before: async (data) => {
              if (data.role !== undefined) {
                throw new APIError("FORBIDDEN", {
                  message: "Role cannot be changed here.",
                });
              }
            },
          },
        },
      },
      plugins: [jwt()],
      session: {
        expiresIn: 60 * 60 * 24 * 7,
        updateAge: 60 * 60 * 24,
      },
    });
  }
  return authInstance;
}

export const auth = {
  get handler() {
    return getAuth().handler;
  },
  get api() {
    return getAuth().api;
  },
  get options() {
    return getAuth().options;
  },
};