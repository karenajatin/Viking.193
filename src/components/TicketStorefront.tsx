import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Minus, Plus } from "lucide-react";
import {
  TRAVEL_TICKETS,
  TicketId,
  TravelTicket,
  buildWhatsAppBookingUrl,
  formatCurrency,
} from "../data/tickets";

interface TicketStorefrontProps {
  selectedTicketId: TicketId;
  onSelectTicket: (id: TicketId) => void;
  quantities: Record<TicketId, number>;
  onChangeQuantity: (id: TicketId, delta: number) => void;
}

function TicketImage({ ticket }: { ticket: TravelTicket }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#16151B] via-[#0E0E12] to-[#1A160D] px-6 text-center">
        <span className="font-mono text-xs tracking-widest text-[#C6A45C]">
          {ticket.code} · {ticket.routeCode}
        </span>
        <span className="mt-2 font-display text-3xl text-[#F5F2EB]">
          {ticket.destination}
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0E12]">
      <img
        src={ticket.imageUrl}
        alt={`${ticket.destination}, ${ticket.country} — ${ticket.subtitle}`}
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
    TRAVEL_TICKETS.find((t) => t.id === selectedTicketId) ?? TRAVEL_TICKETS[0];
  const selectedQty = quantities[selectedTicket.id] ?? 1;
  const selectedTotal = selectedTicket.price * selectedQty;
  const activeWhatsAppUrl = buildWhatsAppBookingUrl(selectedTicket, selectedQty);

  return (
    <main
      id="tickets"
      className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8"
    >
      {/* Clean Minimalist Header */}
      <section className="border-b border-white/[0.08] pb-8 sm:pb-10">
        <p className="text-xs font-medium tracking-[0.14em] text-[#C6A45C]">
          Private Travel Passes · Direct WhatsApp Booking
        </p>
        <h1 className="mt-2.5 max-w-3xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-[#F5F2EB] sm:text-5xl lg:text-[3.5rem]">
          Select your destination and reserve directly on WhatsApp.
        </h1>
        <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#9A958B] sm:text-base">
          Choose your preferred travel ticket, adjust the number of guests, and
          tap Book Now to open WhatsApp with your order details ready.
        </p>
      </section>

      {/* Exactly 4 Luxury Travel Ticket Cards */}
      <section aria-label="Travel ticket options" className="mt-8 sm:mt-10">
        <div className="grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-2 lg:gap-8">
          {TRAVEL_TICKETS.map((ticket, index) => {
            const isSelected = ticket.id === selectedTicketId;
            const qty = quantities[ticket.id] ?? 1;
            const total = ticket.price * qty;
            const bookUrl = buildWhatsAppBookingUrl(ticket, qty);

            return (
              <motion.article
                key={ticket.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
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
                <TicketImage ticket={ticket} />

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <div className="flex items-center justify-between gap-3 text-xs text-[#9A958B]">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono tabular-nums sm:gap-2">
                        <span className="text-[#C6A45C]">{ticket.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ticket.routeCode}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ticket.duration}</span>
                      </div>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#DFC07C] shrink-0">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Selected
                        </span>
                      )}
                    </div>

                    {/* Destination & Unit Price */}
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <div>
                        <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F5F2EB] sm:text-3xl">
                          {ticket.destination}
                          <span className="font-normal text-[#9A958B]">
                            , {ticket.country}
                          </span>
                        </h2>
                        <p className="mt-1 text-sm text-[#C8C3B8]">
                          {ticket.subtitle}
                        </p>
                      </div>
                      <div className="flex items-baseline gap-2 sm:block sm:text-right shrink-0">
                        <p className="font-mono text-xl font-medium text-[#DFC07C] tabular-nums">
                          {formatCurrency(ticket.price)}
                        </p>
                        <p className="text-xs text-[#9A958B]">per guest</p>
                      </div>
                    </div>

                    {/* Travel Details */}
                    <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-white/[0.07] pt-4 text-xs sm:grid-cols-2 sm:gap-4">
                      <div>
                        <dt className="text-[#9A958B]">Cabin & Boarding</dt>
                        <dd className="mt-0.5 leading-relaxed text-[#F5F2EB]">
                          {ticket.cabinClass} · {ticket.departureWindow}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#9A958B]">Private Transfer</dt>
                        <dd className="mt-0.5 leading-relaxed text-[#F5F2EB]">
                          {ticket.transferNote}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Quantity Stepper & Direct WhatsApp Book Now Button */}
                  <div
                    className="mt-6 flex flex-col gap-4 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between gap-4 sm:justify-start">
                      <div className="flex items-center rounded-sm border border-white/[0.12] bg-[#060608]">
                        <button
                          type="button"
                          aria-label={`Decrease quantity for ${ticket.destination}`}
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
                          aria-label={`Increase quantity for ${ticket.destination}`}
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
                          {formatCurrency(total)}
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
      </section>

      {/* Active Selection Summary Bar */}
      <section
        aria-label="Selected ticket summary"
        className="mt-8 flex flex-col gap-4 rounded-md border border-[#C6A45C]/30 bg-[#0E0E12] p-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:p-6"
      >
        <div>
          <p className="text-xs text-[#C6A45C]">Selected Reservation</p>
          <p className="mt-1 font-display text-2xl font-semibold text-[#F5F2EB]">
            {selectedTicket.destination}, {selectedTicket.country}
          </p>
          <p className="mt-0.5 font-mono text-xs text-[#9A958B] tabular-nums sm:text-sm">
            {selectedQty} {selectedQty === 1 ? "Guest" : "Guests"} ·{" "}
            {formatCurrency(selectedTicket.price)} each · Total{" "}
            <span className="text-[#DFC07C]">{formatCurrency(selectedTotal)}</span>
          </p>
        </div>

        <a
          href={activeWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm border border-[#C6A45C] bg-transparent px-6 text-sm font-semibold text-[#DFC07C] transition-colors duration-150 hover:bg-[#C6A45C] hover:text-[#060608] whitespace-nowrap shrink-0 sm:h-11 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
        >
          <span>Confirm on WhatsApp</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </section>
    </main>
  );
}
