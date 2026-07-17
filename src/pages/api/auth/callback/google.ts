// src/pages/api/auth/callback/google.ts
export const prerender = false;
import type { APIRoute } from 'astro';
import { prisma } from '../../../../lib/prisma';
import { SUPER_ADMIN_EMAIL } from '../../../../lib/permissions';

// Load environment variables manually for server-side routes
const getEnv = () => {
  // Try import.meta.env first (Astro's way)
  // Then fall back to process.env (Node.js way)
  return {
    clientId: import.meta.env.GOOGLE_CLIENT_ID || process.env.GOOGLE_CLIENT_ID || "",
    clientSecret: import.meta.env.GOOGLE_CLIENT_SECRET || process.env.GOOGLE_CLIENT_SECRET || "",
  };
};

export const GET: APIRoute = async ({ url, cookies }) => {
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const storedState = cookies.get("google_oauth_state")?.value;

  // 1. Validăm starea împotriva atacurilor cibernetice
  if (!code || !state || state !== storedState) {
    return new Response("Eroare de validare a sesiunii (CSRF).", { status: 400 });
  }

  try {
    console.log("=== GOOGLE CALLBACK START ===");
    console.log("Code:", code?.substring(0, 20) + "...");
    console.log("State valid:", state === storedState);
    
    // Get credentials
    const env = getEnv();
    const clientId = env.clientId;
    const clientSecret = env.clientSecret;
    
    console.log("\n=== ENVIRONMENT CHECK ===");
    console.log("GOOGLE_CLIENT_ID:", clientId ? `FOUND (${clientId.substring(0, 20)}...)` : "MISSING");
    console.log("GOOGLE_CLIENT_SECRET:", clientSecret ? `FOUND (${clientSecret.length} chars)` : "MISSING");
    
    if (!clientId || !clientSecret) {
      console.error("\n❌ ERROR: Missing Google credentials!");
      console.error("Please ensure your .env.local file in the root directory contains:");
      console.error("  GOOGLE_CLIENT_ID=...");
      console.error("  GOOGLE_CLIENT_SECRET=...");
      
      const errorHtml = `
        <html>
          <body style="font-family: sans-serif; padding: 20px;">
            <h1 style="color: red;">❌ Authentication Configuration Error</h1>
            <p><strong>Missing Google OAuth Credentials</strong></p>
            <p>Make sure your <code>.env.local</code> file contains:</p>
            <pre style="background: #f0f0f0; padding: 10px; border-radius: 5px;">
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
DATABASE_URL=file:./dev.db
            </pre>
            <p>Server will reload automatically when you add the credentials.</p>
            <p><a href="/">← Go back</a></p>
          </body>
        </html>
      `;
      return new Response(errorHtml, { 
        status: 500,
        headers: { 'Content-Type': 'text/html' }
      });
    }
    
    // 2. Schimbăm codul primit de la Google pe un Token de acces real
    console.log("\nExchanging code for token...");
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: "http://localhost:4321/api/auth/callback/google",
        grant_type: "authorization_code",
      }),
    });

    const tokens = await tokenResponse.json();
    console.log("Token response status:", tokenResponse.status);
    
    if (!tokens.access_token) {
      console.error("❌ ERROR: No access token from Google:", tokens.error, tokens.error_description);
      return new Response("Token exchange failed: " + JSON.stringify(tokens), { status: 500 });
    }
    
    console.log("✅ Token received successfully");
    
    // 3. Cu token-ul primit, cerem datele de profil ale utilizatorului (Nume, Email, ID)
    console.log("Fetching user info from Google...");
    const userResponse = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });
    
    const googleUser = await userResponse.json();
    console.log("User info response status:", userResponse.status);
    
    if (!googleUser.email) {
      console.error("❌ ERROR: No email in Google response:", googleUser);
      return new Response("No email in Google response", { status: 500 });
    }
    
    console.log("✅ Google user email:", googleUser.email);

    // 4. Căutăm dacă utilizatorul există deja în baza de date
    console.log("Checking if user exists in database...");
    let user = await prisma.user.findUnique({
      where: { email: googleUser.email },
      include: { role: true },
    });
    
    console.log("User found:", !!user);

    // 5. Determine the correct role for this email
    const isSuperAdmin = googleUser.email === SUPER_ADMIN_EMAIL;

    if (!user) {
      console.log("Creating new user account...");
      
      // Pick role based on email
      const roleName = isSuperAdmin ? "SUPER_ADMIN" : "USER";
      let assignedRole = await prisma.role.findUnique({ where: { name: roleName } });
      
      if (!assignedRole) {
        console.log(`${roleName} role not found, creating it...`);
        assignedRole = await prisma.role.create({ data: { name: roleName } });
      }

      user = await prisma.user.create({
        data: {
          email: googleUser.email,
          googleId: googleUser.sub,
          roleId: assignedRole.id,
          twoFactorEnabled: false
        },
        include: { role: true },
      });
      
      console.log("✅ New user created with ID:", user.id, "Role:", roleName);
    } else if (isSuperAdmin && user.role?.name !== "SUPER_ADMIN") {
      // Upgrade existing user to SUPER_ADMIN if they have the special email
      console.log("Upgrading user to SUPER_ADMIN...");
      let superAdminRole = await prisma.role.findUnique({ where: { name: "SUPER_ADMIN" } });
      if (!superAdminRole) {
        superAdminRole = await prisma.role.create({ data: { name: "SUPER_ADMIN" } });
      }
      user = await prisma.user.update({
        where: { id: user.id },
        data: { roleId: superAdminRole.id },
        include: { role: true },
      });
      console.log("✅ User upgraded to SUPER_ADMIN");
    }

    // 6. CONTROL MULTI-FACTOR: Dacă acest cont Google are deja 2FA activat local
    if (user.twoFactorEnabled) {
      console.log("User has 2FA enabled, redirecting to verification...");
      return Response.redirect(`http://localhost:4321/login/verify-2fa?userId=${user.id}`, 302);
    }

    // 7. Dacă nu are 2FA, emitem direct sesiunea de conectare în SQLite
    console.log("Creating session...");
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    const session = await prisma.session.create({
      data: {
        userId: user.id,
        expiresAt,
      },
    });
    
    console.log("✅ Session created:", session.id);

    // Handle Quiz Result Binding
    const lastResultId = cookies.get("last_result_id")?.value;
    if (lastResultId) {
      console.log("Found guest quiz result, binding to Google user...");
      const guestResult = await prisma.quizResult.findUnique({ where: { id: lastResultId } });
      if (guestResult && !guestResult.userId) {
        // Bind the new one (no deletion needed)
        await prisma.quizResult.update({ where: { id: lastResultId }, data: { userId: user.id } });
        console.log("✅ Quiz result successfully bound to Google user.");
      }
    }

    // MODIFICARE CRITICĂ AICI: secure este false pe localhost, altfel browserul refuză să-l memoreze!
    const isLocalhost = url.hostname === "localhost" || url.hostname === "127.0.0.1";

    cookies.set("auth_token", session.id, { 
      path: "/", 
      httpOnly: true, 
      secure: !isLocalhost,
      sameSite: "lax",
      expires: expiresAt
    });

    cookies.set("quiz_completed", "true", { 
      path: "/", 
      secure: !isLocalhost, 
      sameSite: "lax", 
      expires: expiresAt 
    });

    console.log("✅ ==========  GOOGLE CALLBACK SUCCESS ==========");
    console.log(`✅ User ${googleUser.email} logged in successfully`);
    console.log("✅ Redirecting to /...\n");
    
    return Response.redirect(new URL("/", url).toString(), 302);

  } catch (error) {
    console.error("\n❌ ==========  GOOGLE CALLBACK ERROR ==========");
    console.error("Error:", error instanceof Error ? error.message : String(error));
    if (error instanceof Error && error.stack) {
      console.error("Stack:", error.stack);
    }
    return new Response("Eroare internă: " + (error instanceof Error ? error.message : String(error)), { status: 500 });
  }
};