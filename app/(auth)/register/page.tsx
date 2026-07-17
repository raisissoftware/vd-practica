import { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import { UserAuthForm } from "@/components/forms/user-auth-form";
import { Logo } from "@/components/shared/logo";
import { siteConfig } from "@/config/site";
import { ChevronLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Create an Account | VreauDigitalizare",
  description: "Create your administrator account to get started.",
};

export default function RegisterPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#FFF9F1]">
      {/* Background gradient mesh */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#F7B44A]/8 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#7FA34A]/6 blur-[100px]" />
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "radial-gradient(circle, #F7B44A 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* Back to login link */}
      <Link
        href="/login"
        className="absolute left-6 top-6 inline-flex items-center gap-1.5 text-sm text-[#6C665F] transition-colors hover:text-[#7FA34A] md:left-10 md:top-8"
      >
        <ChevronLeft className="size-4" />
        Back to login
      </Link>

      {/* Registration card */}
      <div className="w-full max-w-[420px] px-4">
        {/* Logo + brand */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F1E8DA] bg-white shadow-warm-sm">
            <Logo className="size-8 animate-pulse" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C47D20] mb-1.5">
            {siteConfig.name}
          </p>
          <h1 className="text-[28px] font-bold tracking-tight text-[#3B352F] font-heading">
            Create Account
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#6C665F] max-w-[300px]">
            Set up your credentials to manage your digital workspaces and workflows.
          </p>
        </div>

        {/* Card */}
        <div className="relative rounded-2xl border border-[#F1E8DA] bg-white shadow-warm-lg">
          {/* Top accent line */}
          <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-[#F7B44A]/50 to-transparent" />

          <div className="p-7">
            <Suspense fallback={null}>
              <UserAuthForm type="register" />
            </Suspense>
          </div>
        </div>

        {/* Footer note */}
        <p className="mt-6 text-center text-xs text-[#6C665F]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-[#7FA34A] hover:text-[#7FA34A]/80 transition-colors"
          >
            Sign in
          </Link>
        </p>

        {/* Trust badges */}
        <div className="mt-8 flex items-center justify-center gap-6">
          {[
            { icon: "🔒", label: "SOC 2 Type II" },
            { icon: "🛡️", label: "GDPR Compliant" },
            { icon: "✅", label: "99.9% Uptime" },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex flex-col items-center gap-1"
            >
              <span className="text-base">{badge.icon}</span>
              <span className="text-[10px] font-medium text-[#6C665F]/60 tracking-wide">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
