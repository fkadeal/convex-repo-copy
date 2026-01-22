import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import type { Id } from "./_generated/dataModel";

export const storeOAuthState = mutation({
  args: {
    userId: v.string(),
    provider: v.string(),
    state: v.string(),
    codeChallenge: v.optional(v.string()),
    codeChallengeMethod: v.optional(v.string()),
  },
  handler: async (ctx, { userId, provider, state, codeChallenge, codeChallengeMethod }) => {
    await ctx.db.insert("oauth_states", {
      userId: userId as Id<"users">,
      provider,
      state,
      codeChallenge,
      codeChallengeMethod,
      createdAt: Date.now(),
    });
  },
});

export const getOAuthState = query({
  args: {
    userId: v.string(),
    provider: v.string(),
  },
  handler: async (ctx, { userId, provider }) => {
    return await ctx.db
      .query("oauth_states")
      .withIndex("by_userId_provider", (q) =>
        q.eq("userId", userId as Id<"users">).eq("provider", provider)
      )
      .first();
  },
});

export const deleteOAuthState = mutation({
  args: {
    id: v.id("oauth_states"),
  },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
  },
});
