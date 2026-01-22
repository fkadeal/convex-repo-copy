import { AuthConfig } from "convex/server";

const authConfig: AuthConfig = {
  providers: [
    {
      domain: process.env.CLERK_ISSUER_URL!,
      applicationID: "clerk",
    },
  ],
};

export default authConfig;
