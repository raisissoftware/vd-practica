import { Metadata } from "next";
import { BookingClient } from "@/components/booking/booking-client";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Programare Apel | vreaudigitalizare.eu",
  description: "Dorești să îți digitalizezi compania? Rezervă un apel de consultanță strategică gratuită sau trimite-ne un mesaj rapid.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-[#FFF9F1] py-16">
      {/* Background visual accents */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-[600px] w-[600px] rounded-full bg-[#F7B44A]/8 blur-3xl" />
        <div className="absolute top-60 right-1/4 h-[400px] w-[400px] rounded-full bg-[#94B95C]/6 blur-3xl" />
      </div>

      <div className="container relative px-4 mx-auto max-w-6xl">
        {/* Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D6] border border-[#F7B44A]/30 px-3 py-1 text-xs font-bold text-[#C47D20] uppercase tracking-wider mb-4">
            Contact & Suport
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#3B352F] sm:text-4xl">
            Hai să vorbim despre proiectul tău
          </h1>
          <p className="mt-4 text-base text-[#6C665F]">
            Alege o zi și o oră pentru a programa o discuție gratuită de 30 de minute cu noi, sau contactează-ne folosind informațiile de mai jos.
          </p>
        </div>

        {/* Info Grid (Email, Phone, Office) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
          <div className="flex items-start gap-4 rounded-2xl border border-[#F1E8DA] bg-white p-6 shadow-warm-sm hover:shadow-warm-md hover:border-[#F7B44A]/30 transition-all duration-300">
            <div className="rounded-xl bg-[#FFF3D6] p-2.5 text-[#F7B44A]">
              <Mail className="size-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#3B352F]">Scrie-ne un email</h4>
              <p className="text-xs text-[#6C665F] mt-1">Răspundem în maximum 24 de ore.</p>
              <a href="mailto:contact@vreaudigitalizare.eu" className="text-xs font-bold text-[#7FA34A] hover:underline mt-2 block">
                contact@vreaudigitalizare.eu
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-[#F1E8DA] bg-white p-6 shadow-warm-sm hover:shadow-warm-md hover:border-[#F7B44A]/30 transition-all duration-300">
            <div className="rounded-xl bg-[#FFF3D6] p-2.5 text-[#F7B44A]">
              <Phone className="size-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#3B352F]">Suna-ne direct</h4>
              <p className="text-xs text-[#6C665F] mt-1">Luni - Vineri între 09:00 și 17:00.</p>
              <a href="tel:+40722000000" className="text-xs font-bold text-[#7FA34A] hover:underline mt-2 block">
                +40 722 000 000
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-[#F1E8DA] bg-white p-6 shadow-warm-sm hover:shadow-warm-md hover:border-[#F7B44A]/30 transition-all duration-300">
            <div className="rounded-xl bg-[#F0F7E6] p-2.5 text-[#7FA34A]">
              <MapPin className="size-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#3B352F]">Locație birou</h4>
              <p className="text-xs text-[#6C665F] mt-1">Te așteptăm la o cafea.</p>
              <span className="text-xs font-bold text-[#3B352F] mt-2 block">
                București, România
              </span>
            </div>
          </div>
        </div>

        {/* Scheduling Core Container */}
        <div className="w-full flex justify-center">
          <BookingClient />
        </div>
      </div>
    </div>
  );
}
