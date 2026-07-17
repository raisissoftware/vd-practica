// src/lib/envConfig.ts
// Helper to safely access environment variables in server routes

export function getGoogleCredentials() {
  // For server-side routes, use process.env directly
  const clientId = process.env.GOOGLE_CLIENT_ID || process.env.PUBLIC_GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!clientId) {
    throw new Error("GOOGLE_CLIENT_ID not found in environment variables");
  }

  if (!clientSecret) {
    throw new Error("GOOGLE_CLIENT_SECRET not found in environment variables");
  }

  return { clientId, clientSecret };
}
