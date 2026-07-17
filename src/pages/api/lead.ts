// src/pages/api/lead.ts
export const prerender = false; // Forțează rularea pe server (SSR) conform regulilor Astro v5

import type { APIRoute } from 'astro';
import { prisma } from '@/lib/prisma';

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const { name, email, company, message } = data;

    // Validare la nivel de server (Edge case: date lipsă din formular)
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: 'Numele, emailul și mesajul sunt obligatorii.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Salvare în PostgreSQL prin Prisma ORM cu statusul inițial NEW
    const newLead = await (prisma as any).lead.create({
      data: {
        name,
        email,
        company: company || null,
        message,
        status: 'NEW', // Aliniat cu cerințele din modulul Lead Management
      },
    });

    return new Response(
      JSON.stringify({ success: true, lead: newLead }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Eroare la salvarea lead-ului:', error);
    return new Response(
      JSON.stringify({ error: 'Eroare internă de server la salvarea datelor.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};