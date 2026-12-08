import { motion } from "motion/react";
import { MessageCircle, Minus, Plus, QrCode } from "lucide-react";
import {
  ENQUIRY_PHONE_DISPLAY,
  EVENT_INFO,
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
            <dd className="mt-0.5 text-xs text-[#C6A45C]">
              The Next-Gen Dayro
            </dd>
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
            <dt className="text-xs text-[#9A958B]">Enquiry Number</dt>
            <dd className="mt-1.5 font-mono text-base font-medium text-[#DFC07C] tabular-nums sm:text-lg">
              <a
                href={getEnquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-[#F5F2EB] underline decoration-[#C6A45C]/40 underline-offset-4"
              >
                {ENQUIRY_PHONE_DISPLAY}
              </a>
            </dd>
            <dd className="mt-1 text-xs text-[#9A958B]">
              WhatsApp Enquiry Only
            </dd>
          </div>
        </dl>
      </section>

      {/* Available Passes & Prices Section */}
      <section
        id="passes"
        aria-label="Available passes and prices"
        className="mt-10 scroll-mt-20 sm:mt-14"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#C6A45C]">
              Available Passes & Prices
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#F5F2EB] sm:text-4xl">
              Select Your Pass
            </h2>
          </div>
          <p className="text-xs text-[#9A958B]">
            Tap any pass to open the Payment QR Code
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {SHOW_TICKETS.map((ticket, index) => {
            const qty = quantities[ticket.id] ?? 1;
            const total = ticket.price * qty;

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
                className={`group relative flex flex-col justify-between rounded-md border bg-[#0E0E12] p-5 transition-colors duration-200 cursor-pointer sm:p-6 ${
                  ticket.featured
                    ? "border-[#C6A45C]/70 hover:border-[#DFC07C]"
                    : "border-white/[0.08] hover:border-[#C6A45C]/50"
                }`}
              >
                <div>
                  {/* Quiet metadata row */}
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.12em] text-[#9A958B]">
                    <span className="text-[#C6A45C]">{ticket.code}</span>
                    <span>{ticket.tier}</span>
                  </div>

                  {/* Pass Name & Subtitle */}
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F2EB] sm:text-3xl">
                    {ticket.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#C8C3B8] sm:text-sm">
                    {ticket.subtitle}
                  </p>

                  {/* Price */}
                  <div className="mt-5 flex items-baseline gap-2 border-t border-white/[0.07] pt-4">
                    <span className="font-mono text-2xl font-medium text-[#DFC07C] tabular-nums sm:text-3xl">
                      {formatInr(ticket.price)}
                    </span>
                    <span className="text-xs text-[#9A958B]">
                      {ticket.unitLabel}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#9A958B]">
                    {ticket.highlights}
                  </p>
                </div>

                {/* Quantity Stepper + Open Payment QR CTA */}
                <div className="mt-6 space-y-3 border-t border-white/[0.07] pt-5">
                  <div
                    className="flex items-center justify-between gap-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center rounded-sm border border-white/[0.12] bg-[#060608]">
                      <button
                        type="button"
                        aria-label={`Decrease quantity for ${ticket.title}`}
                        onClick={() => onChangeQuantity(ticket.id, -1)}
                        disabled={qty <= 1}
                        className="flex h-10 w-10 items-center justify-center text-[#F5F2EB] transition-colors duration-150 hover:bg-white/[0.06] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A45C]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span
                        aria-live="polite"
                        className="flex h-10 min-w-[2.5rem] items-center justify-center font-mono text-sm font-medium text-[#F5F2EB] tabular-nums"
                      >
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity for ${ticket.title}`}
                        onClick={() => onChangeQuantity(ticket.id, 1)}
                        disabled={qty >= 20}
                        className="flex h-10 w-10 items-center justify-center text-[#F5F2EB] transition-colors duration-150 hover:bg-white/[0.06] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A45C]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-[11px] text-[#9A958B]">Total</p>
                      <p className="font-mono text-sm font-medium text-[#F5F2EB] tabular-nums">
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
                    className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm px-5 text-xs font-semibold tracking-wide transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFC07C] ${
                      ticket.featured
                        ? "bg-[#C6A45C] text-[#060608] hover:bg-[#DFC07C]"
                        : "border border-[#C6A45C]/65 bg-[#C6A45C]/10 text-[#DFC07C] hover:bg-[#C6A45C] hover:text-[#060608]"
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
          <p className="text-xs text-[#9A958B]">{EVENT_INFO.fullVenue}</p>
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

      {/* Venue Guidelines, Official Partners & Enquiry Desk */}
      <section
        id="guidelines"
        aria-label="Venue rules, official partners, and enquiry details"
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

        {/* Official Partners & Enquiry Contact */}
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

          {/* Dedicated Enquiry Number Card */}
          <div
            id="enquiry"
            className="mt-6 scroll-mt-20 rounded-md border border-[#C6A45C]/30 bg-[#0E0E12] p-5 sm:p-6"
          >
            <p className="text-xs text-[#C6A45C]">Official Enquiry Number</p>
            <p className="mt-1 font-mono text-xl font-medium text-[#F5F2EB] tabular-nums">
              {ENQUIRY_PHONE_DISPLAY}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#9A958B]">
              For group passes (10+ members), VIP seating queries, or event
              information at {EVENT_INFO.fullVenue}.
            </p>
            <a
              href={getEnquiryWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-[#C6A45C] px-5 text-xs font-semibold text-[#DFC07C] transition-colors duration-150 hover:bg-[#C6A45C] hover:text-[#060608] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp for Enquiry</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
