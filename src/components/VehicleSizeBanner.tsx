"use client";

import { BOOKING_TEXT, type CustomerTier } from "@/lib/booking-translations";
import type { Service } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";

const TIERS: CustomerTier[] = ["sedan", "mid_suv", "large_suv"];

function extraFor(s: Service, tier: CustomerTier) {
  const price = (x: CustomerTier) => s.pricing.find((p) => p.tier === x)?.price ?? NaN;
  return price(tier) - price("sedan");
}

/**
 * What each vehicle size adds to the starting prices on the service cards.
 * The amounts come from the catalog, so they always match what is charged.
 * Hidden if they ever differ between packages, since one banner would be wrong.
 */
export default function VehicleSizeBanner({ services }: { services: Service[] }) {
  const { lang, t } = useLanguage();

  const extras = TIERS.map((tier) => ({
    tier,
    extra: services.length ? extraFor(services[0], tier) : NaN,
  }));
  const sameForAll = extras.every(({ tier, extra }) =>
    services.every((s) => extraFor(s, tier) === extra),
  );
  if (!sameForAll || extras.every(({ extra }) => !extra)) return null;

  return (
    <div className="mx-auto mt-6 max-w-4xl overflow-hidden rounded-[var(--radius-lg)] border border-link/40 bg-surface">
      <h3 className="bg-accent px-4 py-2 text-center text-sm font-bold text-white">
        {t.services.sizeHeading}
      </h3>
      <ul className="grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {extras.map(({ tier, extra }) => {
          const { label, hint } = BOOKING_TEXT[lang].vehicleSizes[tier];
          return (
            <li
              key={tier}
              className="flex items-center justify-between gap-4 px-4 py-3 sm:flex-col sm:justify-start sm:gap-1 sm:py-4 sm:text-center"
            >
              <div>
                <p className="text-sm font-semibold">{label}</p>
                <p className="text-xs text-muted">{hint}</p>
              </div>
              <p
                className={`shrink-0 font-[family-name:var(--font-display)] font-extrabold text-link sm:mt-auto sm:flex sm:h-8 sm:items-center ${
                  extra ? "text-2xl" : "text-base"
                }`}
              >
                {extra ? `+$${extra}` : t.services.sizeBase}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
