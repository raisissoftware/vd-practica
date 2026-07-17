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

    if (password.length < 8) {
      return new Response("Password must be at least 8 characters long", { status: 400 });
    }

    const isEmail = emailOrPhone.includes("@");
    let email = isEmail ? emailOrPhone : null;
    let phone = !isEmail ? emailOrPhone : null;
    
    if (!isEmail) {
      // Create a dummy email for phone-only users since schema requires email
      email = `${phone}@placeholder.vreaudigital.local`;
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: email as string },
          phone ? { phone: phone } : { email: "impossible" } // Dummy condition if phone is null
        ]
      }
    });

    if (existingUser) {
      return new Response("A user with this email or phone already exists", { status: 409 });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    let userRole = await prisma.role.findUnique({ where: { name: "USER" } });
    if (!userRole) {
      userRole = await prisma.role.create({ data: { name: "USER" } });
    }

    const newUser = await prisma.user.create({
      data: {
        email: email as string,
        phone: phone,
        passwordHash,
        roleId: userRole.id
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
        // No need to delete existing since this is a brand new user
        await prisma.quizResult.update({ where: { id: lastResultId }, data: { userId: newUser.id } });
      }
    }

    return new Response("User registered successfully", { status: 200 });
  } catch (error) {
    console.error("Registration error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
};
