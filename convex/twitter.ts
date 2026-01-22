import { action, internalMutation, internalQuery } from "./_generated/server";
import type { ActionCtx } from "./_generated/server";
import type { Id } from "./_generated/dataModel";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import { decrypt, encrypt } from "./lib/crypto";

const TWITTER_AUTH_URL = "https://twitter.com/i/oauth2/authorize";
const TWITTER_TOKEN_URL = "https://api.twitter.com/2/oauth2/token";
const TWITTER_TWEET_URL = "https://api.twitter.com/2/tweets";
const SCOPE = "tweet.read tweet.write users.read offline.access";

async function refreshTwitterToken(ctx: ActionCtx, socialAccountId: Id<"social_accounts">, refreshToken: string, clientId: string, clientSecret: string) {
    const params = new URLSearchParams();
    params.append("grant_type", "refresh_token");
    params.append("refresh_token", refreshToken);
    params.append("client_id", clientId);

    const response = await fetch(TWITTER_TOKEN_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "Authorization": `Basic ${btoa(`${clientId}:${clientSecret}`)}`,
        },
        body: params.toString(),
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to refresh Twitter token: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const newAccessToken = data.access_token;
    const newRefreshToken = data.refresh_token || refreshToken;
    const expiresIn = data.expires_in;

    if (!newAccessToken || !expiresIn) {
        throw new Error("Missing new tokens from Twitter refresh response");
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

export const getTwitterAuthUrl = action({
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            throw new Error("Not authenticated");
        }

        const socialAccountCredentials = await ctx.runQuery(internal.socialAccounts.getSocialAccountCredentials, {
            provider: "twitter",
        });

        if (!socialAccountCredentials || !socialAccountCredentials.clientId) {
            throw new Error("Twitter client ID not found. Please connect your Twitter app credentials.");
        }
        const clientId = socialAccountCredentials.clientId;
        const redirectUri = process.env.VITE_TWITTER_REDIRECT_URI;

        if (!redirectUri) {
            throw new Error("Missing VITE_TWITTER_REDIRECT_URI environment variable.");
        }

        const state = crypto.randomUUID();
        const code_challenge = crypto.randomUUID();
        const code_challenge_method = "plain";

        await ctx.runMutation(internal.utils.storeOAuthState, {
            userId: identity.subject as Id<"users">,
            provider: "twitter",
            state,
            codeChallenge: code_challenge,
            codeChallengeMethod: code_challenge_method,
        });

        const authUrl = new URL(TWITTER_AUTH_URL);
        authUrl.searchParams.append("response_type", "code");
        authUrl.searchParams.append("client_id", clientId);
        authUrl.searchParams.append("redirect_uri", redirectUri);
        authUrl.searchParams.append("scope", SCOPE);
        authUrl.searchParams.append("state", state);
        authUrl.searchParams.append("code_challenge", code_challenge);
        authUrl.searchParams.append("code_challenge_method", code_challenge_method);

        return { authUrl: authUrl.toString() };
    },
});

export const exchangeTwitterCode = action({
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
            provider: "twitter",
        });

        if (!storedState || storedState.state !== state || !storedState.codeChallenge || !storedState.codeChallengeMethod) {
            throw new Error("Invalid or mismatched state/PKCE parameters. Possible CSRF attack.");
        }

        await ctx.runMutation(internal.utils.deleteOAuthState, { id: storedState._id });

        const socialAccountCredentials = await ctx.runQuery(internal.socialAccounts.getSocialAccountCredentials, {
            provider: "twitter",
        });

        if (!socialAccountCredentials || !socialAccountCredentials.clientId || !socialAccountCredentials.clientSecret) {
            throw new Error("Twitter client ID or secret not found. Please connect your Twitter app credentials.");
        }
        const clientId = socialAccountCredentials.clientId;
        const clientSecret = socialAccountCredentials.clientSecret;

        const params = new URLSearchParams();
        params.append("code", code);
        params.append("grant_type", "authorization_code");
        params.append("client_id", clientId);
        params.append("redirect_uri", redirectUri);
        params.append("code_verifier", storedState.codeChallenge);

        const response = await fetch(TWITTER_TOKEN_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization": `Basic ${btoa(`${clientId}:${clientSecret}`)}`,
            },
            body: params.toString(),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to exchange Twitter code: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        const accessToken = data.access_token;
        const refreshToken = data.refresh_token;
        const expiresIn = data.expires_in;

        if (!accessToken || !refreshToken || !expiresIn) {
            throw new Error("Missing tokens from Twitter response");
        }

        const expiresAt = Date.now() + expiresIn * 1000;

        await ctx.runMutation(internal.socialAccounts.createSocialAccount, {
            userId: identity.subject as Id<"users">,
            provider: "twitter",
            accessToken: accessToken,
            refreshToken: refreshToken,
            expiresAt,
        });
    },
});

export const publishToTwitter = action({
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
        provider: "twitter",
      });

      if (!socialAccount || socialAccount.userId !== post.userId) {
        throw new Error("Twitter social account not found or does not belong to the post's user.");
      }

      if (!socialAccount.clientId || !socialAccount.clientSecret) {
          throw new Error("Twitter client ID or secret not found for this social account.");
      }
      const clientId = await decrypt(socialAccount.clientId);
      const clientSecret = await decrypt(socialAccount.clientSecret);

      let accessToken = await decrypt(socialAccount.accessToken);
      let refreshToken = await decrypt(socialAccount.refreshToken);
      let expiresAt = socialAccount.expiresAt;

      if (expiresAt < Date.now() + 60 * 1000) {
        const refreshedTokens = await refreshTwitterToken(ctx, socialAccount._id, refreshToken, clientId, clientSecret);
        accessToken = refreshedTokens.accessToken;
        refreshToken = refreshedTokens.refreshToken;
        expiresAt = refreshedTokens.expiresAt;
      }

      const tweetContent = post.content;
      if (tweetContent.length > 280) {
        throw new Error("Tweet content exceeds 280 character limit.");
      }

      const twitterResponse = await fetch(TWITTER_TWEET_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          "text": tweetContent,
        }),
      });

      let externalPostId: string | undefined;
      let status: "success" | "failed" = "failed";

      if (twitterResponse.ok) {
        const twitterData = await twitterResponse.json();
        if (twitterData?.data?.id) {
          externalPostId = twitterData.data.id;
          status = "success";
        } else {
          console.error("Twitter submission successful but no tweet ID found in response:", twitterData);
          status = "failed";
        }
      } else {
        const errorText = await twitterResponse.text();
        console.error("Failed to post to Twitter:", twitterResponse.status, errorText);
        status = "failed";
      }

      await ctx.runMutation(internal.posts.updatePostTargetStatus, {
        postTargetId,
        status,
        externalPostId,
      });

      if (status === "failed") {
        throw new Error("Failed to publish post to Twitter.");
      }
    },
  });