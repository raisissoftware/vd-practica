"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Ceva nu a mers bine.");
      }

      setStatus("success");
      setMessage(data.message || "Abonare reușită!");
      setEmail("");
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "A apărut o eroare la conectare.");
    }
  };

  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#FFF9F1] border border-[#F1E8DA] px-6 py-16 sm:px-12 sm:py-24 md:px-16 lg:flex lg:items-center lg:justify-between">
      {/* Background warm gradients */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_80%_at_25%_55%,rgba(247,180,74,0.06)_0%,transparent_70%)]" />
      <div className="absolute -bottom-16 -right-16 size-64 rounded-full bg-[#94B95C]/5 blur-3xl -z-10" />

      <div className="lg:w-1/2 lg:pr-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3D6] border border-[#F7B44A]/30 px-3 py-1 text-xs font-bold text-[#C47D20] uppercase tracking-wider mb-4">
          Newsletter
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-[#3B352F] sm:text-4xl">
          Fii la curent cu digitalizarea
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#6C665F]">
          Abonează-te la newsletter-ul nostru pentru a primi studii de caz, sfaturi despre scalarea afacerii și oferte exclusive de parteneriat. Nu trimitem spam.
        </p>
      </div>

      <div className="mt-10 lg:mt-0 lg:w-1/2 lg:max-w-md lg:shrink-0">
        <form onSubmit={handleSubmit} className="relative mt-6 sm:flex sm:max-w-md gap-4">
          <label htmlFor="email-address" className="sr-only">
            Adresa de email
          </label>
          <input
            type="email"
            name="email"
            id="email-address"
            autoComplete="email"
            required
            disabled={status === "loading" || status === "success"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full min-w-0 appearance-none rounded-xl border border-[#F1E8DA] bg-white px-4 py-3.5 text-base text-[#3B352F] shadow-sm placeholder:text-[#6C665F]/40 focus:border-[#7FA34A] focus:outline-none focus:ring-2 focus:ring-[#7FA34A]/20 transition-all duration-200 sm:w-auto sm:flex-auto"
            placeholder="Introduceți adresa de email"
          />
          <Button
            type="submit"
            disabled={status === "loading" || status === "success"}
            className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#7FA34A] hover:bg-[#7FA34A]/80 text-white font-bold py-3.5 sm:mt-0 sm:w-auto"
          >
            {status === "loading" ? (
              <div className="flex items-center">
                <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-r-transparent" />
                Se trimite...
              </div>
            ) : status === "success" ? (
              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4" />
                Abonat
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Mă abonez
                <Send className="size-4" />
              </span>
            )}
          </Button>
        </form>
        
        {message && (
          <div className={`mt-4 flex items-center gap-2 text-sm ${status === "error" ? "text-[#E87A63]" : "text-[#7FA34A]"}`}>
            {status === "error" ? <AlertCircle className="size-4" /> : <CheckCircle2 className="size-4" />}
            {message}
          </div>
        )}
      </div>
    </section>
  );
}
