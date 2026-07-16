import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// POST: Capture lead contact info from homepage lead-capture form
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, source, responses } = body;

    // Validation
    if (!email) {
      return NextResponse.json(
        { error: "Emailul este obligatoriu." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Adresa de email nu este validă." },
        { status: 400 }
      );
    }

    // Save lead to database (without questionnaire association)
    const lead = await prisma.lead.create({
      data: {
        name: name || "",
        email,
        phone: phone || null,
        source: source || "homepage_lead_form",
        // No questionnaireId - this is a direct contact lead
      },
    });

    return NextResponse.json({
      success: true,
      leadId: lead.id,
      message: "Mesajul a fost trimis cu succes!",
    });
  } catch (error) {
    console.error("[CONTACT_POST_ERROR]", error);
    return NextResponse.json(
      { error: "A apărut o eroare la trimiterea mesajului." },
      { status: 500 }
    );
  }
}
