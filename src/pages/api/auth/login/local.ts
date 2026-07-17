import type { APIRoute } from "astro";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.formData();
    const emailOrPhone = data.get("email")?.toString().trim();
    const password = data.get("password")?.toString();

    if (!emailOrPhone || !password) {
      return new Response("Email/Phone and password are required", { status: 400 });
    }

    const isEmail = emailOrPhone.includes("@");
    const email = isEmail ? emailOrPhone : null;
    const phone = !isEmail ? emailOrPhone : null;

    // Find the user
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          email ? { email: email } : { email: "impossible" },
          phone ? { phone: phone } : { email: "impossible" }
        ]
      }
    });

    if (!user || !user.passwordHash) {
      return new Response("Invalid email/phone or password", { status: 401 });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    
    if (!isPasswordValid) {
      return new Response("Invalid email/phone or password", { status: 401 });
    }

    // Create session
    const sessionToken = crypto.randomUUID();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30); // 30 days session

    await prisma.session.create({
      data: {
        id: sessionToken,
        userId: user.id,
        expiresAt
      }
    });

    // Handle Quiz Result Binding
    const cookieHeader = request.headers.get("cookie");
    let lastResultId = null;
    if (cookieHeader) {
      const match = cookieHeader.match(/last_result_id=([^;]+)/);
      if (match) lastResultId = match[1];
    }

    if (lastResultId) {
      const guestResult = await prisma.quizResult.findUnique({ where: { id: lastResultId } });
      if (guestResult && !guestResult.userId) {
        // Bind the new one (no deletion needed now)
        await prisma.quizResult.update({ where: { id: lastResultId }, data: { userId: user.id } });
      }
    }

    // Set cookie
    const headers = new Headers();
    headers.append(
      "Set-Cookie",
      `auth_token=${sessionToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 30}`
    );

    return new Response("Login successful", { 
      status: 200,
      headers
    });
  } catch (error) {
    console.error("Login error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
};
