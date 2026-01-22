import React, { useState, useEffect } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const SocialAccountConnection: React.FC = () => {
  const { toast } = useToast();
  const [provider, setProvider] = useState<string>("reddit");
  const [clientId, setClientId] = useState<string>("");
  const [clientSecret, setClientSecret] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isConnectingOAuth, setIsConnectingOAuth] = useState<boolean>(false);

  const getRedditAuthUrl = useMutation(api.reddit.getRedditAuthUrl);
  const getTwitterAuthUrl = useMutation(api.twitter.getTwitterAuthUrl);
  const createOrUpdateCredentials = useMutation(api.socialAccounts.createOrUpdateSocialAccountCredentials);
  const existingCredentials = useQuery(api.socialAccounts.getSocialAccountCredentials, { provider });

  useEffect(() => {
    if (existingCredentials) {
      setClientId(existingCredentials.clientId || "");
      setClientSecret(existingCredentials.clientSecret || "");
    } else {
      setClientId("");
      setClientSecret("");
    }
  }, [existingCredentials, provider]);

  const handleSaveCredentials = async () => {
    setIsSubmitting(true);
    try {
      if (!clientId || !clientSecret) {
        toast({
          title: "Missing credentials",
          description: "Please provide both Client ID and Client Secret.",
          variant: "destructive",
        });
        return;
      }
      await createOrUpdateCredentials({ provider, clientId, clientSecret });
      toast({
        title: "Credentials saved",
        description: "Your application credentials have been saved.",
      });
    } catch (error: any) {
      toast({
        title: "Error saving credentials",
        description: error.message || "Failed to save credentials.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConnectOAuth = async () => {
    setIsConnectingOAuth(true);
    try {
      if (
        clientId !== (existingCredentials?.clientId || "") ||
        clientSecret !== (existingCredentials?.clientSecret || "")
      ) {
        await createOrUpdateCredentials({ provider, clientId, clientSecret });
        toast({
            title: "Credentials saved",
            description: "Your application credentials have been saved.",
        });
      }

      if (provider === "reddit") {
        const { authUrl, state } = await getRedditAuthUrl();
        localStorage.setItem("oauth_state", state);
        window.location.href = authUrl;
      } else if (provider === "twitter") {
        const { authUrl, state, codeChallenge } = await getTwitterAuthUrl();
        localStorage.setItem("oauth_state", state);
        localStorage.setItem("oauth_code_verifier", codeChallenge);
        window.location.href = authUrl;
      }
    } catch (error: any) {
      toast({
        title: "OAuth Connection Error",
        description: error.message || "Failed to initiate OAuth connection.",
        variant: "destructive",
      });
    } finally {
      setIsConnectingOAuth(false);
    }
  };

  return (
    <Card className="p-6">
      <CardHeader>
        <CardTitle>Connect Social Accounts</CardTitle>
        <CardDescription>
          Provide your social media application credentials and connect your account.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="provider-select">Platform</Label>
          <Select value={provider} onValueChange={setProvider}>
            <SelectTrigger id="provider-select" className="w-[180px]">
              <SelectValue placeholder="Select a platform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="reddit">Reddit</SelectItem>
              <SelectItem value="twitter">Twitter</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="client-id">Client ID</Label>
          <Input
            id="client-id"
            type="text"
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            placeholder="Your social media app Client ID"
            disabled={isSubmitting || isConnectingOAuth}
          />
        </div>
        <div>
          <Label htmlFor="client-secret">Client Secret</Label>
          <Input
            id="client-secret"
            type="password"
            value={clientSecret}
            onChange={(e) => setClientSecret(e.target.value)}
            placeholder="Your social media app Client Secret"
            disabled={isSubmitting || isConnectingOAuth}
          />
        </div>
        {existingCredentials?.hasTokens && (
            <p className="text-sm text-green-600">Account already connected!</p>
        )}
        <div className="flex gap-2">
          <Button onClick={handleSaveCredentials} disabled={isSubmitting || isConnectingOAuth}>
            {isSubmitting ? "Saving..." : "Save Credentials"}
          </Button>
          <Button onClick={handleConnectOAuth} disabled={isConnectingOAuth || !clientId || !clientSecret}>
            {isConnectingOAuth ? "Connecting..." : "Connect Account (OAuth)"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SocialAccountConnection;
