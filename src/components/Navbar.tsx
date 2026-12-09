import { EVENT_INFO } from "../data/tickets";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#D6E4F5] bg-gradient-to-r from-[#FFFFFF] via-[#F7FBFF] to-[#E6F2FC] shadow-[0_2px_14px_rgba(8,33,77,0.06)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#shows"
          className="font-display text-2xl font-bold tracking-wide text-[#08214D] transition-colors duration-150 hover:text-[#124694] whitespace-nowrap shrink-0 sm:text-[1.7rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#124694]"
        >
          {EVENT_INFO.brand}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Page sections"
          className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wide text-[#24416E]"
        >
          <a
            href="#passes"
            className="transition-colors duration-150 hover:text-[#08214D] hover:underline decoration-[#F4BD1D] decoration-2 underline-offset-8 whitespace-nowrap shrink-0"
          >
            Passes
          </a>
          <a
            href="#schedule"
            className="transition-colors duration-150 hover:text-[#08214D] hover:underline decoration-[#F4BD1D] decoration-2 underline-offset-8 whitespace-nowrap shrink-0"
          >
            Schedule
          </a>
          <a
            href="#guidelines"
            className="transition-colors duration-150 hover:text-[#08214D] hover:underline decoration-[#F4BD1D] decoration-2 underline-offset-8 whitespace-nowrap shrink-0"
          >
            Guidelines
          </a>
          <a
            href="#partners"
            className="transition-colors duration-150 hover:text-[#08214D] hover:underline decoration-[#F4BD1D] decoration-2 underline-offset-8 whitespace-nowrap shrink-0"
          >
            Partners
          </a>
          <a
            href="#enquiry"
            className="transition-colors duration-150 hover:text-[#08214D] hover:underline decoration-[#F4BD1D] decoration-2 underline-offset-8 whitespace-nowrap shrink-0"
          >
            Enquiry
          </a>
        </nav>

        {/* Zone 3: Primary Action */}
        <a
          href="#passes"
          className="inline-flex h-10 items-center rounded-md bg-[#F4BD1D] px-5 text-xs font-bold tracking-wide text-[#071E4A] shadow-[0_4px_14px_rgba(244,189,29,0.35)] transition-colors duration-150 hover:bg-[#FFCE3A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08214D]"
        >
          Book Passes
        </a>
      </div>
    </header>
  );
}
