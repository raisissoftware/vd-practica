export const prerender = false;

import type { APIRoute } from 'astro';
import { prisma } from '@/lib/prisma';

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const { questionnaireId, text, options } = data;

    if (!questionnaireId || !text || !options) {
      return new Response(JSON.stringify({ error: 'Câmpuri incomplete.' }), { status: 400 });
    }

    const newQuestion = await prisma.question.create({
      data: {
        questionnaireId,
        text,
        type: "SINGLE_CHOICE",
        options,
      }
    });

    return new Response(JSON.stringify({ success: true, question: newQuestion }), { status: 201 });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Eroare de server.' }), { status: 500 });
  }
};