import { constructMetadata } from "@/lib/utils";
import { BookingClient } from "@/components/booking/booking-client";
import { CalendarDays, Clock, Video, ShieldCheck } from "lucide-react";

export const metadata = constructMetadata({
  title: "Programează o Consultanță Gratuită | VD. Nexus Flow",
  description:
    "Rezervă un apel gratuit de 30 de minute cu unul dintre consultanții noștri. Identificăm împreună procesele din compania ta care pot fi digitalizate și automatizate.",
});

const benefits = [
  { icon: Clock, text: "30 de minute, 100% gratuit" },
  { icon: Video, text: "Online – Google Meet / Zoom" },
  { icon: ShieldCheck, text: "Fără obligații, fără presiune" },
  { icon: CalendarDays, text: "Confirmare rapidă prin email" },
];

export default function ProgramarePage() {
  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(160deg, #f0fdfa 0%, #fff1f2 40%, #faf5ff 70%, #ecfeff 100%)",
      }}
    >
      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-16">
        {/* Ambient blobs */}
        <div
          className="pointer-events-none absolute -top-32 right-[-10%] h-[500px] w-[500px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(6,182,212,0.35), transparent)",
          }}
        />
        <div
          className="pointer-events-none absolute bottom-[-10%] left-[-5%] h-[400px] w-[400px] rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(244,63,94,0.30), transparent)",
          }}
        />

        <div className="relative mx-auto max-w-4xl px-6 text-center md:px-8">
          {/* Badge */}
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest"
            style={{
              background: "rgba(6,182,212,0.08)",
              border: "1px solid rgba(6,182,212,0.22)",
              color: "#0891b2",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            <CalendarDays className="size-3" />
            Rezervă un Apel Gratuit
          </div>

          <h1
            className="mb-6 text-4xl font-black leading-[1.05] text-slate-900 sm:text-5xl md:text-6xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Programează o{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #06b6d4 0%, #f43f5e 60%, #8b5cf6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              consultanță gratuită
            </span>
          </h1>

          <p
            className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-500 md:text-xl"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Alege data și ora care ți se potrivesc. Un consultant specializat va
            analiza procesele companiei tale și îți va oferi un plan concret de
            digitalizare.
          </p>

          {/* Benefit pills */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {benefits.map(({ icon: Icon, text }) => (
              <span
                key={text}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-600"
                style={{
                  background: "rgba(255,255,255,0.75)",
                  border: "1px solid rgba(6,182,212,0.18)",
                  backdropFilter: "blur(12px)",
                  fontFamily: "'Outfit', sans-serif",
                }}
              >
                <Icon className="size-4 text-rose-500" />
                {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Booking Widget ── */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <BookingClient />
        </div>
      </section>
    </div>
  );
}
