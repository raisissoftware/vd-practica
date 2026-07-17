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
    return (
      <div
        className={cn(
          "relative flex flex-col overflow-hidden rounded-3xl border border-[#F1E8DA] bg-white shadow-warm-sm transition-all duration-300 hover:shadow-warm-md",
          offer.title.toLocaleLowerCase() === "pro"
            ? "-m-0.5 border-2 border-[#F7B44A]"
            : "",
        )}
        key={offer.title}
      >
        <div className="min-h-[150px] items-start space-y-4 bg-[#FFF9F1] p-6">
          <p className="flex font-heading text-sm font-bold uppercase tracking-wider text-[#C47D20]">
            {offer.title}
          </p>

          <div className="flex flex-row">
            <div className="flex items-end">
              <div className="flex text-left text-3xl font-extrabold tracking-tight text-[#3B352F] leading-6">
                {isYearly && offer.prices.monthly > 0 ? (
                  <>
                    <span className="mr-2 text-[#6C665F]/60 line-through">
                      ${offer.prices.monthly}
                    </span>
                    <span>${offer.prices.yearly / 12}</span>
                  </>
                ) : (
                  `$${offer.prices.monthly}`
                )}
              </div>
              <div className="-mb-1 ml-2 text-left text-sm font-medium text-[#6C665F]">
                <div>/lună</div>
              </div>
            </div>
          </div>
          {offer.prices.monthly > 0 ? (
            <div className="text-left text-xs text-[#6C665F]">
              {isYearly
                ? `Billed anual: $${offer.prices.yearly}`
                : "Plată lunară"}
            </div>
          ) : null}
        </div>

        <div className="flex h-full flex-col justify-between gap-16 p-6">
          <ul className="space-y-2.5 text-left text-sm font-medium leading-normal text-[#6C665F]">
            {offer.benefits.map((feature) => (
              <li className="flex items-start gap-x-3" key={feature}>
                <Icons.check className="size-5 shrink-0 text-[#7FA34A]" />
                <p className="text-[#3B352F]">{feature}</p>
              </li>
            ))}

            {offer.limitations.length > 0 &&
              offer.limitations.map((feature) => (
                <li
                  className="flex items-start text-[#6C665F]/60"
                  key={feature}
                >
                  <Icons.close className="mr-3 size-5 shrink-0 text-[#E87A63]" />
                  <p>{feature}</p>
                </li>
              ))}
          </ul>

          {userId && subscriptionPlan ? (
            offer.title === "Starter" ? (
              <Link
                href="/dashboard"
                className={cn(
                  buttonVariants({
                    variant: "outline",
                    rounded: "full",
                  }),
                  "w-full font-bold",
                )}
              >
                Mergi la dashboard
              </Link>
            ) : (
              <BillingFormButton
                year={isYearly}
                offer={offer}
                subscriptionPlan={subscriptionPlan}
              />
            )
          ) : (
            <Button
              variant={
                offer.title.toLocaleLowerCase() === "pro"
                  ? "default"
                  : "outline"
              }
              rounded="full"
              className="font-bold"
              onClick={() => setShowSignInModal(true)}
            >
              Autentificare
            </Button>
          )}
        </div>
      </div>
    );
  };

  return (
    <MaxWidthWrapper>
      <section className="flex flex-col items-center text-center">
        <HeaderSection label="Prețuri" title="Pornește la viteză maximă" />

        <div className="mb-4 mt-10 flex items-center gap-5">
          <ToggleGroup
            type="single"
            size="sm"
            defaultValue={isYearly ? "yearly" : "monthly"}
            onValueChange={toggleBilling}
            aria-label="toggle-year"
            className="h-10 overflow-hidden rounded-full border border-[#F1E8DA] bg-[#FFF9F1] p-1 text-[#6C665F]"
          >
            <ToggleGroupItem
              value="yearly"
              className="rounded-full px-5 data-[state=on]:!bg-white data-[state=on]:!text-[#3B352F] data-[state=on]:shadow-warm-sm font-semibold"
              aria-label="Plată anuală"
            >
              Anual (-20%)
            </ToggleGroupItem>
            <ToggleGroupItem
              value="monthly"
              className="rounded-full px-5 data-[state=on]:!bg-white data-[state=on]:!text-[#3B352F] data-[state=on]:shadow-warm-sm font-semibold"
              aria-label="Plată lunară"
            >
              Lunar
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="grid gap-5 bg-inherit py-5 lg:grid-cols-3 w-full">
          {pricingData.map((offer) => (
            <PricingCard offer={offer} key={offer.title} />
          ))}
        </div>

        <p className="mt-6 text-balance text-center text-sm text-[#6C665F]">
          Trimite un email la{" "}
          <a
            className="font-bold text-[#7FA34A] hover:underline"
            href="mailto:contact@vreaudigitalizare.eu"
          >
            contact@vreaudigitalizare.eu
          </a>{" "}
          pentru a lua legătura cu echipa noastră de asistență.
          <br />
          <strong>
            Puteți testa abonamentele în mod sandbox, nu veți fi taxat real.
          </strong>
        </p>
      </section>
    </MaxWidthWrapper>
  );
}
