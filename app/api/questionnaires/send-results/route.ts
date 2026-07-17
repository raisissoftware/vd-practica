import { NextResponse } from "next/server";
import { resend } from "@/lib/email";
import { env } from "@/env.mjs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, report, title } = body;

    if (!email || !report) {
      return NextResponse.json(
        { error: "Email and report data are required." },
        { status: 400 }
      );
    }

    // In development or if Resend is not properly configured, simulate success
    if (env.RESEND_API_KEY === "dev-resend-key" || !env.RESEND_API_KEY || process.env.NODE_ENV === "development") {
      console.log(`[DEV MODE] Bypassing Resend. Mock email sent to ${email} for report ${title}`);
      return NextResponse.json({ success: true, message: "Mock email sent" });
    }

    // Generate HTML for recommendations
    const recommendationsHtml = report.recommendations
      .map(
        (rec: string, idx: number) =>
          `<li style="margin-bottom: 10px;"><strong>${idx + 1}.</strong> ${rec}</li>`
      )
      .join("");

    // Generate HTML for dimensions (if any)
    let dimensionsHtml = "";
    if (report.dimensionScores && Object.keys(report.dimensionScores).length > 0) {
      dimensionsHtml = `
        <h3 style="color: #3B352F; margin-top: 24px;">Scoruri pe Dimensiuni:</h3>
        <ul style="list-style-type: none; padding: 0;">
          ${Object.entries(report.dimensionScores)
            .map(
              ([key, val]) =>
                `<li style="margin-bottom: 8px;"><strong>${key}:</strong> ${val}%</li>`
            )
            .join("")}
        </ul>
      `;
    }

    const htmlContent = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #3B352F; line-height: 1.6;">
        <h2 style="color: #F7B44A;">Rezultatele tale pentru: ${title}</h2>
        <p>Salut,</p>
        <p>Iată o copie a raportului tău generat în urma completării chestionarului.</p>
        
        <div style="background-color: #FFF9F1; padding: 24px; border-radius: 12px; margin: 24px 0; border: 1px solid #F1E8DA;">
          <div style="text-align: center; margin-bottom: 16px;">
            <h1 style="font-size: 48px; margin: 0; color: #7FA34A;">${report.score}%</h1>
            <p style="margin: 0; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; font-size: 12px; color: #6C665F;">Scor Maturitate</p>
          </div>
          <h3 style="text-align: center; color: #3B352F; margin-top: 0;">${report.level}</h3>
          
          <h4 style="margin-bottom: 8px;">${report.title}</h4>
          <p style="font-size: 14px; color: #6C665F; margin-top: 0;">${report.description}</p>
        </div>

        ${dimensionsHtml}

        <h3 style="color: #3B352F; margin-top: 24px;">Recomandări Personalizate:</h3>
        <ul style="padding-left: 0; list-style-position: inside;">
          ${recommendationsHtml}
        </ul>

        <hr style="border: 0; border-top: 1px solid #F1E8DA; margin: 32px 0;" />
        <p style="font-size: 12px; color: #6C665F; text-align: center;">
          Acesta este un mesaj automat trimis de platforma VreauDigitalizare.
        </p>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: env.EMAIL_FROM || "onboarding@resend.dev",
      to: process.env.NODE_ENV === "development" ? "delivered@resend.dev" : email,
      subject: `Raportul tău: ${title}`,
      html: htmlContent,
    });

    if (error) {
      console.warn("Resend email warning:", error.message);
      if (process.env.NODE_ENV !== "development") {
        throw new Error(error.message);
      }
    }

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error("Error sending results email:", error);
    return NextResponse.json(
      { error: "Failed to send email." },
      { status: 500 }
    );
  }
}
