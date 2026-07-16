"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Clock,
  Users,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "contact@vreaudigitalizare.eu",
    href: "mailto:contact@vreaudigitalizare.eu",
    color: "#06b6d4",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+40 000 000 000",
    href: "tel:+40000000000",
    color: "#f43f5e",
  },
  {
    icon: MapPin,
    label: "Locație",
    value: "București, România",
    href: "#",
    color: "#8b5cf6",
  },
];

const highlights = [
  { icon: Clock, text: "Răspuns în 24 de ore" },
  { icon: Users, text: "Echipă dedicată IMM-uri" },
  { icon: CheckCircle2, text: "Consultanță gratuită" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Simulate send — replace with actual API call
    await new Promise((res) => setTimeout(res, 1500));
    setStatus("success");
  };

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #f0fdfa 0%, #fff1f2 40%, #faf5ff 70%, #ecfeff 100%)" }}>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-20">
        {/* Ambient blobs */}
        <div className="absolute -top-32 right-[-10%] h-[500px] w-[500px] rounded-full blur-3xl opacity-25 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.35), transparent)" }} />
        <div className="absolute bottom-[-10%] left-[-5%] h-[400px] w-[400px] rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(244,63,94,0.30), transparent)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.25), transparent)" }} />

        <div className="relative mx-auto max-w-4xl px-6 md:px-8 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            custom={0}
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest"
            style={{
              background: "rgba(6,182,212,0.08)",
              border: "1px solid rgba(6,182,212,0.22)",
              color: "#0891b2",
              fontFamily: "'Outfit', sans-serif",
            }}
          >
            <MessageSquare className="size-3" />
            Contactează-ne
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            custom={1}
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.05] text-slate-900 mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Suntem{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #06b6d4 0%, #f43f5e 60%, #8b5cf6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              aici pentru tine
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUp}
            className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Ai întrebări despre digitalizarea afacerii tale? Echipa noastră de experți
            este gata să te ajute cu o consultanță personalizată și gratuită.
          </motion.p>

          {/* Highlight pills */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={3}
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {highlights.map(({ icon: Icon, text }) => (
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
          </motion.div>
        </div>
      </section>

      {/* ── Main content: Form + Info ── */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

            {/* ── Contact Form (3/5) ── */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={0}
              variants={fadeUp}
              className="lg:col-span-3"
            >
              <div
                className="rounded-3xl p-8 md:p-10"
                style={{
                  background: "rgba(255,255,255,0.80)",
                  backdropFilter: "blur(24px)",
                  border: "1px solid rgba(6,182,212,0.15)",
                  boxShadow: "0 20px 60px rgba(6,182,212,0.08), 0 4px 16px rgba(244,63,94,0.05)",
                }}
              >
                <h2
                  className="text-2xl font-black text-slate-900 mb-2"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Trimite-ne un mesaj
                </h2>
                <p
                  className="text-slate-500 text-sm mb-8"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Completează formularul și te contactăm în maxim 24 de ore.
                </p>

                {status === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div
                      className="mb-5 flex h-16 w-16 items-center justify-center rounded-full"
                      style={{ background: "linear-gradient(135deg, #06b6d4, #059669)" }}
                    >
                      <CheckCircle2 className="size-8 text-white" />
                    </div>
                    <h3
                      className="text-xl font-bold text-slate-900 mb-2"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Mesaj trimis cu succes!
                    </h3>
                    <p
                      className="text-slate-500 text-sm max-w-xs"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      Îți mulțumim! Te vom contacta în cel mai scurt timp posibil.
                    </p>
                    <button
                      onClick={() => { setStatus("idle"); setFormData({ name: "", email: "", company: "", phone: "", subject: "", message: "" }); }}
                      className="mt-6 btn-cyber-secondary text-sm"
                    >
                      Trimite alt mesaj
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          Nume complet *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Ion Popescu"
                          className="w-full rounded-xl px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400"
                          style={{
                            background: "rgba(248,250,252,0.9)",
                            border: "1.5px solid rgba(6,182,212,0.18)",
                            fontFamily: "'Outfit', sans-serif",
                          }}
                          onFocus={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.55)")}
                          onBlur={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.18)")}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="ion@companie.ro"
                          className="w-full rounded-xl px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400"
                          style={{
                            background: "rgba(248,250,252,0.9)",
                            border: "1.5px solid rgba(6,182,212,0.18)",
                            fontFamily: "'Outfit', sans-serif",
                          }}
                          onFocus={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.55)")}
                          onBlur={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.18)")}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="company"
                          className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          Companie
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="SC Exemplu SRL"
                          className="w-full rounded-xl px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400"
                          style={{
                            background: "rgba(248,250,252,0.9)",
                            border: "1.5px solid rgba(6,182,212,0.18)",
                            fontFamily: "'Outfit', sans-serif",
                          }}
                          onFocus={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.55)")}
                          onBlur={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.18)")}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          Telefon
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+40 7XX XXX XXX"
                          className="w-full rounded-xl px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400"
                          style={{
                            background: "rgba(248,250,252,0.9)",
                            border: "1.5px solid rgba(6,182,212,0.18)",
                            fontFamily: "'Outfit', sans-serif",
                          }}
                          onFocus={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.55)")}
                          onBlur={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.18)")}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        Subiect *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full rounded-xl px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200"
                        style={{
                          background: "rgba(248,250,252,0.9)",
                          border: "1.5px solid rgba(6,182,212,0.18)",
                          fontFamily: "'Outfit', sans-serif",
                          color: formData.subject ? "#1e293b" : "#94a3b8",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.55)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.18)")}
                      >
                        <option value="" disabled>Selectează subiectul</option>
                        <option value="digitalizare">Consultanță Digitalizare</option>
                        <option value="automatizare">Automatizări Flux de Lucru</option>
                        <option value="cloud">Infrastructură Cloud</option>
                        <option value="securitate">Cyber Security</option>
                        <option value="pricing">Informații Prețuri</option>
                        <option value="parteneriat">Parteneriat</option>
                        <option value="altele">Altele</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        Mesaj *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Descrie pe scurt cum te putem ajuta..."
                        className="w-full resize-none rounded-xl px-4 py-3 text-sm text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400"
                        style={{
                          background: "rgba(248,250,252,0.9)",
                          border: "1.5px solid rgba(6,182,212,0.18)",
                          fontFamily: "'Outfit', sans-serif",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.55)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(6,182,212,0.18)")}
                      />
                    </div>

                    <button
                      id="contact-submit-btn"
                      type="submit"
                      disabled={status === "loading"}
                      className="btn-cyber-primary w-full justify-center py-3.5 text-sm"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="size-4 animate-spin" />
                          Se trimite...
                        </>
                      ) : (
                        <>
                          Trimite mesajul
                          <ArrowRight className="size-4" />
                        </>
                      )}
                    </button>

                    <p
                      className="text-center text-xs text-slate-400"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      🔒 Datele tale sunt securizate și nu vor fi partajate cu terți.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* ── Contact Info + CTA (2/5) ── */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Contact details card */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                custom={1}
                variants={fadeUp}
                className="rounded-3xl p-7"
                style={{
                  background: "rgba(255,255,255,0.80)",
                  backdropFilter: "blur(24px)",
                  border: "1px solid rgba(6,182,212,0.15)",
                  boxShadow: "0 20px 60px rgba(6,182,212,0.06)",
                }}
              >
                <h3
                  className="text-lg font-black text-slate-900 mb-5"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Date de contact
                </h3>
                <div className="space-y-4">
                  {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                    <a
                      key={label}
                      href={href}
                      className="flex items-start gap-4 group"
                    >
                      <div
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105"
                        style={{
                          background: `${color}14`,
                          border: `1px solid ${color}28`,
                        }}
                      >
                        <Icon className="size-4" style={{ color }} />
                      </div>
                      <div>
                        <p
                          className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-0.5"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {label}
                        </p>
                        <p
                          className="text-sm font-semibold text-slate-700 group-hover:text-rose-600 transition-colors"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* Program card */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                custom={2}
                variants={fadeUp}
                className="rounded-3xl p-7"
                style={{
                  background: "rgba(255,255,255,0.80)",
                  backdropFilter: "blur(24px)",
                  border: "1px solid rgba(244,63,94,0.12)",
                  boxShadow: "0 20px 60px rgba(244,63,94,0.05)",
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{ background: "rgba(244,63,94,0.08)", border: "1px solid rgba(244,63,94,0.18)" }}
                  >
                    <Clock className="size-4 text-rose-500" />
                  </div>
                  <h3
                    className="text-base font-black text-slate-900"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Program
                  </h3>
                </div>
                <div
                  className="space-y-2 text-sm"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {[
                    { zile: "Luni – Vineri", ore: "09:00 – 18:00" },
                    { zile: "Sâmbătă", ore: "10:00 – 14:00" },
                    { zile: "Duminică", ore: "Închis" },
                  ].map(({ zile, ore }) => (
                    <div key={zile} className="flex justify-between items-center">
                      <span className="text-slate-500">{zile}</span>
                      <span className="font-semibold text-slate-700">{ore}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Mini CTA */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                custom={3}
                variants={fadeUp}
                className="relative overflow-hidden rounded-3xl p-7 text-center"
                style={{
                  background: "linear-gradient(135deg, #047857 0%, #059669 45%, #0d9488 100%)",
                  boxShadow: "0 16px 48px rgba(5,150,105,0.30)",
                }}
              >
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full blur-2xl pointer-events-none" style={{ background: "rgba(255,255,255,0.08)" }} />
                <p
                  className="relative text-xs font-bold uppercase tracking-widest text-emerald-200 mb-2"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Evaluare gratuită
                </p>
                <p
                  className="relative text-white font-bold text-base mb-5 leading-snug"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Descoperă potențialul de digitalizare al afacerii tale
                </p>
                <Link
                  href="/chestionare"
                  className="relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all hover:scale-[1.04] duration-200"
                  style={{
                    background: "linear-gradient(135deg, #f97316, #fbbf24)",
                    color: "white",
                    boxShadow: "0 6px 20px rgba(249,115,22,0.35)",
                    fontFamily: "'Outfit', sans-serif",
                  }}
                >
                  Începe acum <ArrowRight className="size-4" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
