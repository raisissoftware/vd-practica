import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, company, industry, message, source } = body;

    if (!name || !email || !company) {
      return new Response("Numele, emailul și compania sunt obligatorii.", { status: 400 });
    }

    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        phone: phone || null,
        companyName: company,
        industry: industry || null,
        source: source || "homepage_lead_form",
        hrAnswers: message ? { message } : undefined, // store message in hrAnswers for now or another json field
        status: "NEW"
      }
    });

    return NextResponse.json({ success: true, leadId: lead.id });
  } catch (error) {
    console.error("[CONTACT_POST_ERROR]", error);
    return new Response("A apărut o eroare la salvarea lead-ului.", { status: 500 });
  }
}
