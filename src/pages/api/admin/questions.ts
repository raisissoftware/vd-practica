import type { APIRoute } from 'astro';
import { prisma } from '../../../lib/prisma';

export const PUT: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { id, text, module, options, isCustom } = body;

    if (!id || !text) {
      return new Response(JSON.stringify({ error: 'ID-ul și textul sunt obligatorii.' }), { status: 400 });
    }

    const updatedQuestion = await prisma.question.update({
      where: { id },
      data: {
        text,
        module,
        options,
        isCustom: isCustom !== undefined ? isCustom : undefined
      }
    });

    return new Response(JSON.stringify({ success: true, question: updatedQuestion }), { status: 200 });
  } catch (error: any) {
    console.error('Update Question Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};

export const DELETE: APIRoute = async ({ request }) => {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    if (!id) {
      return new Response(JSON.stringify({ error: 'ID-ul este obligatoriu.' }), { status: 400 });
    }

    await prisma.question.delete({
      where: { id }
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error: any) {
    console.error('Delete Question Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};
