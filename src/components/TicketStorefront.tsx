import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import {
  BOOKING_PHONE_DISPLAY,
  EVENT_INFO,
  SHOW_TICKETS,
  ShowTicket,
  TicketId,
  buildGeneralWhatsAppUrl,
  buildWhatsAppBookingUrl,
  formatPrice,
} from "../data/tickets";

interface TicketStorefrontProps {
  selectedTicketId: TicketId | null;
  onSelectTicket: (id: TicketId) => void;
  quantities: Record<TicketId, number>;
  onChangeQuantity: (id: TicketId, delta: number) => void;
}

function TicketVisual({ ticket }: { ticket: ShowTicket }) {
  const [failed, setFailed] = useState(false);

  if (!ticket.imageUrl || failed) {
    return (
      <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#16151B] via-[#0E0E12] to-[#1A160D] px-6 text-center">
        <span className="font-mono text-xs tracking-[0.18em] text-[#C6A45C]">
          {ticket.code} · {ticket.tier}
        </span>
        <span className="mt-2 font-display text-3xl text-[#F5F2EB]">
          {ticket.title}
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0E12]">
      <img
        src={ticket.imageUrl}
        alt={`${ticket.title} — ${ticket.subtitle}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-[#0E0E12]/25 to-transparent"
      />
    </div>
  );
}

export function TicketStorefront({
  selectedTicketId,
  onSelectTicket,
  quantities,
  onChangeQuantity,
}: TicketStorefrontProps) {
  const selectedTicket =
    SHOW_TICKETS.find((t) => t.id === selectedTicketId) ??
    SHOW_TICKETS[0] ??
    null;
  const selectedQty = selectedTicket ? quantities[selectedTicket.id] ?? 1 : 1;
  const selectedTotal = selectedTicket ? selectedTicket.price * selectedQty : 0;
  const generalWhatsAppUrl = buildGeneralWhatsAppUrl();

  return (
    <main
      id="shows"
      className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12 lg:px-8"
    >
      {/* Editorial VIP Show Hero */}
      <section className="border-b border-white/[0.08] pb-8 sm:pb-12">
        <p className="text-xs font-medium tracking-[0.18em] text-[#C6A45C]">
          {EVENT_INFO.brand} · Exclusive Shows
        </p>

        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#F5F2EB] sm:text-5xl lg:text-[3.75rem]">
          The Show of{" "}
          <span className="italic text-[#DFC07C]">Divine Adventure</span>
        </h1>

        <div className="mt-5 max-w-2xl">
          <p className="font-display text-2xl font-medium text-[#F5F2EB] sm:text-3xl">
            {EVENT_INFO.eventTitle}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#9A958B] sm:text-base">
            {EVENT_INFO.eventSubtitle} — an unforgettable night of live music,
            stage premieres, and contemporary folk artistry in Jamnagar.
          </p>
        </div>

        {/* Essential Event Facts Strip (4 columns desktop / 2x2 mobile) */}
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-white/[0.08] bg-white/[0.08] lg:grid-cols-4">
          <div className="bg-[#0E0E12] p-4 sm:p-5">
            <dt className="text-xs text-[#9A958B]">Headlining Artist</dt>
            <dd className="mt-1.5 font-display text-xl font-semibold text-[#F5F2EB] sm:text-2xl">
              {EVENT_INFO.artist}
            </dd>
            <dd className="mt-0.5 text-xs text-[#C6A45C]">The Next-Gen Dayro</dd>
          </div>

          <div className="bg-[#0E0E12] p-4 sm:p-5">
            <dt className="text-xs text-[#9A958B]">Event Date</dt>
            <dd className="mt-1.5 font-display text-xl font-semibold text-[#F5F2EB] sm:text-2xl">
              {EVENT_INFO.date}
            </dd>
            <dd className="mt-0.5 font-mono text-xs text-[#9A958B] tabular-nums">
              Box Office 5:00 PM · Gates {EVENT_INFO.doorsOpen}
            </dd>
          </div>

          <div className="bg-[#0E0E12] p-4 sm:p-5">
            <dt className="text-xs text-[#9A958B]">Venue</dt>
            <dd className="mt-1.5 font-display text-xl font-semibold text-[#F5F2EB] sm:text-2xl">
              {EVENT_INFO.venueName}
            </dd>
            <dd className="mt-0.5 text-xs text-[#9A958B]">{EVENT_INFO.city}</dd>
          </div>

          <div className="bg-[#0E0E12] p-4 sm:p-5">
            <dt className="text-xs text-[#9A958B]">Booking Contact</dt>
            <dd className="mt-1.5 font-mono text-base font-medium text-[#DFC07C] tabular-nums sm:text-lg">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-[#F5F2EB] underline decoration-[#C6A45C]/40 underline-offset-4"
              >
                {BOOKING_PHONE_DISPLAY}
              </a>
            </dd>
            <dd className="mt-1 text-xs text-[#9A958B]">
              Direct WhatsApp Reservation
            </dd>
          </div>
        </dl>
      </section>

      {/* Show Passes Section */}
      <section
        id="passes"
        aria-label="Exclusive show passes"
        className="mt-10 scroll-mt-20 sm:mt-14"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#C6A45C]">
              VIP Entry Passes
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#F5F2EB] sm:text-4xl">
              Select Your Pass
            </h2>
          </div>
          <p className="text-xs text-[#9A958B]">
            Instant confirmation via WhatsApp · {BOOKING_PHONE_DISPLAY}
          </p>
        </div>

        {SHOW_TICKETS.length === 0 ? (
          <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-md border border-white/[0.08] bg-[#0E0E12] px-6 py-10 text-center sm:flex-row sm:px-8 sm:py-10 sm:text-left">
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-[#C6A45C]">
                TICKET TIERS READY TO PUBLISH
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5F2EB] sm:text-3xl">
                Awaiting Your Pass Categories & Pricing
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#9A958B]">
                Share your pass tiers and pricing anytime to display them here,
                or book directly with the Jamnagar booking desk on WhatsApp.
              </p>
            </div>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#C6A45C] px-6 text-sm font-semibold text-[#060608] transition-colors duration-150 hover:bg-[#DFC07C] whitespace-nowrap shrink-0 sm:h-11 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC07C]"
            >
              <span>Book via WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-2 lg:gap-8">
            {SHOW_TICKETS.map((ticket, index) => {
              const isSelected = selectedTicket?.id === ticket.id;
              const qty = quantities[ticket.id] ?? 1;
              const total = ticket.price * qty;
              const bookUrl = buildWhatsAppBookingUrl(ticket, qty);

              return (
                <motion.article
                  key={ticket.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => onSelectTicket(ticket.id)}
                  className={`group relative flex flex-col overflow-hidden rounded-md border bg-[#0E0E12] transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "border-[#C6A45C]/80"
                      : "border-white/[0.08] hover:border-[#C6A45C]/35"
                  }`}
                >
                  <TicketVisual ticket={ticket} />

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-[#9A958B]">
                        <div className="flex flex-wrap items-center gap-1.5 font-mono tabular-nums sm:gap-2">
                          <span className="text-[#C6A45C]">{ticket.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>{ticket.tier}</span>
                          <span aria-hidden="true">·</span>
                          <span>{ticket.schedule}</span>
                        </div>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#DFC07C] shrink-0">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Selected
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <div>
                          <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F5F2EB] sm:text-3xl">
                            {ticket.title}
                          </h3>
                          <p className="mt-1 text-sm text-[#C8C3B8]">
                            {ticket.subtitle}
                          </p>
                        </div>
                        <div className="flex items-baseline gap-2 sm:block sm:text-right shrink-0">
                          <p className="font-mono text-xl font-medium text-[#DFC07C] tabular-nums">
                            {formatPrice(ticket.price, ticket.currency)}
                          </p>
                          <p className="text-xs text-[#9A958B]">per pass</p>
                        </div>
                      </div>

                      <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-white/[0.07] pt-4 text-xs sm:grid-cols-2 sm:gap-4">
                        <div>
                          <dt className="text-[#9A958B]">Venue & Timing</dt>
                          <dd className="mt-0.5 leading-relaxed text-[#F5F2EB]">
                            {ticket.venue} · {ticket.schedule}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#9A958B]">Pass Privileges</dt>
                          <dd className="mt-0.5 leading-relaxed text-[#F5F2EB]">
                            {ticket.highlights}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div
                      className="mt-6 flex flex-col gap-4 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-between gap-4 sm:justify-start">
                        <div className="flex items-center rounded-sm border border-white/[0.12] bg-[#060608]">
                          <button
                            type="button"
                            aria-label={`Decrease pass count for ${ticket.title}`}
                            onClick={() => {
                              onSelectTicket(ticket.id);
                              onChangeQuantity(ticket.id, -1);
                            }}
                            disabled={qty <= 1}
                            className="flex h-11 w-11 items-center justify-center text-[#F5F2EB] transition-colors duration-150 hover:bg-white/[0.06] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A45C]"
                          >
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          </button>
                          <span
                            aria-live="polite"
                            className="flex h-11 min-w-[2.75rem] items-center justify-center font-mono text-sm font-medium text-[#F5F2EB] tabular-nums"
                          >
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase pass count for ${ticket.title}`}
                            onClick={() => {
                              onSelectTicket(ticket.id);
                              onChangeQuantity(ticket.id, 1);
                            }}
                            disabled={qty >= 12}
                            className="flex h-11 w-11 items-center justify-center text-[#F5F2EB] transition-colors duration-150 hover:bg-white/[0.06] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A45C]"
                          >
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="text-right sm:text-left">
                          <p className="text-xs text-[#9A958B]">Total</p>
                          <p className="font-mono text-base font-medium text-[#F5F2EB] tabular-nums">
                            {formatPrice(total, ticket.currency)}
                          </p>
                        </div>
                      </div>

                      <a
                        href={bookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onSelectTicket(ticket.id)}
                        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-[#C6A45C] px-6 text-sm font-semibold text-[#060608] transition-colors duration-150 hover:bg-[#DFC07C] whitespace-nowrap shrink-0 sm:h-11 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC07C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E12]"
                      >
                        <span>Book Now</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </section>

      {/* Active Selection Summary Bar (shown once passes are active) */}
      {selectedTicket && (
        <section
          aria-label="Selected pass summary"
          className="mt-8 flex flex-col gap-4 rounded-md border border-[#C6A45C]/30 bg-[#0E0E12] p-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div>
            <p className="text-xs text-[#C6A45C]">Selected Show Pass</p>
            <p className="mt-1 font-display text-2xl font-semibold text-[#F5F2EB]">
              {selectedTicket.title}
            </p>
            <p className="mt-0.5 font-mono text-xs text-[#9A958B] tabular-nums sm:text-sm">
              {selectedQty} {selectedQty === 1 ? "Pass" : "Passes"} ·{" "}
              {formatPrice(selectedTicket.price, selectedTicket.currency)} each
              · Total{" "}
              <span className="text-[#DFC07C]">
                {formatPrice(selectedTotal, selectedTicket.currency)}
              </span>
            </p>
          </div>

          <a
            href={buildWhatsAppBookingUrl(selectedTicket, selectedQty)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm border border-[#C6A45C] bg-transparent px-6 text-sm font-semibold text-[#DFC07C] transition-colors duration-150 hover:bg-[#C6A45C] hover:text-[#060608] whitespace-nowrap shrink-0 sm:h-11 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
          >
            <span>Confirm on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>
      )}

      {/* Event Schedule Section */}
      <section
        id="schedule"
        aria-label="Event schedule"
        className="mt-14 scroll-mt-20 border-t border-white/[0.08] pt-12 sm:mt-16 sm:pt-14"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#C6A45C]">
              Evening Programme · {EVENT_INFO.date}
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#F5F2EB] sm:text-4xl">
              Event Schedule
            </h2>
          </div>
          <p className="text-xs text-[#9A958B]">
            {EVENT_INFO.fullVenue}
          </p>
        </div>

        <ol className="mt-8 divide-y divide-white/[0.07] rounded-md border border-white/[0.08] bg-[#0E0E12]">
          {EVENT_INFO.schedule.map((slot) => (
            <li
              key={slot.time}
              className={`flex flex-col gap-1.5 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-8 sm:px-7 sm:py-5 ${
                slot.isHeadliner ? "bg-[#C6A45C]/[0.07]" : ""
              }`}
            >
              <span
                className={`w-24 shrink-0 font-mono text-sm font-medium tabular-nums ${
                  slot.isHeadliner ? "text-[#DFC07C]" : "text-[#C6A45C]"
                }`}
              >
                {slot.time}
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3
                    className={`font-display text-xl font-semibold sm:text-2xl ${
                      slot.isHeadliner ? "text-[#DFC07C]" : "text-[#F5F2EB]"
                    }`}
                  >
                    {slot.title}
                  </h3>
                  {slot.isHeadliner && (
                    <span className="font-mono text-[11px] tracking-[0.12em] text-[#C6A45C]">
                      HEADLINER
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#9A958B] sm:text-sm">
                  {slot.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Venue Guidelines & Official Partners */}
      <section
        id="guidelines"
        aria-label="Venue rules and official partners"
        className="mt-14 scroll-mt-20 grid grid-cols-1 gap-12 border-t border-white/[0.08] pt-12 lg:grid-cols-12 lg:gap-10 sm:mt-16 sm:pt-14"
      >
        {/* Venue & Entry Rules */}
        <div className="lg:col-span-7">
          <p className="text-xs font-medium tracking-[0.14em] text-[#C6A45C]">
            Guest Advisory
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[#F5F2EB] sm:text-4xl">
            Venue & Entry Rules
          </h2>

          <div className="mt-6 divide-y divide-white/[0.07] rounded-md border border-white/[0.08] bg-[#0E0E12]">
            {EVENT_INFO.rules.map((rule) => (
              <div key={rule.number} className="p-5 sm:p-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#C6A45C] tabular-nums">
                    {rule.number}.
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#F5F2EB]">
                    {rule.title}
                  </h3>
                </div>
                <p className="mt-1.5 pl-7 text-xs leading-relaxed text-[#9A958B] sm:text-sm">
                  {rule.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Official Partners */}
        <div id="partners" className="scroll-mt-20 lg:col-span-5">
          <p className="text-xs font-medium tracking-[0.14em] text-[#C6A45C]">
            Presented In Association With
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[#F5F2EB] sm:text-4xl">
            Official Partners
          </h2>

          <dl className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-1">
            {EVENT_INFO.partners.map((partner) => (
              <div
                key={partner.role}
                className="flex flex-col justify-center bg-[#0E0E12] px-5 py-5 sm:px-6"
              >
                <dt className="text-xs text-[#9A958B]">{partner.role}</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-[#F5F2EB]">
                  {partner.name}
                </dd>
              </div>
            ))}
          </dl>

          {/* Direct Booking Contact Card */}
          <div className="mt-6 rounded-md border border-[#C6A45C]/30 bg-[#0E0E12] p-5 sm:p-6">
            <p className="text-xs text-[#C6A45C]">Official Booking Desk</p>
            <p className="mt-1 font-mono text-xl font-medium text-[#F5F2EB] tabular-nums">
              {BOOKING_PHONE_DISPLAY}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#9A958B]">
              For group passes, VIP seating assistance, or event inquiries at{" "}
              {EVENT_INFO.fullVenue}.
            </p>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-[#C6A45C] px-5 text-xs font-semibold text-[#DFC07C] transition-colors duration-150 hover:bg-[#C6A45C] hover:text-[#060608] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
            >
              <span>Message Booking Desk on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
