// src/pages/api/auth/login/google.ts
export const prerender = false;
import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ cookies }) => {
  // Citim direct prin managerul nativ Astro Meta
  const clientID = import.meta.env.PUBLIC_GOOGLE_CLIENT_ID;
  const redirectURI = "http://localhost:4321/api/auth/callback/google"; 

  // Verificăm dacă a reușit încărcarea
  if (!clientID) {
    return new Response(
      "Eroare critică: Identificatorul PUBLIC_GOOGLE_CLIENT_ID nu a putut fi citit din .env! Asigură-te că fișierul .env este poziționat în folderul rădăcină (ScrewFast-main) și că ai repornit serverul terminal.", 
      { status: 500 }
    );
  }

  const state = Math.random().toString(36).substring(2);
  cookies.set("google_oauth_state", state, { path: "/", httpOnly: true, maxAge: 600 });

  const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${clientID}` +
    `&redirect_uri=${encodeURIComponent(redirectURI)}` +
    `&response_type=code` +
    `&scope=${encodeURIComponent("openid email profile")}` +
    `&state=${state}`;

  return Response.redirect(googleAuthUrl, 302);
};