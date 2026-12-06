import { ArrowUpRight } from "lucide-react";
import {
  TravelTicket,
  buildWhatsAppBookingUrl,
  formatCurrency,
} from "../data/tickets";

interface NavbarProps {
  selectedTicket: TravelTicket;
  selectedQuantity: number;
}

export function Navbar({ selectedTicket, selectedQuantity }: NavbarProps) {
  const whatsappUrl = buildWhatsAppBookingUrl(selectedTicket, selectedQuantity);
  const total = selectedTicket.price * selectedQuantity;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#060608]/95">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6 lg:px-8">
        <a
          href="#tickets"
          className="font-display text-xl font-semibold tracking-wide text-[#F5F2EB] transition-colors duration-150 hover:text-[#DFC07C] whitespace-nowrap shrink-0 sm:text-2xl focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A45C]"
        >
          Aurelia Voyages
        </a>

        <div className="hidden md:flex items-center gap-2 text-xs text-[#9A958B] whitespace-nowrap shrink-0">
          <span className="text-[#F5F2EB]">{selectedTicket.destination}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {selectedQuantity} {selectedQuantity === 1 ? "Guest" : "Guests"}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-[#DFC07C] tabular-nums">
            {formatCurrency(total)}
          </span>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-[#C6A45C]/65 bg-[#C6A45C]/10 px-3.5 text-xs font-semibold tracking-wide text-[#DFC07C] transition-colors duration-150 hover:bg-[#C6A45C] hover:text-[#060608] whitespace-nowrap shrink-0 sm:px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
        >
          <span>Book Now</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
