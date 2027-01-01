"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import type { Service } from "@/lib/types";
import type { DaySlots } from "@/lib/availability";
import { BOOKING_TEXT, type CustomerTier } from "@/lib/booking-translations";
import { phoneDigits } from "@/lib/phone";
import { looksLikeStreetAddress, type AddressStatus } from "@/lib/address";
import { useLanguage } from "./LanguageProvider";
import TurnstileWidget, { TURNSTILE_ON } from "./TurnstileWidget";

// Simplified flow: no add-ons. Three services, vehicle (its size sets the
// price), address, time, then a request
// (not an instant confirmation) goes to the brothers for approval.
const STORAGE_KEY = "dd-booking-v2";

const CUSTOMER_TIERS: CustomerTier[] = ["sedan", "mid_suv", "large_suv"];

// Times are always shown in the shop's timezone, whatever the visitor's
// device is set to (matches the slot labels the server sends).
const BUSINESS_TZ = "America/Chicago";

interface Draft {
  serviceId: string | null;
  address: string;
  accessConfirmed: boolean;
  tier: CustomerTier | null;
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  slotStart: string | null;
  name: string;
  phone: string;
  email: string;
}

const EMPTY: Draft = {
  serviceId: null,
  address: "",
  accessConfirmed: false,
  tier: null,
  vehicleYear: "",
  vehicleMake: "",
  vehicleModel: "",
  slotStart: null,
  name: "",
  phone: "",
  email: "",
};

const VEHICLE_YEAR_RE = /^\d{4}$/;

function vehicleComplete(d: Draft) {
  return !!d.tier && VEHICLE_YEAR_RE.test(d.vehicleYear) && !!d.vehicleMake.trim() && !!d.vehicleModel.trim();
}

function Req() {
  return (
    <span aria-hidden="true" className="text-danger-text">
      {" "}
      *
    </span>
  );
}

function money(n: number) {
  return `$${Math.round(n)}`;
}

export function useBookingText() {
  const { lang } = useLanguage();
  return BOOKING_TEXT[lang];
}

export default function BookingFlow({
  initialServiceId,
  initialServices,
  onDone,
}: {
  /** Services already loaded by the page, so the form shows without a fetch. */
  initialServices?: Service[];
  /** Preselects a service (and skips straight to the vehicle step). */
  initialServiceId?: string;
  /** Called by the confirmation screen's Done button (closes the popup). */
  onDone?: () => void;
}) {
  const [step, setStep] = useState(initialServiceId ? 2 : 1);
  // Lazy init (not an effect) so restoring from localStorage doesn't cause an
  // extra render; window is undefined during SSR, so this only ever reads on
  // the client.
  const [draft, setDraft] = useState<Draft>(() => {
    let restored = EMPTY;
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) restored = { ...EMPTY, ...JSON.parse(raw) };
      } catch {}
    }
    return initialServiceId ? { ...restored, serviceId: initialServiceId } : restored;
  });
  const [services, setServices] = useState<Service[]>(initialServices ?? []);

  // Persist on every change. draft is already correctly seeded on first
  // render (see the lazy initializer above), so there's no "wait for
  // restore" step needed here.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  }, [draft]);

  useEffect(() => {
    if (initialServices?.length) return;
    fetch("/api/catalog")
      .then((r) => r.json())
      .then((d) => setServices(d.services ?? []))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const service = services.find((s) => s.id === draft.serviceId) ?? null;
  const pricing = service?.pricing.find((p) => p.tier === draft.tier) ?? null;

  const set = (patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch }));

  return (
    <div>
      <Stepper step={step} onGo={setStep} />
      {step === 1 && (
        <StepService
          draft={draft}
          set={set}
          services={services}
          onNext={() => setStep(2)}
        />
      )}
      {step === 2 && service && (
        <StepVehicle
          draft={draft}
          set={set}
          service={service}
          onBack={() => setStep(1)}
          onNext={() => setStep(3)}
        />
      )}
      {step === 3 && service && (
        <StepWhere
          draft={draft}
          set={set}
          serviceName={service.name}
          onBack={() => setStep(2)}
          onNext={() => setStep(4)}
        />
      )}
      {step === 4 && service && (
        <StepWhen
          draft={draft}
          set={set}
          serviceName={service.name}
          onBack={() => setStep(3)}
          onNext={() => setStep(5)}
        />
      )}
      {step === 5 && service && pricing && (
        <StepConfirm
          draft={draft}
          set={set}
          service={service}
          price={pricing.price}
          onBack={() => setStep(4)}
          onDone={onDone}
        />
      )}
    </div>
  );
}

function Stepper({ step, onGo }: { step: number; onGo: (n: number) => void }) {
  const b = useBookingText();
  const labels = b.steps;
  return (
    <ol className="mb-6 flex items-start gap-1 sm:gap-2" aria-label={b.stepsLabel}>
      {labels.map((l, i) => {
        const n = i + 1;
        const done = n < step;
        const current = n === step;
        const label = (
          <>
            <div
              className={`h-1.5 rounded-full ${
                done ? "bg-link" : current ? "bg-accent" : "bg-[var(--color-control)]/40"
              }`}
            />
            <span
              className={`flex flex-col text-[11px] leading-tight sm:flex-row sm:items-center sm:gap-1 sm:text-xs ${
                current ? "font-bold text-ink" : done ? "font-semibold text-link" : "text-muted"
              }`}
            >
              {done ? <span aria-hidden="true">✓</span> : <span aria-hidden="true">{n}.</span>}
              {l}
            </span>
          </>
        );
        return (
          <li key={l} className="min-w-0 flex-1" aria-current={current ? "step" : undefined}>
            {done ? (
              <button
                type="button"
                onClick={() => onGo(n)}
                className="flex w-full flex-col gap-1 rounded-[var(--radius-sm)] text-left hover:opacity-80"
              >
                {label}
              </button>
            ) : (
              <div className="flex flex-col gap-1">{label}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

function PrimaryBtn({
  children,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="tap w-full rounded-[var(--radius-md)] bg-accent px-5 font-bold text-white transition-colors hover:bg-accent-hi disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function BackBtn({ onClick }: { onClick: () => void }) {
  const b = useBookingText();
  return (
    <button
      onClick={onClick}
      className="tap shrink-0 rounded-[var(--radius-md)] border border-[var(--color-control)] px-5 font-semibold text-muted hover:text-ink"
    >
      {b.back}
    </button>
  );
}

// STEP 1 — service --------------------------------------------------------
function StepService({
  draft,
  set,
  services,
  onNext,
}: {
  draft: Draft;
  set: (p: Partial<Draft>) => void;
  services: Service[];
  onNext: () => void;
}) {
  const b = useBookingText();
  const { lang, t, serviceTranslations } = useLanguage();
  return (
    <section>
      <h1 className="font-[family-name:var(--font-display)] text-2xl font-extrabold">
        {b.chooseService}
      </h1>
      <p className="mt-1 text-sm text-muted">{b.priceNote}</p>
      <div role="radiogroup" aria-label={b.chooseService} className="mt-5 grid gap-3">
        {[...services]
          .sort((a, b) => Number(b.category === "full") - Number(a.category === "full"))
          .map((s) => {
            const prices = s.pricing.map((p) => p.price);
            const from = Math.min(...prices);
            const varies = Math.max(...prices) > from;
            const selected = draft.serviceId === s.id;
            const es = lang === "es" ? serviceTranslations[s.id] : undefined;
            const isBestDeal = s.category === "full";
            return (
              <div key={s.id} className={`relative ${isBestDeal ? "pt-2" : ""}`}>
                {isBestDeal && (
                  <span className="absolute right-3 top-0 z-10 rounded-full bg-blue-700 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white shadow">
                    {t.services.bestDeal}
                  </span>
                )}
                <button
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => set({ serviceId: s.id })}
                  className={`w-full rounded-[var(--radius-md)] border p-4 text-left transition-colors ${
                    selected
                      ? "border-link bg-accent/10 ring-1 ring-link"
                      : "border-[var(--color-control)] bg-surface hover:border-link"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-3 font-bold">
                      <span
                        aria-hidden="true"
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 text-[11px] leading-none ${
                          selected
                            ? "border-link bg-link text-[var(--color-base)]"
                            : "border-[var(--color-control)]"
                        }`}
                      >
                        {selected && "✓"}
                      </span>
                      {es?.name ?? s.name}
                    </span>
                    <span className="shrink-0 font-[family-name:var(--font-display)] text-lg font-extrabold">
                      {varies && (
                        <span className="font-sans text-xs font-semibold text-muted">
                          {t.services.startingAt}{" "}
                        </span>
                      )}
                      {prices.length ? money(from) : b.tbd}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{es?.description ?? s.description}</p>
                </button>
              </div>
            );
          })}
      </div>

      <div className="mt-6">
        <PrimaryBtn onClick={onNext} disabled={!draft.serviceId}>
          {b.next}
        </PrimaryBtn>
      </div>
      <InputStyles />
    </section>
  );
}

// STEP 2 — vehicle --------------------------------------------------------
function StepVehicle({
  draft,
  set,
  service,
  onBack,
  onNext,
}: {
  draft: Draft;
  set: (p: Partial<Draft>) => void;
  service: Service;
  onBack: () => void;
  onNext: () => void;
}) {
  const b = useBookingText();
  return (
    <section className="pb-4">
      <h1 className="font-[family-name:var(--font-display)] text-2xl font-extrabold">
        {b.vehicleHeading}
      </h1>
      <p className="mt-1 text-sm text-muted">{service.name}</p>

      <div className="mt-5 grid grid-cols-[5.5rem_1fr_1fr] gap-2">
        <div>
          <label htmlFor="bf-vyear" className="text-xs text-muted">
            {b.vehicleYear}
            <Req />
          </label>
          <input
            id="bf-vyear"
            className="input mt-1"
            inputMode="numeric"
            maxLength={4}
            required
            placeholder={b.vehicleYearPlaceholder}
            value={draft.vehicleYear}
            onChange={(e) => set({ vehicleYear: e.target.value.replace(/\D/g, "") })}
          />
        </div>
        <div>
          <label htmlFor="bf-vmake" className="text-xs text-muted">
            {b.vehicleMake}
            <Req />
          </label>
          <input
            id="bf-vmake"
            className="input mt-1"
            required
            placeholder={b.vehicleMakePlaceholder}
            value={draft.vehicleMake}
            onChange={(e) => set({ vehicleMake: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="bf-vmodel" className="text-xs text-muted">
            {b.vehicleModel}
            <Req />
          </label>
          <input
            id="bf-vmodel"
            className="input mt-1"
            required
            placeholder={b.vehicleModelPlaceholder}
            value={draft.vehicleModel}
            onChange={(e) => set({ vehicleModel: e.target.value })}
          />
        </div>
      </div>
      <p id="bf-size" className="mt-4 text-xs text-muted">
        {b.vehicleSize}
        <Req />
      </p>
      <div role="radiogroup" aria-labelledby="bf-size" aria-required="true" className="mt-1 grid gap-2">
        {CUSTOMER_TIERS.map((tier) => {
          const price = service.pricing.find((p) => p.tier === tier)?.price;
          return (
            <label
              key={tier}
              className={`flex cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border p-3 text-sm ${
                draft.tier === tier
                  ? "border-link bg-accent/10 ring-1 ring-link"
                  : "border-[var(--color-control)] bg-surface"
              }`}
            >
              <input
                type="radio"
                name="bf-size"
                value={tier}
                checked={draft.tier === tier}
                onChange={() => set({ tier })}
                className="h-5 w-5 shrink-0 cursor-pointer accent-link"
              />
              <span className="flex-1">
                <span className="block font-semibold">{b.vehicleSizes[tier].label}</span>
                <span className="block text-xs text-muted">{b.vehicleSizes[tier].hint}</span>
              </span>
              {price !== undefined && <span className="font-bold">{money(price)}</span>}
            </label>
          );
        })}
      </div>

      <div className="mt-6 flex gap-3">
        <BackBtn onClick={onBack} />
        <PrimaryBtn onClick={onNext} disabled={!vehicleComplete(draft)}>
          {b.next}
        </PrimaryBtn>
      </div>
      <InputStyles />
    </section>
  );
}

// STEP 3 — where ----------------------------------------------------------
function StepWhere({
  draft,
  set,
  serviceName,
  onBack,
  onNext,
}: {
  draft: Draft;
  set: (p: Partial<Draft>) => void;
  serviceName: string;
  onBack: () => void;
  onNext: () => void;
}) {
  const b = useBookingText();
  // Verify the address is real: once typing pauses, ask the server whether it
  // exists and how far it is from 75249. A made-up or incomplete address (a
  // bare ZIP, say) blocks Continue; being far away only warns. If the lookup
  // services are down the status is "unverified" and we let it through. The
  // result is keyed by the address it was computed for, so a stale answer
  // never shows.
  const [lookup, setLookup] = useState<{
    address: string;
    status: AddressStatus;
    far: boolean;
    miles: number | null;
  } | null>(null);
  const [touched, setTouched] = useState(false);
  // Picking a suggestion verifies right away instead of waiting for a pause.
  const pickedRef = useRef(false);
  useEffect(() => {
    const address = draft.address.trim();
    if (!looksLikeStreetAddress(address)) return;
    const ctrl = new AbortController();
    const delay = pickedRef.current ? 0 : 600;
    pickedRef.current = false;
    const timer = setTimeout(() => {
      fetch(`/api/distance?${new URLSearchParams({ address })}`, { signal: ctrl.signal })
        .then((r) => r.json())
        .then((d) =>
          setLookup({
            address: draft.address,
            status: d.status === "found" || d.status === "not_found" ? d.status : "unverified",
            far: !!d.far,
            miles: d.distanceMi ?? null,
          }),
        )
        // Couldn't even reach our own server: don't trap the customer here,
        // the booking request is checked again server-side anyway.
        .catch((e) => {
          if (e?.name !== "AbortError") {
            setLookup({ address: draft.address, status: "unverified", far: false, miles: null });
          }
        });
    }, delay);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [draft.address]);
  const current = lookup?.address === draft.address ? lookup : null;
  const far = current?.far ? current : null;
  const wellFormed = looksLikeStreetAddress(draft.address);
  const checking = wellFormed && !current;
  const verified = current?.status === "found";
  const addressNotFound =
    current?.status === "not_found" || (touched && draft.address.trim() !== "" && !wellFormed);
  const addressOk = wellFormed && !!current && current.status !== "not_found";

  // Autocomplete suggestions (street addresses only, biased to Dallas).
  const listId = useId();
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const q = draft.address.trim();
    if (!open || q.length < 5) return;
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      fetch(`/api/address-suggest?${new URLSearchParams({ q })}`, { signal: ctrl.signal })
        .then((r) => r.json())
        .then((d) => {
          setSuggestions(Array.isArray(d.suggestions) ? d.suggestions : []);
          setActive(-1);
        })
        .catch(() => {});
    }, 250);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [draft.address, open]);
  const showList = open && draft.address.trim().length >= 5 && suggestions.length > 0;
  const pick = (label: string) => {
    pickedRef.current = true;
    set({ address: label });
    setSuggestions([]);
    setOpen(false);
    setActive(-1);
  };
  return (
    <section className="pb-4">
      <h1 className="font-[family-name:var(--font-display)] text-2xl font-extrabold">
        {b.where}
      </h1>
      <p className="mt-1 text-sm text-muted">{serviceName}</p>

      <label htmlFor="bf-address" className="mt-5 block text-sm font-semibold">
        {b.addressLabel}
      </label>
      <div className="relative">
        <input
          id="bf-address"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-describedby="bf-address-help"
          aria-invalid={addressNotFound}
          aria-activedescendant={showList && active >= 0 ? `${listId}-${active}` : undefined}
          autoComplete="off"
          autoCorrect="off"
          className="input mt-1 w-full"
          placeholder={b.addressPlaceholder}
          value={draft.address}
          onChange={(e) => {
            set({ address: e.target.value });
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setTouched(true);
            // Delay so a tap on a suggestion lands before the list closes.
            setTimeout(() => setOpen(false), 150);
          }}
          onKeyDown={(e) => {
            if (!showList) return;
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((i) => (i + 1) % suggestions.length);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
            } else if (e.key === "Enter" && active >= 0) {
              e.preventDefault();
              pick(suggestions[active]);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
        />
        {showList && (
          <ul
            id={listId}
            role="listbox"
            aria-label={b.addressSuggestions}
            className="absolute inset-x-0 z-20 mt-1 max-h-64 overflow-auto rounded-[var(--radius-md)] border border-[var(--color-control)] bg-surface shadow-lg"
          >
            {suggestions.map((s, i) => (
              <li
                key={s}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                // mousedown (not click) so it fires before the input's blur.
                onMouseDown={(e) => {
                  e.preventDefault();
                  pick(s);
                }}
                className={`cursor-pointer px-3 py-3 text-sm ${i === active ? "bg-link/10" : ""}`}
              >
                {s}
              </li>
            ))}
          </ul>
        )}
      </div>
      <p id="bf-address-help" className="mt-1 text-xs text-muted">
        {b.addressHint}
      </p>

      <div role="status" aria-live="polite">
        {addressNotFound ? (
          <p className="mt-3 rounded-[var(--radius-md)] border border-danger/50 bg-danger/10 p-3 text-sm text-danger-text">
            {b.addressNotFound}
          </p>
        ) : checking ? (
          <p className="mt-2 text-sm text-muted">{b.addressChecking}</p>
        ) : verified ? (
          <p className="mt-2 text-sm font-semibold text-success-text">✓ {b.addressVerified}</p>
        ) : null}
        {far && (
          <p className="mt-3 rounded-[var(--radius-md)] border border-warning/40 bg-warning/10 p-3 text-sm">
            {b.farNotice.replace("{miles}", String(Math.round(far.miles ?? 0)))}
          </p>
        )}
      </div>

      <div className="mt-4 rounded-[var(--radius-md)] border border-danger/50 bg-danger/10 p-3 text-sm">
        <span className="font-semibold text-danger-text">{b.requiredLabel}</span> {b.requiredBody}
      </div>

      <label
        htmlFor="bf-access"
        className="mt-4 flex cursor-pointer items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-control)] bg-surface p-3 text-sm"
      >
        <input
          id="bf-access"
          type="checkbox"
          required
          checked={draft.accessConfirmed}
          onChange={(e) => set({ accessConfirmed: e.target.checked })}
          className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer accent-link"
        />
        <span className="font-semibold">{b.accessConfirm}</span>
      </label>

      <div className="mt-6 flex gap-3">
        <BackBtn onClick={onBack} />
        <PrimaryBtn
          onClick={onNext}
          disabled={!addressOk || !draft.accessConfirmed}
        >
          {b.next}
        </PrimaryBtn>
      </div>
      <InputStyles />
    </section>
  );
}

// STEP 4 — when -------------------------------------------------------------
function StepWhen({
  draft,
  set,
  serviceName,
  onBack,
  onNext,
}: {
  draft: Draft;
  set: (p: Partial<Draft>) => void;
  serviceName: string;
  onBack: () => void;
  onNext: () => void;
}) {
  const b = useBookingText();
  const [days, setDays] = useState<DaySlots[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeDay, setActiveDay] = useState(0);

  const fetchSlots = () => {
    const qs = new URLSearchParams({
      serviceId: draft.serviceId!,
      tier: draft.tier!,
    });
    fetch(`/api/availability?${qs}`)
      .then((r) => r.json())
      .then((d) => {
        const loaded: DaySlots[] = d.days ?? [];
        setDays(loaded);
        // A time saved earlier (even days ago) only stays picked if it's
        // still open; otherwise the visitor chooses again.
        const at = loaded.findIndex((day) => day.slots.some((s) => s.start === draft.slotStart));
        if (at === -1) {
          if (draft.slotStart) set({ slotStart: null });
          setActiveDay(0);
        } else {
          setActiveDay(at);
        }
      })
      .catch(() => setDays([]))
      .finally(() => setLoading(false));
  };

  // Times load as soon as the step opens (no separate "show times" tap).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(fetchSlots, []);

  const refresh = () => {
    setLoading(true);
    fetchSlots();
  };

  return (
    <section className="pb-4">
      <h1 className="font-[family-name:var(--font-display)] text-2xl font-extrabold">
        {b.when}
      </h1>
      <p className="mt-1 text-sm text-muted">
        {serviceName} · {draft.address}
      </p>

      {loading && (
        <p role="status" className="mt-5 text-muted">
          {b.findingSlots}
        </p>
      )}

      {days && !loading && (
        <div className="mt-5">
          {days.length === 0 ? (
            <div className="rounded-[var(--radius-md)] border border-warning/40 bg-warning/10 p-4 text-sm">
              {b.noSlots}
            </div>
          ) : (
            <>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {days.map((d, i) => (
                  <button
                    key={d.date}
                    onClick={() => setActiveDay(i)}
                    aria-pressed={activeDay === i}
                    className={`shrink-0 rounded-[var(--radius-sm)] border px-3 py-2 text-sm ${
                      activeDay === i
                        ? "border-link bg-accent font-bold text-white"
                        : "border-[var(--color-control)]"
                    }`}
                  >
                    {new Date(d.date + "T12:00:00").toLocaleDateString(b.dateLocale, {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </button>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {days[activeDay]?.slots.map((s) => (
                  <button
                    key={s.start}
                    onClick={() => set({ slotStart: s.start })}
                    aria-pressed={draft.slotStart === s.start}
                    className={`rounded-[var(--radius-sm)] border py-2 text-sm ${
                      draft.slotStart === s.start
                        ? "border-link bg-accent text-white"
                        : "border-[var(--color-control)]"
                    }`}
                  >
                    {draft.slotStart === s.start && <span aria-hidden="true">✓ </span>}
                    {s.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <button
        onClick={refresh}
        disabled={loading}
        className="tap mt-5 w-full rounded-[var(--radius-md)] border border-link px-5 font-semibold text-link disabled:opacity-40"
      >
        {b.refreshTimes}
      </button>

      <div className="mt-6 flex gap-3">
        <BackBtn onClick={onBack} />
        <PrimaryBtn
          onClick={onNext}
          disabled={loading || !draft.slotStart}
        >
          {b.next}
        </PrimaryBtn>
      </div>
      <InputStyles />
    </section>
  );
}

// STEP 5 — your info / request to book ---------------------------------------
function StepConfirm({
  draft,
  set,
  service,
  price,
  onBack,
  onDone,
}: {
  draft: Draft;
  set: (p: Partial<Draft>) => void;
  service: Service;
  price: number;
  onBack: () => void;
  onDone?: () => void;
}) {
  const b = useBookingText();
  const { lang, serviceTranslations } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ ref: string } | null>(null);
  // Deliberately not part of the saved draft: consent is given fresh on every submit.
  const [consent, setConsent] = useState(false);
  // Bot checks. The token is single use, so a failed submit bumps the key to
  // get a fresh one. `website` is a honeypot: hidden from people, so only
  // bots fill it in.
  const [botToken, setBotToken] = useState<string | null>(null);
  const [botKey, setBotKey] = useState(0);
  const [website, setWebsite] = useState("");

  const canSubmit =
    draft.name.trim().length > 0 &&
    phoneDigits(draft.phone) !== null &&
    draft.slotStart &&
    consent &&
    (!TURNSTILE_ON || botToken);

  const submit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: service.id,
          tier: draft.tier,
          addonIds: [],
          slotStart: draft.slotStart,
          address: draft.address,
          waterAccess: draft.accessConfirmed,
          outletAccess: draft.accessConfirmed,
          customer: { name: draft.name, phone: draft.phone, email: draft.email },
          vehicle: {
            year: Number(draft.vehicleYear),
            make: draft.vehicleMake.trim(),
            model: draft.vehicleModel.trim(),
          },
          contactConsent: true,
          turnstileToken: botToken ?? undefined,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? b.genericError);
        // The time got taken (or expired): unpick it so Back leads to a fresh choice.
        if (data.code === "slot_taken") set({ slotStart: null });
        setBotToken(null);
        setBotKey((k) => k + 1);
      } else {
        setDone({ ref: data.ref });
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      setError(b.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <section className="text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-ink text-3xl text-ink">
          ✓
        </div>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-extrabold">
          {b.thanks}
        </h1>
        <p className="mt-2 text-muted">
          {b.confirmSoon} {b.reference}{" "}
          <span className="font-mono text-ink">{done.ref}</span>.
        </p>
        {onDone ? (
          <button
            type="button"
            onClick={onDone}
            className="tap mt-6 inline-flex items-center rounded-[var(--radius-md)] bg-accent px-6 font-bold text-white"
          >
            {b.done}
          </button>
        ) : (
          <Link href="/" className="tap mt-6 inline-flex items-center rounded-[var(--radius-md)] bg-accent px-6 font-bold text-white">
            {b.done}
          </Link>
        )}
      </section>
    );
  }

  const slot = draft.slotStart ? new Date(draft.slotStart) : null;
  const es = lang === "es" ? serviceTranslations[service.id] : undefined;

  return (
    <section>
      <h1 className="font-[family-name:var(--font-display)] text-2xl font-extrabold">
        {b.yourInfo}
      </h1>
      <p className="mt-1 text-xs text-muted">{b.requiredNote}</p>
      <div className="mt-3 grid gap-3">
        <div>
          <label htmlFor="bf-name" className="text-sm font-semibold">
            {b.fullName}
            <Req />
          </label>
          <input id="bf-name" className="input mt-1" autoComplete="name" required value={draft.name} onChange={(e) => set({ name: e.target.value })} />
        </div>
        <div>
          <label htmlFor="bf-phone" className="text-sm font-semibold">
            {b.mobile}
            <Req />
          </label>
          <input id="bf-phone" className="input mt-1" type="tel" inputMode="tel" autoComplete="tel" required value={draft.phone} onChange={(e) => set({ phone: e.target.value })} />
        </div>
        <div>
          <label htmlFor="bf-email" className="text-sm font-semibold">
            {b.email} <span className="font-normal text-muted">{b.optional}</span>
          </label>
          <input id="bf-email" className="input mt-1" type="email" inputMode="email" autoComplete="email" value={draft.email} onChange={(e) => set({ email: e.target.value })} />
        </div>
      </div>

      {/* Summary card */}
      <div className="mt-5 rounded-[var(--radius-md)] border border-border bg-surface p-4 text-sm">
        <Row label={es?.name ?? service.name} value={money(price)} />
        <div className="my-2 border-t border-border" />
        <Row
          label={b.when}
          value={
            slot
              ? slot.toLocaleString(b.dateLocale, {
                  timeZone: BUSINESS_TZ,
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })
              : b.notSelected
          }
        />
        <Row label={b.where} value={draft.address || b.notEntered} />
        <Row
          label={b.vehicle}
          value={`${draft.vehicleYear} ${draft.vehicleMake} ${draft.vehicleModel}`.trim()}
        />
        <div className="my-2 border-t border-border" />
        <Row label={b.total} value={money(price)} bold />
        <p className="mt-1 text-xs text-muted">
          {b.requestNote}
        </p>
      </div>

      <label
        htmlFor="bf-consent"
        className="mt-4 flex cursor-pointer items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-control)] bg-surface p-3 text-xs leading-relaxed"
      >
        <input
          id="bf-consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer accent-link"
        />
        <span>
          <Req />
          {b.consent}
        </span>
      </label>

      {/* Honeypot: off-screen and skipped by keyboards and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Fax
          <input
            type="text"
            name="fax_number"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <TurnstileWidget onToken={setBotToken} resetKey={botKey} />

      {error && (
        <p role="alert" className="mt-3 rounded-[var(--radius-sm)] border border-danger/40 bg-danger/10 p-3 text-sm text-danger-text">
          {error}
        </p>
      )}

      <div className="mt-6 flex gap-3">
        <BackBtn onClick={onBack} />
        <PrimaryBtn onClick={submit} disabled={!canSubmit || submitting}>
          {submitting ? b.sending : b.submit}
        </PrimaryBtn>
      </div>
      <InputStyles />
    </section>
  );
}

function Row({
  label,
  value,
  bold,
  muted,
}: {
  label: string;
  value: string;
  bold?: boolean;
  muted?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between gap-3 py-0.5 ${muted ? "text-muted" : ""}`}>
      <span className={bold ? "font-bold" : ""}>{label}</span>
      <span className={`text-right ${bold ? "font-[family-name:var(--font-display)] text-lg font-extrabold" : ""}`}>
        {value}
      </span>
    </div>
  );
}

// Shared input styling injected once per step (avoids a global .input in CSS).
function InputStyles() {
  return (
    <style>{`
      .input {
        background: var(--color-surface);
        border: 1px solid var(--color-control, var(--color-border));
        border-radius: var(--radius-sm);
        padding: 0.7rem 0.9rem;
        color: var(--color-ink);
        min-height: 48px;
        width: 100%;
      }
      .input:focus { outline: 2px solid var(--color-link); outline-offset: 1px; border-color: var(--color-link); }
      .input::placeholder { color: var(--color-muted); }
    `}</style>
  );
}
