import { mutation, internalQuery, internalMutation, query } from "./_generated/server";
import { v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import { encrypt, decrypt } from "./lib/crypto";

export const createSocialAccount = mutation({
  args: {
    userId: v.string(),
    provider: v.string(),
    accessToken: v.string(),
    refreshToken: v.string(),
    expiresAt: v.number(),
  },
  handler: async (ctx, { userId, provider, accessToken, refreshToken, expiresAt }) => {
    const encryptedAccessToken = await encrypt(accessToken);
    const encryptedRefreshToken = await encrypt(refreshToken);

    await ctx.db.insert("social_accounts", {
      userId: userId as Id<"users">,
      provider,
      accessToken: encryptedAccessToken,
      refreshToken: encryptedRefreshToken,
      expiresAt,
    });
  },
});

export const createOrUpdateSocialAccountCredentials = mutation({
  args: {
    provider: v.string(),
    clientId: v.string(),
    clientSecret: v.string(),
  },
  handler: async (ctx, { provider, clientId, clientSecret }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated.");
    }

    const userId = identity.subject as Id<"users">;
    const existingAccount = await ctx.db
      .query("social_accounts")
      .withIndex("by_userId_provider", (q) =>
        q.eq("userId", userId).eq("provider", provider)
      )
      .first();

    const encryptedClientId = await encrypt(clientId);
    const encryptedClientSecret = await encrypt(clientSecret);

    if (existingAccount) {
      await ctx.db.patch(existingAccount._id, {
        clientId: encryptedClientId,
        clientSecret: encryptedClientSecret,
      });
      return existingAccount._id;
    } else {
      return await ctx.db.insert("social_accounts", {
        userId,
        provider,
        clientId: encryptedClientId,
        clientSecret: encryptedClientSecret,
        accessToken: "",
        refreshToken: "",
        expiresAt: 0,
      });
    }
  },
});

export const getSocialAccountCredentials = query({
  args: {
    provider: v.string(),
  },
  handler: async (ctx, { provider }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    const userId = identity.subject as Id<"users">;
    const account = await ctx.db
      .query("social_accounts")
      .withIndex("by_userId_provider", (q) =>
        q.eq("userId", userId).eq("provider", provider)
      )
      .first();

    if (!account) {
      return null;
    }

    const decryptedClientId = account.clientId ? await decrypt(account.clientId) : undefined;
    const decryptedClientSecret = account.clientSecret ? await decrypt(account.clientSecret) : undefined;

    return {
      _id: account._id,
      clientId: decryptedClientId,
      clientSecret: decryptedClientSecret,
      hasTokens: account.accessToken !== "" && account.refreshToken !== "",
    };
  },
});

export const getSocialAccount = internalQuery({
  args: {
    userId: v.string(),
    provider: v.string(),
  },
  handler: async (ctx, { userId, provider }) => {
    return await ctx.db
      .query("social_accounts")
      .withIndex("by_userId_provider", (q) =>
        q.eq("userId", userId as Id<"users">).eq("provider", provider)
      )
      .first();
  },
});

export const updateSocialAccountTokens = internalMutation({
  args: {
    socialAccountId: v.id("social_accounts"),
    accessToken: v.string(),
    refreshToken: v.string(),
    expiresAt: v.number(),
  },
  handler: async (ctx, { socialAccountId, accessToken, refreshToken, expiresAt }) => {
    await ctx.db.patch(socialAccountId, { accessToken, refreshToken, expiresAt });
  },
});
