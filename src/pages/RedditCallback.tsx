import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAction } from "convex/react";
import { api } from "../../convex/_generated/api";

const RedditCallback: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("Processing Reddit connection...");
  const [error, setError] = useState<string | null>(null);

  const exchangeRedditCode = useAction(api.reddit.exchangeRedditCode);

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get("code");
      const state = searchParams.get("state");
      const storedState = localStorage.getItem("reddit_oauth_state");

      if (!code || !state) {
        setError("Missing OAuth code or state parameter.");
        setStatus("Failed to connect.");
        return;
      }

      if (state !== storedState) {
        setError("State mismatch. Possible CSRF attack.");
        setStatus("Failed to connect.");
        return;
      }

      try {
        await exchangeRedditCode({ code, state, redirectUri: import.meta.env.VITE_REDDIT_REDIRECT_URI });
        setStatus("Reddit account connected successfully!");
        localStorage.removeItem("reddit_oauth_state");
        navigate("/");
      } catch (err: any) {
        console.error("Failed to exchange Reddit code:", err);
        setError(err.message || "Failed to exchange code for tokens.");
        setStatus("Failed to connect.");
      }
    };

    handleCallback();
  }, [exchangeRedditCode, navigate, searchParams]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Connecting to Reddit</h1>
      {error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <p>{status}</p>
      )}
    </div>
  );
};

export default RedditCallback;
