import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAction } from "convex/react";
import { api } from "../../convex/_generated/api";

const TwitterCallback: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("Processing Twitter connection...");
  const [error, setError] = useState<string | null>(null);

  const exchangeTwitterCode = useAction(api.twitter.exchangeTwitterCode);

  useEffect(() => {
    const handleCallback = async () => {
      const code = searchParams.get("code");
      const state = searchParams.get("state");
      const storedState = localStorage.getItem("oauth_state"); // Generic key
      const storedCodeVerifier = localStorage.getItem("oauth_code_verifier"); // For PKCE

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

      if (!storedCodeVerifier) {
        setError("Missing code verifier. PKCE flow incomplete.");
        setStatus("Failed to connect.");
        return;
      }

      try {
        await exchangeTwitterCode({
          code,
          state,
          redirectUri: process.env.VITE_TWITTER_REDIRECT_URI!,
        });
        setStatus("Twitter account connected successfully!");
        localStorage.removeItem("oauth_state"); // Clean up state
        localStorage.removeItem("oauth_code_verifier"); // Clean up code verifier
        navigate("/"); // Redirect to home page or a success page
      } catch (err: any) {
        console.error("Failed to exchange Twitter code:", err);
        setError(err.message || "Failed to exchange code for tokens.");
        setStatus("Failed to connect.");
      }
    };

    handleCallback();
  }, [exchangeTwitterCode, navigate, searchParams]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Connecting to Twitter</h1>
      {error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <p>{status}</p>
      )}
    </div>
  );
};

export default TwitterCallback;
