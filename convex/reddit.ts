import { action, internalMutation, internalQuery } from "./_generated/server";
import type { ActionCtx } from "./_generated/server";
import type { Id } from "./_generated/dataModel";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import { decrypt, encrypt } from "./lib/crypto";

const REDDIT_AUTH_URL = "https://www.reddit.com/api/v1/authorize";
const REDDIT_TOKEN_URL = "https://www.reddit.com/api/v1/access_token";
const REDDIT_POST_URL = "https://oauth.reddit.com/api/submit";
const SCOPE = "identity submit read";
const DURATION = "permanent";

async function refreshRedditToken(ctx: ActionCtx, socialAccountId: Id<"social_accounts">, refreshToken: string, clientId: string, clientSecret: string) {
  const params = new URLSearchParams();
  params.append("grant_type", "refresh_token");
  params.append("refresh_token", refreshToken);

  const response = await fetch(REDDIT_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}`,
    },
    body: params.toString(),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to refresh token: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  const newAccessToken = data.access_token;
  const newRefreshToken = data.refresh_token || refreshToken;
  const expiresIn = data.expires_in;

  if (!newAccessToken || !expiresIn) {
    throw new Error("Missing new tokens from Reddit refresh response");
  }

  const expiresAt = Date.now() + expiresIn * 1000;

  await ctx.runMutation(internal.socialAccounts.updateSocialAccountTokens, {
    socialAccountId,
    refreshToken: await encrypt(newRefreshToken),
    accessToken: await encrypt(newAccessToken),
    expiresAt,
  });

  return { accessToken: newAccessToken, refreshToken: newRefreshToken, expiresAt };
}

export const getRedditAuthUrl = action({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const socialAccountCredentials = await ctx.runQuery(internal.socialAccounts.getSocialAccountCredentials, {
        provider: "reddit",
    });

    if (!socialAccountCredentials || !socialAccountCredentials.clientId) {
        throw new Error("Reddit client ID not found. Please connect your Reddit app credentials.");
    }
    const clientId = socialAccountCredentials.clientId;
    const redirectUri = process.env.VITE_REDDIT_REDIRECT_URI;

    if (!redirectUri) {
      throw new Error("Missing VITE_REDDIT_REDIRECT_URI environment variable.");
    }

    const state = crypto.randomUUID();

    await ctx.runMutation(internal.utils.storeOAuthState, {
      userId: identity.subject as Id<"users">,
      provider: "reddit",
      state,
    });

    const authUrl = new URL(REDDIT_AUTH_URL);
    authUrl.searchParams.append("client_id", clientId);
    authUrl.searchParams.append("response_type", "code");
    authUrl.searchParams.append("state", state);
    authUrl.searchParams.append("redirect_uri", redirectUri);
    authUrl.searchParams.append("duration", DURATION);
    authUrl.searchParams.append("scope", SCOPE);

    return { authUrl: authUrl.toString(), state };
  },
});

export const exchangeRedditCode = action({
  args: {
    code: v.string(),
    state: v.string(),
    redirectUri: v.string(),
  },
  handler: async (ctx, { code, state, redirectUri }) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Not authenticated");
    }

    const storedState = await ctx.runQuery(internal.utils.getOAuthState, {
      userId: identity.subject as Id<"users">,
      provider: "reddit",
    });

    if (!storedState || storedState.state !== state) {
      throw new Error("Invalid or mismatched state parameter. Possible CSRF attack.");
    }

    await ctx.runMutation(internal.utils.deleteOAuthState, { id: storedState._id });

    const socialAccountCredentials = await ctx.runQuery(internal.socialAccounts.getSocialAccountCredentials, {
        provider: "reddit",
    });

    if (!socialAccountCredentials || !socialAccountCredentials.clientId || !socialAccountCredentials.clientSecret) {
        throw new Error("Reddit client ID or secret not found. Please connect your Reddit app credentials.");
    }
    const clientId = socialAccountCredentials.clientId;
    const clientSecret = socialAccountCredentials.clientSecret;

    const params = new URLSearchParams();
    params.append("grant_type", "authorization_code");
    params.append("code", code);
    params.append("redirect_uri", redirectUri);

    const response = await fetch(REDDIT_TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}`,
      },
      body: params.toString(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to exchange code: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const accessToken = data.access_token;
    const refreshToken = data.refresh_token;
    const expiresIn = data.expires_in;

    if (!accessToken || !refreshToken || !expiresIn) {
      throw new Error("Missing tokens from Reddit response");
    }

    const expiresAt = Date.now() + expiresIn * 1000;

    await ctx.runMutation(internal.socialAccounts.createSocialAccount, {
      userId: identity.subject as Id<"users">,
      provider: "reddit",
      accessToken: accessToken,
      refreshToken: refreshToken,
      expiresAt,
    });
  },
});

export const publishToReddit = action({
  args: {
    postId: v.id("posts"),
    postTargetId: v.id("post_targets"),
  },
  handler: async (ctx, { postId, postTargetId }) => {
    const post = await ctx.runQuery(internal.posts.getPost, { postId });
    const postTarget = await ctx.runQuery(internal.posts.getPostTarget, { postTargetId });

    if (!post || !postTarget) {
      throw new Error("Post or PostTarget not found.");
    }

    const socialAccount = await ctx.runQuery(internal.socialAccounts.getSocialAccount, {
      userId: post.userId,
      provider: "reddit",
    });

    if (!socialAccount || socialAccount.userId !== post.userId) {
      throw new Error("Reddit social account not found or does not belong to the post's user.");
    }

    if (!socialAccount.clientId || !socialAccount.clientSecret) {
        throw new Error("Reddit client ID or secret not found for this social account.");
    }
    const clientId = await decrypt(socialAccount.clientId);
    const clientSecret = await decrypt(socialAccount.clientSecret);

    let accessToken = await decrypt(socialAccount.accessToken);
    let refreshToken = await decrypt(socialAccount.refreshToken);
    let expiresAt = socialAccount.expiresAt;

    if (expiresAt < Date.now() + 60 * 1000) {
      const refreshedTokens = await refreshRedditToken(ctx, socialAccount._id, refreshToken, clientId, clientSecret);
      accessToken = refreshedTokens.accessToken;
      refreshToken = refreshedTokens.refreshToken;
      expiresAt = refreshedTokens.expiresAt;
    }

    const formData = new URLSearchParams();
    formData.append("sr", "convex");
    formData.append("kind", "self");
    formData.append("title", post.content.substring(0, 250));
    formData.append("text", post.content);

    const redditResponse = await fetch(REDDIT_POST_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${accessToken}`,
        "User-Agent": "ConvexSocialPoster/1.0 (by your_reddit_username)",
      },
      body: formData.toString(),
    });

    let externalPostId: string | undefined;
    let status: "success" | "failed" = "failed";

    if (redditResponse.ok) {
      const redditData = await redditResponse.json();
      if (redditData?.json?.data?.things && redditData.json.data.things.length > 0) {
        externalPostId = redditData.json.data.things[0].data.id;
        status = "success";
      } else {
        console.error("Reddit submission successful but no post ID found in response:", redditData);
        status = "failed";
      }
    } else {
      const errorText = await redditResponse.text();
      console.error("Failed to post to Reddit:", redditResponse.status, errorText);
      status = "failed";
    }

    await ctx.runMutation(internal.posts.updatePostTargetStatus, {
      postTargetId,
      status,
      externalPostId,
    });

    if (status === "failed") {
      throw new Error("Failed to publish post to Reddit.");
    }
  },
});
