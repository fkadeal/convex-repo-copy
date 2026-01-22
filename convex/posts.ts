import { mutation, internalQuery, internalMutation, query } from "./_generated/server";
import { v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import { internal } from "./_generated/api";

export const createPost = mutation({
  args: {
    content: v.string(),
    targets: v.array(v.string()),
  },
  handler: async (ctx, { content, targets }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated. Please sign in to create a post.");
    }

    const userId = identity.subject as Id<"users">;

    const postId = await ctx.db.insert("posts", {
      userId,
      content,
      status: "draft",
      createdAt: Date.now(),
    });

    for (const provider of targets) {
      const postTargetId = await ctx.db.insert("post_targets", {
        postId,
        provider,
        status: "pending",
      });

      if (provider === "reddit") {
        await ctx.scheduler.runAfter(0, internal.reddit.publishToReddit, {
          postId,
          postTargetId,
        });
      } else if (provider === "twitter") {
        await ctx.scheduler.runAfter(0, internal.twitter.publishToTwitter, {
          postId,
          postTargetId,
        });
      }
    }

    return postId;
  },
});

export const getPost = internalQuery({
  args: {
    postId: v.id("posts"),
  },
  handler: async (ctx, { postId }) => {
    return await ctx.db.get(postId);
  },
});

export const getPostTarget = internalQuery({
  args: {
    postTargetId: v.id("post_targets"),
  },
  handler: async (ctx, { postTargetId }) => {
    return await ctx.db.get(postTargetId);
  },
});

export const updatePostTargetStatus = internalMutation({
  args: {
    postTargetId: v.id("post_targets"),
    status: v.union(v.literal("pending"), v.literal("success"), v.literal("failed")),
    externalPostId: v.optional(v.string()),
  },
  handler: async (ctx, { postTargetId, status, externalPostId }) => {
    await ctx.db.patch(postTargetId, { status, externalPostId });
  },
});

export const getPostsForUser = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return [];
    }

    const userId = identity.subject as Id<"users">;

    return await ctx.db
      .query("posts")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();
  },
});

export const getPostTargetsForPost = query({
  args: {
    postId: v.id("posts"),
  },
  handler: async (ctx, { postId }) => {
    return await ctx.db
      .query("post_targets")
      .withIndex("by_postId", (q) => q.eq("postId", postId))
      .collect();
  },
});
