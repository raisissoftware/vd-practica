"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ArrowRight, Mail, ShieldCheck, Info } from "lucide-react";

import { cn } from "@/lib/utils";
import { toast } from "sonner";
import Link from "next/link";

const forgotPasswordSchema = z.object({
  email: z.string().email({ message: "Te rugăm să introduci o adresă de email validă." }),
});

type FormData = z.infer<typeof forgotPasswordSchema>;

interface ForgotPasswordFormProps extends React.HTMLAttributes<HTMLDivElement> {}

export function ForgotPasswordForm({ className, ...props }: ForgotPasswordFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [isSuccess, setIsSuccess] = React.useState<boolean>(false);

  async function onSubmit(data: FormData) {
    setIsLoading(true);

    try {
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsSuccess(true);
      toast.success("Link trimis!", {
        description: "Dacă adresa există, vei primi un email în scurt timp.",
      });
    } catch {
      toast.error("Eroare", {
        description: "Ceva nu a funcționat. Te rugăm să încerci din nou.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-300",
        className,
      )}
      {...props}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="email"
            className="text-xs font-bold uppercase tracking-wider text-[#6C665F]"
          >
            Email address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#6C665F]/60" />
            <input
              id="email"
              type="email"
              placeholder="Enter your email address"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isLoading || isSuccess}
              className={cn(
                "h-10 w-full rounded-xl border bg-[#FFF9F1]/50 pl-10 pr-3.5 text-sm text-[#3B352F] placeholder:text-[#6C665F]/45 outline-none transition-all duration-150",
                "focus:border-[#7FA34A] focus:ring-2 focus:ring-[#7FA34A]/15",
                "disabled:cursor-not-allowed disabled:opacity-50",
                errors?.email
                  ? "border-rose-400/60"
                  : "border-[#F1E8DA]",
              )}
              {...register("email")}
            />
          </div>
          {errors?.email && (
            <p className="text-[11px] font-semibold text-rose-500">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || isSuccess}
          className={cn(
            "flex h-11 w-full items-center justify-center gap-2 rounded-xl mt-2 font-bold text-sm text-[#3B352F] transition-all shadow-mango-sm",
            "bg-gradient-to-r from-[#F7B44A] to-[#F6D85A] hover:shadow-mango-md hover:scale-[1.01] active:scale-[0.98]",
            "disabled:pointer-events-none disabled:opacity-60",
          )}
        >
          {isLoading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : isSuccess ? (
            <span>Link sent successfully</span>
          ) : (
            <>
              <span>Send reset link</span>
              <ArrowRight className="size-4" />
            </>
          )}
        </button>

        {/* Separator */}
        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-[#F1E8DA]/80"></div>
          <span className="flex-shrink-0 mx-4 text-xs text-[#6C665F]">or</span>
          <div className="flex-grow border-t border-[#F1E8DA]/80"></div>
        </div>

        {/* Try another way */}
        <button
          type="button"
          onClick={() => toast.info("Contact administrator for alternative methods")}
          className={cn(
            "flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#F1E8DA] font-semibold text-sm text-[#3B352F] bg-white transition-all",
            "hover:bg-[#FFF9F1] active:scale-[0.98]",
          )}
        >
          <ShieldCheck className="size-4 text-[#7FA34A]" />
          <span>Try another way</span>
        </button>
      </form>

      {/* Info Box */}
      <div className="flex items-start gap-3 rounded-xl border border-[#F1E8DA]/50 bg-[#FFF9F1]/40 p-4">
        <Info className="size-4 text-[#C47D20] shrink-0 mt-0.5" />
        <div className="flex flex-col text-xs text-[#6C665F]">
          <span className="font-bold text-[#3B352F] mb-0.5">Didn&apos;t receive the email?</span>
          <span>Check your spam folder or try another email address.</span>
        </div>
      </div>
      
      {/* Footer link */}
      <div className="text-center text-xs text-[#6C665F] mt-2">
        Remember your password?{" "}
        <Link href="/login" className="font-bold text-[#7FA34A] hover:text-[#7FA34A]/80 transition-colors">
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
