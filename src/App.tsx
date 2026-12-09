/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import {
  ENQUIRY_PHONE_DISPLAY,
  ShowTicket,
  TicketId,
  getEnquiryWhatsAppUrl,
} from "./data/tickets";
import { Navbar } from "./components/Navbar";
import { TicketStorefront } from "./components/TicketStorefront";
import { PaymentQrModal } from "./components/PaymentQrModal";
import { trackSiteVisit } from "./lib/firebase";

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

  useEffect(() => {
    void trackSiteVisit();
  }, []);

  const handleChangeQuantity = (id: TicketId, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] ?? 1;
      const next = Math.min(20, Math.max(1, current + delta));
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="min-h-dvh bg-[#F4F8FC] text-[#08214D] flex flex-col">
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

      <footer className="border-t-2 border-[#F4BD1D] bg-gradient-to-r from-[#061A40] via-[#082458] to-[#0B2E6E] py-7 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center text-xs sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 sm:justify-start">
            <span className="font-display text-lg font-bold tracking-wide text-white">
              Viking.193
            </span>
            <span aria-hidden="true" className="text-[#F4BD1D]">
              ·
            </span>
            <span className="text-[#C8DCF7]">
              The Show of Divine Adventure
            </span>
          </div>
          <a
            href={getEnquiryWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono font-medium text-[#F6C324] transition-colors hover:text-white tabular-nums"
          >
            WhatsApp Enquiry: {ENQUIRY_PHONE_DISPLAY}
          </a>
        </div>
      </footer>
    </div>
  );
}
