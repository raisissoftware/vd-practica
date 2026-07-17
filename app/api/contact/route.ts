import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, source, responses } = body;

    // Validation
    if (!email) {
      return new Response("Emailul este obligatoriu.", { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response("Adresa de email nu este validă.", { status: 400 });
    }

    // Save lead without questionnaire association
    const lead = await prisma.lead.create({
      data: {
        name: name || "Anonim",
        email,
        phone: phone || null,
        source: source || "homepage_contact",
        companyName: responses?.company || null,
        industry: responses?.industry || null,
      },
    });

    return NextResponse.json({ success: true, leadId: lead.id });
  } catch (error) {
    console.error("[CONTACT_POST_ERROR]", error);
    return new Response("A apărut o eroare la trimiterea mesajului.", { status: 500 });
  }
}
