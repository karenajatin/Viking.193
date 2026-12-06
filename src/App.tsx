/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { TRAVEL_TICKETS, TicketId } from "./data/tickets";
import { Navbar } from "./components/Navbar";
import { TicketStorefront } from "./components/TicketStorefront";

export default function App() {
  const [selectedTicketId, setSelectedTicketId] =
    useState<TicketId>("amalfi_coast");
  const [quantities, setQuantities] = useState<Record<TicketId, number>>({
    amalfi_coast: 2,
    swiss_alps: 2,
    kyoto_private: 2,
    maldives_atoll: 2,
  });

  const selectedTicket =
    TRAVEL_TICKETS.find((t) => t.id === selectedTicketId) ?? TRAVEL_TICKETS[0];
  const selectedQuantity = quantities[selectedTicket.id] ?? 1;

  const handleChangeQuantity = (id: TicketId, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] ?? 1;
      const next = Math.min(12, Math.max(1, current + delta));
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="min-h-screen bg-[#060608] text-[#F5F2EB] flex flex-col">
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
          <span>Aurelia Voyages · Private Travel Tickets</span>
          <span>Instant booking confirmation via WhatsApp</span>
        </div>
      </footer>
    </div>
  );
}
