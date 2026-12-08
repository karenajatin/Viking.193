/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import {
  ENQUIRY_PHONE_DISPLAY,
  ShowTicket,
  TicketId,
  getEnquiryWhatsAppUrl,
} from "./data/tickets";
import { Navbar } from "./components/Navbar";
import { TicketStorefront } from "./components/TicketStorefront";
import { PaymentQrModal } from "./components/PaymentQrModal";

export default function App() {
  const [activePaymentTicket, setActivePaymentTicket] =
    useState<ShowTicket | null>(null);
  const [quantities, setQuantities] = useState<Record<TicketId, number>>({
    normal_pass: 1,
    couple_pass: 1,
    group_booking: 1,
    n_card_pass: 1,
    n_card_vip_pass: 1,
  });

  const handleChangeQuantity = (id: TicketId, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] ?? 1;
      const next = Math.min(20, Math.max(1, current + delta));
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="min-h-dvh bg-[#060608] text-[#F5F2EB] flex flex-col">
      <Navbar />

      <div className="flex-1">
        <TicketStorefront
          quantities={quantities}
          onChangeQuantity={handleChangeQuantity}
          onOpenPaymentQr={setActivePaymentTicket}
        />
      </div>

      <PaymentQrModal
        ticket={activePaymentTicket}
        quantity={
          activePaymentTicket ? quantities[activePaymentTicket.id] ?? 1 : 1
        }
        onChangeQuantity={(delta) => {
          if (activePaymentTicket) {
            handleChangeQuantity(activePaymentTicket.id, delta);
          }
        }}
        onClose={() => setActivePaymentTicket(null)}
      />

      <footer className="border-t border-white/[0.07] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center text-xs text-[#7D786F] sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <span>Viking.193 · The Show of Divine Adventure</span>
          <a
            href={getEnquiryWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[#9A958B] transition-colors hover:text-[#DFC07C] tabular-nums"
          >
            WhatsApp Enquiry: {ENQUIRY_PHONE_DISPLAY}
          </a>
        </div>
      </footer>
    </div>
  );
}
