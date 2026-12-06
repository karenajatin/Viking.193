import { ArrowUpRight } from "lucide-react";
import {
  EVENT_INFO,
  ShowTicket,
  buildGeneralWhatsAppUrl,
  buildWhatsAppBookingUrl,
  formatPrice,
} from "../data/tickets";

interface NavbarProps {
  selectedTicket: ShowTicket | null;
  selectedQuantity: number;
}

export function Navbar({ selectedTicket, selectedQuantity }: NavbarProps) {
  const whatsappUrl = selectedTicket
    ? buildWhatsAppBookingUrl(selectedTicket, selectedQuantity)
    : buildGeneralWhatsAppUrl();
  const total = selectedTicket ? selectedTicket.price * selectedQuantity : 0;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#060608]/95">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#shows"
          className="font-display text-xl font-semibold tracking-wider text-[#F5F2EB] transition-colors duration-150 hover:text-[#DFC07C] whitespace-nowrap shrink-0 sm:text-2xl focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A45C]"
        >
          {EVENT_INFO.brand}
        </a>

        {/* Zone 2: Clean single-line section links */}
        <nav
          aria-label="Page sections"
          className="hidden md:flex items-center gap-6 text-xs font-medium text-[#9A958B]"
        >
          <a
            href="#passes"
            className="transition-colors duration-150 hover:text-[#F5F2EB] whitespace-nowrap shrink-0"
          >
            Passes
          </a>
          <a
            href="#schedule"
            className="transition-colors duration-150 hover:text-[#F5F2EB] whitespace-nowrap shrink-0"
          >
            Schedule
          </a>
          <a
            href="#guidelines"
            className="transition-colors duration-150 hover:text-[#F5F2EB] whitespace-nowrap shrink-0"
          >
            Guidelines
          </a>
          <a
            href="#partners"
            className="transition-colors duration-150 hover:text-[#F5F2EB] whitespace-nowrap shrink-0"
          >
            Partners
          </a>
        </nav>

        {/* Zone 3: Primary Action */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-1.5 rounded-sm border border-[#C6A45C]/65 bg-[#C6A45C]/10 px-3.5 text-xs font-semibold tracking-wide text-[#DFC07C] transition-colors duration-150 hover:bg-[#C6A45C] hover:text-[#060608] whitespace-nowrap shrink-0 sm:px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A45C]"
        >
          <span>
            {selectedTicket
              ? `Book · ${formatPrice(total, selectedTicket.currency)}`
              : "Book Now"}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
