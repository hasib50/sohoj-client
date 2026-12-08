// BetterAuth server config (runs inside Next.js at /api/auth/*)
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";

const g = globalThis;
const client = g._sohojMongo ?? new MongoClient(process.env.MONGODB_URI || "mongodb://localhost:27017");
if (process.env.NODE_ENV !== "production") g._sohojMongo = client;
const db = client.db(process.env.DB_NAME || "sohoj");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [process.env.BETTER_AUTH_URL].filter(Boolean),
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      prompt: "select_account",
    },
  },
  user: {
    modelName: "users", // MongoDB collection name
    additionalFields: {
      role: { type: "string", defaultValue: "user", input: false },
      phone: { type: "string", required: false },
      bio: { type: "string", required: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        // The account that signs up with ADMIN_EMAIL becomes the admin
        before: async (user) => ({
          data: { ...user, role: user.email && user.email === process.env.ADMIN_EMAIL ? "admin" : "user" },
        }),
      },
    },
  },
  plugins: [
    // Issues the JWT that the Express API verifies
    jwt({
      // Store the signing key without encrypting it with BETTER_AUTH_SECRET,
      // so changing the secret or sharing a database never breaks sessions.
      jwks: { disablePrivateKeyEncryption: true },
      jwt: {
        expirationTime: "1h",
        definePayload: ({ user }) => ({ id: user.id, email: user.email, role: user.role }),
      },
    }),
    nextCookies(),
  ],
});