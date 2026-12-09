import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  X,
} from "lucide-react";
import {
  ENQUIRY_PHONE_DISPLAY,
  EVENT_GALLERY_PHOTOS,
  EVENT_INFO,
  EVENT_POSTER_IMAGE_URL,
  SHOW_TICKETS,
  ShowTicket,
  TicketId,
  formatInr,
  getEnquiryWhatsAppUrl,
} from "../data/tickets";

interface TicketStorefrontProps {
  quantities: Record<TicketId, number>;
  onChangeQuantity: (id: TicketId, delta: number) => void;
  onOpenPaymentQr: (ticket: ShowTicket) => void;
}

export function TicketStorefront({
  quantities,
  onChangeQuantity,
  onOpenPaymentQr,
}: TicketStorefrontProps) {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    if (!lightboxImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxImage]);

  return (
    <main id="shows" className="w-full pb-16 sm:pb-24">
      {/* Full-Bleed Royal Navy & Sunrise Gold Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#061A40] via-[#0B2E6E] to-[#1552A3] text-white">
        {/* Warm golden sunrise radiance echoing the reference horizon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_42%,rgba(244,189,29,0.42)_0%,rgba(245,158,11,0.16)_36%,transparent_66%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-72 w-96 rounded-full bg-[#38BDF8]/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8 lg:pb-24 lg:pt-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Left: Title, Subtitle & Actions */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#F6C324]">
                {EVENT_INFO.brand} · Exclusive Shows
              </p>

              <h1 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
                The Show of{" "}
                <span className="italic text-[#F6C324]">Divine Adventure</span>
              </h1>

              <div className="mt-4 max-w-xl sm:mt-5">
                <p className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  {EVENT_INFO.eventTitle}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#D8E7FA] sm:text-base">
                  {EVENT_INFO.eventSubtitle} — an unforgettable night of live
                  music, stage premieres, and contemporary folk artistry in
                  Jamnagar.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7 sm:gap-4">
                <a
                  href="#passes"
                  className="inline-flex h-12 items-center gap-2 rounded-md bg-[#F4BD1D] px-6 text-xs font-bold tracking-wide text-[#071E4A] shadow-[0_10px_24px_rgba(244,189,29,0.34)] transition-colors duration-150 hover:bg-[#FFCE3A] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Explore Passes</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#schedule"
                  className="inline-flex h-12 items-center rounded-md border border-white/25 bg-white/10 px-5 text-xs font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-white/20 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4BD1D]"
                >
                  View Evening Schedule
                </a>
              </div>
            </div>

            {/* Hero Right (Desktop) / Below Explore Passes (Mobile): Official Main Poster */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: EVENT_POSTER_IMAGE_URL,
                    alt: "Kushal Gadhvi — The Next-Gen Dayro Live in Jamnagar official poster",
                  })
                }
                aria-label="View official event poster in full size"
                className="group relative w-full max-w-[320px] overflow-hidden rounded-xl border-2 border-[#F4BD1D]/85 bg-[#061A40]/50 p-1.5 shadow-[0_24px_54px_-16px_rgba(3,12,32,0.75)] transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer sm:max-w-[350px] lg:max-w-[375px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <img
                  src={EVENT_POSTER_IMAGE_URL}
                  alt="Kushal Gadhvi — The Next-Gen Dayro Live in Jamnagar official poster"
                  className="block h-auto w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Sculptural Wave Transition into Crisp Light Canvas */}
        <div className="relative -mb-px w-full leading-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="block h-8 w-full sm:h-12"
          >
            <path
              d="M0,26 C360,72 1080,0 1440,40 L1440,72 L0,72 Z"
              fill="#F4BD1D"
              opacity="0.88"
            />
            <path
              d="M0,34 C380,76 1080,8 1440,48 L1440,72 L0,72 Z"
              fill="#F4F8FC"
            />
          </svg>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Essential Event Facts Strip (4 columns desktop / 2x2 mobile) */}
        <section aria-label="Event overview" className="relative z-10 -mt-5 sm:-mt-8">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#D6E4F5] bg-[#D6E4F5] shadow-[0_14px_34px_-14px_rgba(8,33,77,0.16)] lg:grid-cols-4">
            <div className="bg-white p-4 sm:p-5">
              <dt className="text-xs font-medium text-[#5A708F]">
                Headlining Artist
              </dt>
              <dd className="mt-1.5 font-display text-xl font-bold text-[#08214D] sm:text-2xl">
                {EVENT_INFO.artist}
              </dd>
              <dd className="mt-0.5 text-xs font-semibold text-[#9A6300]">
                The Next-Gen Dayro
              </dd>
            </div>

            <div className="bg-white p-4 sm:p-5">
              <dt className="text-xs font-medium text-[#5A708F]">Event Date</dt>
              <dd className="mt-1.5 font-display text-xl font-bold text-[#08214D] sm:text-2xl">
                {EVENT_INFO.date}
              </dd>
              <dd className="mt-0.5 font-mono text-xs text-[#475C7A] tabular-nums">
                Box Office 5:00 PM · Gates {EVENT_INFO.doorsOpen}
              </dd>
            </div>

            <div className="bg-white p-4 sm:p-5">
              <dt className="text-xs font-medium text-[#5A708F]">
                Venue & Location
              </dt>
              <dd className="mt-1.5 font-display text-xl font-bold text-[#08214D] sm:text-2xl">
                {EVENT_INFO.venueName}
              </dd>
              <dd className="mt-0.5 text-xs text-[#475C7A]">{EVENT_INFO.city}</dd>
              <dd className="mt-2.5">
                <a
                  href={EVENT_INFO.venueMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#08214D] px-3 text-[11px] font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-[#124694] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4BD1D]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#F6C324]" aria-hidden="true" />
                  <span>Open Location</span>
                </a>
              </dd>
            </div>

            <div className="bg-white p-4 sm:p-5">
              <dt className="text-xs font-medium text-[#5A708F]">
                Enquiry Number
              </dt>
              <dd className="mt-1.5 font-mono text-base font-semibold text-[#124694] tabular-nums sm:text-lg">
                <a
                  href={getEnquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 hover:text-[#08214D] underline decoration-[#F4BD1D] decoration-2 underline-offset-4"
                >
                  {ENQUIRY_PHONE_DISPLAY}
                </a>
              </dd>
              <dd className="mt-1 text-xs font-medium text-[#9A6300]">
                WhatsApp Enquiry Only
              </dd>
            </div>
          </dl>

          {/* Compact 4-Photo Live Show Moments Strip directly below Event Details */}
          <div
            aria-label="Live performance highlights"
            className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:grid-cols-4 sm:gap-3.5"
          >
            {EVENT_GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() =>
                  setLightboxImage({ src: photo.src, alt: photo.alt })
                }
                aria-label={`View live show photo ${idx + 1}`}
                className="group overflow-hidden rounded-lg border border-[#D6E4F5] bg-white p-1 shadow-[0_8px_22px_-12px_rgba(8,33,77,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#124694]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124694]"
              >
                <div className="aspect-[3/2] w-full overflow-hidden rounded-md bg-[#08214D]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`h-full w-full object-cover ${photo.objectPositionClass} transition-transform duration-300 group-hover:scale-105`}
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Available Passes & Prices Section */}
        <section
          id="passes"
          aria-label="Available passes and prices"
          className="mt-12 scroll-mt-20 sm:mt-16"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#9A6300]">
                Available Passes & Prices
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#08214D] sm:text-4xl">
                Select Your Pass
              </h2>
            </div>
            <p className="text-xs font-medium text-[#475C7A]">
              Tap any pass to enter your details, pay via QR & confirm on WhatsApp
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {SHOW_TICKETS.map((ticket, index) => {
              const qty = quantities[ticket.id] ?? 1;
              const total = ticket.price * qty;
              const isVip = Boolean(ticket.featured);

              return (
                <motion.article
                  key={ticket.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: index * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => onOpenPaymentQr(ticket)}
                  className={`group relative flex flex-col justify-between rounded-xl border p-5 transition-all duration-200 cursor-pointer sm:p-6 ${
                    isVip
                      ? "border-[#F4BD1D] bg-gradient-to-br from-[#071E4A] via-[#0B2E6E] to-[#124694] text-white shadow-[0_18px_36px_-14px_rgba(8,33,77,0.38)] hover:-translate-y-0.5"
                      : "border-[#D6E4F5] bg-white text-[#08214D] shadow-[0_10px_28px_-14px_rgba(8,33,77,0.14)] hover:-translate-y-0.5 hover:border-[#124694]/50"
                  }`}
                >
                  <div>
                    {/* Quiet metadata row */}
                    <div
                      className={`flex items-center justify-between gap-3 font-mono text-[11px] font-medium tracking-[0.12em] ${
                        isVip ? "text-[#C8DCF7]" : "text-[#5A708F]"
                      }`}
                    >
                      <span className={isVip ? "text-[#F6C324]" : "text-[#9A6300]"}>
                        {ticket.code}
                      </span>
                      <span>{ticket.tier}</span>
                    </div>

                    {/* Pass Name & Subtitle */}
                    <h3
                      className={`mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl ${
                        isVip ? "text-white" : "text-[#08214D]"
                      }`}
                    >
                      {ticket.title}
                    </h3>
                    <p
                      className={`mt-1 text-xs sm:text-sm ${
                        isVip ? "text-[#D8E7FA]" : "text-[#475C7A]"
                      }`}
                    >
                      {ticket.subtitle}
                    </p>

                    {/* Price */}
                    <div
                      className={`mt-5 flex items-baseline gap-2 border-t pt-4 ${
                        isVip ? "border-white/15" : "border-[#E3ECF7]"
                      }`}
                    >
                      <span
                        className={`font-mono text-2xl font-semibold tabular-nums sm:text-3xl ${
                          isVip ? "text-[#F6C324]" : "text-[#08214D]"
                        }`}
                      >
                        {formatInr(ticket.price)}
                      </span>
                      <span
                        className={`text-xs ${
                          isVip ? "text-[#C8DCF7]" : "text-[#5A708F]"
                        }`}
                      >
                        {ticket.unitLabel}
                      </span>
                    </div>

                    <p
                      className={`mt-3 text-xs leading-relaxed ${
                        isVip ? "text-[#D8E7FA]" : "text-[#475C7A]"
                      }`}
                    >
                      {ticket.highlights}
                    </p>
                  </div>

                  {/* Quantity Stepper + Open Payment QR CTA */}
                  <div
                    className={`mt-6 space-y-3 border-t pt-5 ${
                      isVip ? "border-white/15" : "border-[#E3ECF7]"
                    }`}
                  >
                    <div
                      className="flex items-center justify-between gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div
                        className={`flex items-center rounded-md border ${
                          isVip
                            ? "border-white/20 bg-[#061A40]/70"
                            : "border-[#CBD9EB] bg-[#F4F8FC]"
                        }`}
                      >
                        <button
                          type="button"
                          aria-label={`Decrease quantity for ${ticket.title}`}
                          onClick={() => onChangeQuantity(ticket.id, -1)}
                          disabled={qty <= 1}
                          className={`flex h-10 w-10 items-center justify-center transition-colors duration-150 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-1 ${
                            isVip
                              ? "text-white hover:bg-white/10 focus-visible:ring-[#F4BD1D]"
                              : "text-[#08214D] hover:bg-[#E4EEF9] focus-visible:ring-[#124694]"
                          }`}
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span
                          aria-live="polite"
                          className={`flex h-10 min-w-[2.5rem] items-center justify-center font-mono text-sm font-semibold tabular-nums ${
                            isVip ? "text-white" : "text-[#08214D]"
                          }`}
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity for ${ticket.title}`}
                          onClick={() => onChangeQuantity(ticket.id, 1)}
                          disabled={qty >= 20}
                          className={`flex h-10 w-10 items-center justify-center transition-colors duration-150 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-1 ${
                            isVip
                              ? "text-white hover:bg-white/10 focus-visible:ring-[#F4BD1D]"
                              : "text-[#08214D] hover:bg-[#E4EEF9] focus-visible:ring-[#124694]"
                          }`}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p
                          className={`text-[11px] ${
                            isVip ? "text-[#C8DCF7]" : "text-[#5A708F]"
                          }`}
                        >
                          Total
                        </p>
                        <p
                          className={`font-mono text-sm font-semibold tabular-nums ${
                            isVip ? "text-white" : "text-[#08214D]"
                          }`}
                        >
                          {formatInr(total)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenPaymentQr(ticket);
                      }}
                      className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-md px-5 text-xs font-bold tracking-wide transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 ${
                        isVip
                          ? "bg-[#F4BD1D] text-[#071E4A] shadow-[0_6px_18px_rgba(244,189,29,0.3)] hover:bg-[#FFCE3A] focus-visible:ring-white"
                          : "bg-[#08214D] text-white hover:bg-[#124694] focus-visible:ring-[#F4BD1D]"
                      }`}
                    >
                      <QrCode className="h-4 w-4" aria-hidden="true" />
                      <span>Pay via QR · {formatInr(total)}</span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Event Schedule Section */}
        <section
          id="schedule"
          aria-label="Event schedule"
          className="mt-14 scroll-mt-20 border-t border-[#D6E4F5] pt-12 sm:mt-16 sm:pt-14"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#9A6300]">
                Evening Programme · {EVENT_INFO.date}
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#08214D] sm:text-4xl">
                Event Schedule
              </h2>
            </div>
            <p className="text-xs font-medium text-[#475C7A]">
              {EVENT_INFO.fullVenue}
            </p>
          </div>

          <ol className="mt-8 divide-y divide-[#E3ECF7] overflow-hidden rounded-xl border border-[#D6E4F5] bg-white shadow-[0_10px_28px_-14px_rgba(8,33,77,0.12)]">
            {EVENT_INFO.schedule.map((slot) => (
              <li
                key={slot.time}
                className={`flex flex-col gap-1.5 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-8 sm:px-7 sm:py-5 ${
                  slot.isHeadliner ? "bg-[#FFF9E6]" : ""
                }`}
              >
                <span
                  className={`w-24 shrink-0 font-mono text-sm font-semibold tabular-nums ${
                    slot.isHeadliner ? "text-[#9A6300]" : "text-[#124694]"
                  }`}
                >
                  {slot.time}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3
                      className={`font-display text-xl font-bold sm:text-2xl ${
                        slot.isHeadliner ? "text-[#08214D]" : "text-[#08214D]"
                      }`}
                    >
                      {slot.title}
                    </h3>
                    {slot.isHeadliner && (
                      <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#9A6300]">
                        HEADLINER
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#475C7A] sm:text-sm">
                    {slot.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Venue Guidelines, Official Partners & Enquiry Desk */}
        <section
          id="guidelines"
          aria-label="Venue rules, official partners, and enquiry details"
          className="mt-14 scroll-mt-20 grid grid-cols-1 gap-12 border-t border-[#D6E4F5] pt-12 lg:grid-cols-12 lg:gap-10 sm:mt-16 sm:pt-14"
        >
          {/* Venue & Entry Rules */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#9A6300]">
              Guest Advisory
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#08214D] sm:text-4xl">
              Venue & Entry Rules
            </h2>

            <div className="mt-6 divide-y divide-[#E3ECF7] overflow-hidden rounded-xl border border-[#D6E4F5] bg-white shadow-[0_10px_28px_-14px_rgba(8,33,77,0.12)]">
              {EVENT_INFO.rules.map((rule) => (
                <div key={rule.number} className="p-5 sm:p-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-[#9A6300] tabular-nums">
                      {rule.number}.
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#08214D]">
                      {rule.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-xs leading-relaxed text-[#475C7A] sm:text-sm">
                    {rule.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Official Partners & Enquiry Contact */}
          <div id="partners" className="scroll-mt-20 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#9A6300]">
              Presented In Association With
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#08214D] sm:text-4xl">
              Official Partners
            </h2>

            <dl className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#D6E4F5] bg-[#D6E4F5] shadow-[0_10px_28px_-14px_rgba(8,33,77,0.12)] sm:grid-cols-2 lg:grid-cols-1">
              {EVENT_INFO.partners.map((partner) => (
                <div
                  key={partner.role}
                  className="flex flex-col justify-center bg-white px-5 py-5 sm:px-6"
                >
                  <dt className="text-xs font-medium text-[#5A708F]">
                    {partner.role}
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-[#08214D]">
                    {partner.name}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Dedicated Enquiry Number Card — Royal Navy & Gold Accent */}
            <div
              id="enquiry"
              className="mt-6 scroll-mt-20 rounded-xl border border-[#F4BD1D]/70 bg-gradient-to-br from-[#071E4A] via-[#0B2E6E] to-[#124694] p-5 text-white shadow-[0_16px_34px_-14px_rgba(8,33,77,0.38)] sm:p-6"
            >
              <p className="text-xs font-semibold tracking-wide text-[#F6C324]">
                Official Enquiry Number
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                {ENQUIRY_PHONE_DISPLAY}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D8E7FA]">
                For group passes (10+ members), VIP seating queries, or event
                information at {EVENT_INFO.fullVenue}.
              </p>
              <a
                href={getEnquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#F4BD1D] px-5 text-xs font-bold text-[#071E4A] shadow-[0_6px_18px_rgba(244,189,29,0.3)] transition-colors duration-150 hover:bg-[#FFCE3A] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp for Enquiry</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Fullscreen Photo Preview Lightbox */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A40]/90 p-4 backdrop-blur-xs"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close photo preview"
            className="fixed right-4 top-4 flex h-11 w-11 items-center justify-center rounded-md border border-white/25 bg-[#061A40]/80 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4BD1D]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={lightboxImage.src}
            alt={lightboxImage.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88dvh] max-w-[94vw] rounded-xl border-2 border-[#F4BD1D]/70 bg-[#061A40] object-contain shadow-2xl"
          />
        </div>
      )}
    </main>
  );
}
