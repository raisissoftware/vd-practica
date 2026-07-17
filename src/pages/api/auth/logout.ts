// src/pages/api/auth/logout.ts
import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ cookies }) => {
  // Ștergem cookie-ul corect, indiferent unde a fost setat
  cookies.delete("auth_token", { path: "/" });

  return new Response(JSON.stringify({ message: "Delogat cu succes" }), { 
    status: 200 
  });
};