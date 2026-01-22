import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.string(),
  }),
  social_accounts: defineTable({
    userId: v.id("users"), // Assuming we'll have a users table, or map to Clerk's userId
    provider: v.string(), // "reddit", "twitter"
    clientId: v.optional(v.string()), // User's app client ID (encrypted)
    clientSecret: v.optional(v.string()), // User's app client secret (encrypted)
    accessToken: v.string(), // encrypted
    refreshToken: v.string(),
    expiresAt: v.number(),
  }).index("by_userId_provider", ["userId", "provider"]),
  posts: defineTable({
    userId: v.id("users"),
    content: v.string(),
    status: v.union(v.literal("draft"), v.literal("posted"), v.literal("failed")),
    createdAt: v.number(),
  }).index("by_userId", ["userId"]),
  post_targets: defineTable({
    postId: v.id("posts"),
    provider: v.string(), // "reddit", "twitter"
    status: v.union(v.literal("pending"), v.literal("success"), v.literal("failed")),
    externalPostId: v.optional(v.string()), // ID from the social platform
  }).index("by_postId", ["postId"]),
  oauth_states: defineTable({
    userId: v.string(),
    provider: v.string(),
    state: v.string(),
    codeChallenge: v.optional(v.string()), // New field for PKCE
    codeChallengeMethod: v.optional(v.string()), // New field for PKCE
    createdAt: v.number(),
  }).index("by_userId_provider", ["userId", "provider"]),
});
