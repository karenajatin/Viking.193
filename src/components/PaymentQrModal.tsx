import { useEffect } from "react";
import { MessageCircle, Minus, Plus, X } from "lucide-react";
import {
  ENQUIRY_PHONE_DISPLAY,
  EVENT_INFO,
  PAYMENT_QR_IMAGE_URL,
  ShowTicket,
  formatInr,
  getEnquiryWhatsAppUrl,
} from "../data/tickets";

interface PaymentQrModalProps {
  ticket: ShowTicket | null;
  quantity: number;
  onChangeQuantity: (delta: number) => void;
  onClose: () => void;
}

export function PaymentQrModal({
  ticket,
  quantity,
  onChangeQuantity,
  onClose,
}: PaymentQrModalProps) {
  useEffect(() => {
    if (!ticket) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [ticket, onClose]);

  if (!ticket) return null;

  const totalAmount = ticket.price * quantity;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-md border border-[#C6A45C]/45 bg-[#0E0E12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#0E0E12] px-5 py-4 sm:px-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#C6A45C]">
              {ticket.code} · {ticket.tier}
            </p>
            <h3
              id="payment-modal-title"
              className="mt-1 font-display text-2xl font-semibold text-[#F5F2EB] sm:text-3xl"
            >
              {ticket.title}
            </h3>
            <p className="mt-0.5 text-xs text-[#9A958B]">
              {EVENT_INFO.date} · {EVENT_INFO.fullVenue}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment QR dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/[0.1] text-[#9A958B] transition-colors duration-150 hover:border-[#C6A45C]/50 hover:text-[#F5F2EB] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A45C]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="px-5 py-4 sm:px-6 sm:py-5">
          {/* Quantity & Live Payable Summary */}
          <div className="flex items-center justify-between gap-4 rounded-sm border border-white/[0.08] bg-[#060608] px-4 py-3">
            <div>
              <p className="text-[11px] text-[#9A958B]">
                Quantity ({ticket.unitLabel})
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => onChangeQuantity(-1)}
                  disabled={quantity <= 1}
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/[0.12] bg-[#0E0E12] text-[#F5F2EB] transition-colors hover:border-[#C6A45C]/60 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="min-w-[2rem] text-center font-mono text-sm font-medium text-[#F5F2EB] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => onChangeQuantity(1)}
                  disabled={quantity >= 20}
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/[0.12] bg-[#0E0E12] text-[#F5F2EB] transition-colors hover:border-[#C6A45C]/60 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[11px] text-[#9A958B]">Total Payable</p>
              <p className="mt-1 font-mono text-2xl font-medium text-[#DFC07C] tabular-nums">
                {formatInr(totalAmount)}
              </p>
              <p className="font-mono text-[11px] text-[#9A958B] tabular-nums">
                {formatInr(ticket.price)} × {quantity}
              </p>
            </div>
          </div>

          {/* Payment QR Code Frame */}
          <div className="mt-4 flex flex-col items-center rounded-sm border border-[#C6A45C]/30 bg-[#060608] p-4 text-center sm:p-5">
            <div className="w-full max-w-[250px] overflow-hidden rounded-md bg-white shadow-lg sm:max-w-[270px]">
              <img
                src={PAYMENT_QR_IMAGE_URL}
                alt={`BharatPe UPI payment QR code for ${ticket.title}`}
                className="block h-auto w-full object-contain"
              />
            </div>

            <p className="mt-3.5 text-xs leading-relaxed text-[#C8C3B8]">
              Scan with any UPI app (GPay, PhonePe, Paytm, BHIM) to pay{" "}
              <span className="font-mono font-medium text-[#DFC07C] tabular-nums">
                {formatInr(totalAmount)}
              </span>{" "}
              for <span className="text-[#F5F2EB]">{ticket.title}</span>.
            </p>
          </div>

          {/* Enquiry Support Line */}
          <div className="mt-4 flex flex-col items-center justify-between gap-2.5 border-t border-white/[0.08] pt-4 text-xs sm:flex-row">
            <span className="text-[#9A958B]">Need help with your pass?</span>
            <a
              href={getEnquiryWhatsAppUrl(
                `Hello Viking.193, I have an enquiry regarding ${ticket.title} (${quantity} × ${formatInr(ticket.price)}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono font-medium text-[#DFC07C] transition-colors hover:text-[#F5F2EB] tabular-nums"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp: {ENQUIRY_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
