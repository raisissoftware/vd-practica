// src/pages/api/add-question.ts
export const prerender = false;

import type { APIRoute } from 'astro';
import { prisma } from '../../lib/prisma';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const sessionToken = cookies.get("auth_token")?.value;
    let userSession = null;

    if (sessionToken) {
      userSession = await prisma.session.findUnique({
        where: { id: sessionToken },
        include: { user: true }
      });
    }

    const { questionnaireId, text, options } = await request.json();

    if (!questionnaireId || !text || !options || options.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Date incomplete. Textul și opțiunile sunt obligatorii.' }),
        { status: 400 }
      );
    }

    const newQuestion = await prisma.question.create({
      data: {
        questionnaireId,
        text,
        options,
        type: 'SINGLE_CHOICE',
        isCustom: true,
        createdByUserId: userSession?.user?.id || null,
      },
    });

    return new Response(JSON.stringify({ success: true, question: newQuestion }), { status: 200 });
  } catch (error: any) {
    console.error('Add Question Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};