"use client";

import { BOOKING_TEXT, type CustomerTier } from "@/lib/booking-translations";
import type { Service } from "@/lib/types";
import { useLanguage } from "./LanguageProvider";

const TIERS: CustomerTier[] = ["sedan", "mid_suv", "large_suv"];

const money = (n: number) => `$${Math.round(n)}`;

/**
 * Full price of every package for every vehicle size, shown in the "New
 * pricing" popup. Prices come from the catalog, so they match the booking form.
 */
export default function PriceChart({ services, label }: { services: Service[]; label: string }) {
  const { lang, t, serviceTranslations } = useLanguage();
  const columns = [...services].sort(
    (a, b) => Number(b.category === "full") - Number(a.category === "full"),
  );

  return (
    <table aria-label={label} className="mt-4 w-full border-collapse text-sm">
      <thead>
        <tr className="border-b border-border align-bottom">
          <th scope="col" className="pb-2 pr-2 text-left text-xs font-semibold text-muted">
            {t.services.vehicle}
          </th>
          {columns.map((s) => (
            <th key={s.id} scope="col" className="px-0.5 pb-2 text-center text-[11px] font-semibold min-[360px]:px-1 min-[360px]:text-xs sm:text-sm">
              {(lang === "es" ? serviceTranslations[s.id]?.name : undefined) ?? s.name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {TIERS.map((tier) => {
          const { label: size, hint } = BOOKING_TEXT[lang].vehicleSizes[tier];
          return (
            <tr key={tier} className="border-b border-border last:border-0">
              <th scope="row" className="py-3 pr-2 text-left font-normal">
                <span className="block font-semibold">{size}</span>
                <span className="block text-xs text-muted">{hint}</span>
              </th>
              {columns.map((s) => {
                const price = s.pricing.find((p) => p.tier === tier)?.price;
                return (
                  <td
                    key={s.id}
                    className={`px-0.5 py-3 text-center font-[family-name:var(--font-display)] text-lg font-extrabold sm:text-2xl ${
                      s.category === "full" ? "text-link" : ""
                    }`}
                  >
                    {price === undefined ? "–" : money(price)}
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
