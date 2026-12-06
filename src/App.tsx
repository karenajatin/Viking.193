/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { SHOW_TICKETS, TicketId } from "./data/tickets";
import { Navbar } from "./components/Navbar";
import { TicketStorefront } from "./components/TicketStorefront";

export default function App() {
  const [selectedTicketId, setSelectedTicketId] = useState<TicketId | null>(
    SHOW_TICKETS[0]?.id ?? null
  );
  const [quantities, setQuantities] = useState<Record<TicketId, number>>({});

  const selectedTicket =
    SHOW_TICKETS.find((t) => t.id === selectedTicketId) ??
    SHOW_TICKETS[0] ??
    null;
  const selectedQuantity = selectedTicket
    ? quantities[selectedTicket.id] ?? 1
    : 1;

  const handleChangeQuantity = (id: TicketId, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] ?? 1;
      const next = Math.min(12, Math.max(1, current + delta));
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="min-h-dvh bg-[#060608] text-[#F5F2EB] flex flex-col">
      <Navbar
        selectedTicket={selectedTicket}
        selectedQuantity={selectedQuantity}
      />

      <div className="flex-1">
        <TicketStorefront
          selectedTicketId={selectedTicketId}
          onSelectTicket={setSelectedTicketId}
          quantities={quantities}
          onChangeQuantity={handleChangeQuantity}
        />
      </div>

      <footer className="border-t border-white/[0.07] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center text-xs text-[#7D786F] sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <span>Viking.193 · The Show of Divine Adventure</span>
          <span>Direct VIP pass booking via WhatsApp</span>
        </div>
      </footer>
    </div>
  );
}
