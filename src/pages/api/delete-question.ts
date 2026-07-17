// src/pages/api/delete-question.ts
export const prerender = false;

import type { APIRoute } from 'astro';
import { prisma } from '../../lib/prisma';
import { isSuperAdminRole } from '../../lib/permissions';

export const POST: APIRoute = async ({ request, cookies }) => {
  try {
    const { questionId } = await request.json();

    // 1. Verify SUPER_ADMIN status or OWNER status
    const sessionToken = cookies.get("auth_token")?.value;
    
    if (!sessionToken) {
        return new Response(JSON.stringify({ error: 'Neautorizat' }), { status: 401 });
    }

    const userSession = await prisma.session.findUnique({
      where: { id: sessionToken },
      include: { user: { include: { role: true } } }
    });

    if (!userSession) {
        return new Response(JSON.stringify({ error: 'Sesiune invalidă' }), { status: 401 });
    }

    const question = await prisma.question.findUnique({ where: { id: questionId } });
    if (!question) {
        return new Response(JSON.stringify({ error: 'Întrebarea nu există' }), { status: 404 });
    }

    const isSuperAdmin = isSuperAdminRole(userSession.user.role.name);
    const isOwner = question.createdByUserId === userSession.user.id;

    if (!isSuperAdmin && !isOwner) {
        return new Response(JSON.stringify({ error: 'Nu ai permisiunea de a șterge această întrebare.' }), { status: 403 });
    }

    // 2. Delete the question
    await prisma.question.delete({
      where: { id: questionId }
    });

    return new Response(JSON.stringify({ 
      success: true, 
      message: 'Întrebarea a fost ștearsă.' 
    }), { status: 200 });

  } catch (error: any) {
    console.error('Delete Question Error:', error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};
