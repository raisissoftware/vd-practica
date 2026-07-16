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
    <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 md:p-12 bento-card shadow-lg flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 max-w-5xl mx-auto" style={{ fontFamily: "'Outfit', sans-serif" }}>
      {/* Background patterns */}
      <div className="absolute inset-0 -z-10 bg-grid-cyber opacity-30 pointer-events-none" />
      <div className="absolute -left-10 -bottom-10 w-60 h-60 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute -right-10 -top-10 w-60 h-60 rounded-full bg-rose-500/5 blur-3xl pointer-events-none" />

      <div className="lg:w-1/2">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Fii la curent cu digitalizarea
        </h2>
        <p className="mt-3 text-slate-500 text-sm md:text-base leading-relaxed">
          Abonează-te la newsletter-ul nostru pentru a primi studii de caz, sfaturi despre scalarea afacerii și oferte exclusive de parteneriat. Nu trimitem spam.
        </p>
      </div>

      <div className="lg:w-1/2 lg:max-w-md lg:shrink-0 w-full">
        <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row gap-3 w-full">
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
            className="w-full min-w-0 appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
            placeholder="Introduceți adresa de email"
          />
          
          <button
            type="submit"
            disabled={status === "loading" || status === "success"}
            className="btn-cyber-primary py-3 px-6 text-xs justify-center shrink-0 w-full sm:w-auto"
          >
            {status === "loading" ? (
              <div className="flex items-center">
                <span className="mr-2 inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-r-transparent" />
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
                <Send className="size-3.5" />
              </span>
            )}
          </button>
        </form>
        
        {message && (
          <div className={`mt-3 flex items-center gap-2 text-xs font-semibold ${status === "error" ? "text-rose-500" : "text-emerald-600"}`}>
            {status === "error" ? <AlertCircle className="size-4" /> : <CheckCircle2 className="size-4" />}
            {message}
          </div>
        )}
      </div>
    </section>
  );
}
