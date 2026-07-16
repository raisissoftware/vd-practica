"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import { UserSubscriptionPlan } from "@/types";

import { SubscriptionPlan } from "@/types/index";
import { pricingData } from "@/config/subscriptions";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { BillingFormButton } from "@/components/forms/billing-form-button";
import { ModalContext } from "@/components/modals/providers";
import { HeaderSection } from "@/components/shared/header-section";
import { Icons } from "@/components/shared/icons";
import MaxWidthWrapper from "@/components/shared/max-width-wrapper";

interface PricingCardsProps {
  userId?: string;
  subscriptionPlan?: UserSubscriptionPlan;
}

export function PricingCards({ userId, subscriptionPlan }: PricingCardsProps) {
  const isYearlyDefault =
    !subscriptionPlan?.stripeCustomerId || subscriptionPlan.interval === "year"
      ? true
      : false;
  const [isYearly, setIsYearly] = useState<boolean>(!!isYearlyDefault);
  const { setShowSignInModal } = useContext(ModalContext);

  const toggleBilling = () => {
    setIsYearly(!isYearly);
  };

  const PricingCard = ({ offer }: { offer: SubscriptionPlan }) => {
    const isPro = offer.title.toLocaleLowerCase() === "pro";
    return (
      <div
        className={cn(
          "relative flex flex-col overflow-hidden rounded-3xl transition-all duration-300 bento-card",
          isPro ? "border-2 border-rose-500 shadow-lg" : "border border-slate-200"
        )}
        key={offer.title}
      >
        {isPro && (
          <span className="absolute top-0 right-0 rounded-bl-2xl bg-rose-500 px-4 py-1 text-[10px] font-black uppercase tracking-widest text-white">
            RECOMANDAT
          </span>
        )}

        <div className="min-h-[150px] items-start space-y-4 p-8 bg-slate-50/50">
          <p className="flex text-xs font-black uppercase tracking-widest text-slate-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {offer.title}
          </p>

          <div className="flex flex-row">
            <div className="flex items-end">
              <div className="flex text-left text-4xl font-extrabold tracking-tight text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {isYearly && offer.prices.monthly > 0 ? (
                  <>
                    <span className="mr-2 text-slate-400 line-through text-2xl font-bold">
                      €{offer.prices.monthly}
                    </span>
                    <span>€{offer.prices.yearly / 12}</span>
                  </>
                ) : (
                  `€${offer.prices.monthly}`
                )}
              </div>
              <div className="ml-1.5 text-left text-xs font-bold text-slate-400 uppercase tracking-widest pb-1">
                <div>/ lună</div>
              </div>
            </div>
          </div>
          {offer.prices.monthly > 0 ? (
            <div className="text-left text-xs text-slate-400 font-semibold">
              {isYearly
                ? `Plată anuală de €${offer.prices.yearly}`
                : "Plată lunară standard"}
            </div>
          ) : null}
        </div>

        <div className="flex h-full flex-col justify-between gap-10 p-8 flex-1">
          <ul className="space-y-4 text-left text-sm font-medium leading-normal" style={{ fontFamily: "'Outfit', sans-serif" }}>
            {offer.benefits.map((feature) => (
              <li className="flex items-start gap-x-3" key={feature}>
                <Icons.check className="size-5 shrink-0 text-emerald-500" />
                <span className="text-slate-600 font-medium">{feature}</span>
              </li>
            ))}

            {offer.limitations.length > 0 &&
              offer.limitations.map((feature) => (
                <li
                  className="flex items-start text-slate-400 gap-x-3"
                  key={feature}
                >
                  <Icons.close className="size-5 shrink-0 text-slate-300" />
                  <span>{feature}</span>
                </li>
              ))}
          </ul>

          <div className="pt-6 border-t border-slate-100">
            {userId && subscriptionPlan ? (
              offer.title === "Starter" ? (
                <Link
                  href="/dashboard"
                  className={cn(
                    buttonVariants({
                      variant: "outline",
                      rounded: "full",
                    }),
                    "w-full rounded-full font-bold text-xs"
                  )}
                >
                  Mergi la Dashboard
                </Link>
              ) : (
                <BillingFormButton
                  year={isYearly}
                  offer={offer}
                  subscriptionPlan={subscriptionPlan}
                />
              )
            ) : (
              <button
                className={cn(
                  isPro ? "btn-cyber-primary" : "btn-cyber-secondary",
                  "w-full text-center justify-center font-bold text-xs py-3"
                )}
                onClick={() => setShowSignInModal(true)}
              >
                Autentifică-te
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <MaxWidthWrapper>
      <section className="flex flex-col items-center text-center py-16">
        <div className="mb-6 inline-flex">
          <span className="badge-cyber-rose">ABONAMENTE</span>
        </div>
        <h2 className="text-4xl font-extrabold sm:text-5xl text-slate-900 mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Planuri tarifare clare <br />
          <span className="text-neon-cyan">pentru IMM-uri</span>
        </h2>
        <p className="text-slate-500 max-w-2xl text-lg mb-10" style={{ fontFamily: "'Outfit', sans-serif" }}>
          De la evaluări simple la strategii complete de digitalizare și integrare workflow-uri.
        </p>

        <div className="mb-8 mt-4 flex items-center gap-5">
          <ToggleGroup
            type="single"
            size="sm"
            defaultValue={isYearly ? "yearly" : "monthly"}
            onValueChange={toggleBilling}
            aria-label="toggle-year"
            className="h-10 overflow-hidden rounded-full border bg-background p-1"
          >
            <ToggleGroupItem
              value="yearly"
              className="rounded-full px-5 text-xs font-bold uppercase tracking-wider data-[state=on]:!bg-rose-500 data-[state=on]:!text-white"
              aria-label="Toggle yearly billing"
            >
              Anual (-20%)
            </ToggleGroupItem>
            <ToggleGroupItem
              value="monthly"
              className="rounded-full px-5 text-xs font-bold uppercase tracking-wider data-[state=on]:!bg-rose-500 data-[state=on]:!text-white"
              aria-label="Toggle monthly billing"
            >
              Lunar
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="grid gap-6 bg-inherit py-5 lg:grid-cols-3 w-full">
          {pricingData.map((offer) => (
            <PricingCard offer={offer} key={offer.title} />
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-400" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Pentru planuri personalizate sau suport enterprise, contactați-ne la{" "}
          <a
            className="font-bold text-rose-500 hover:underline"
            href="mailto:contact@vreaudigitalizare.eu"
          >
            contact@vreaudigitalizare.eu
          </a>.
        </p>
      </section>
    </MaxWidthWrapper>
  );
}
