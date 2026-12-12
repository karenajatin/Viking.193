import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  X,
} from "lucide-react";
import {
  BookingGuestDetails,
  ENQUIRY_PHONE_DISPLAY,
  EVENT_INFO,
  PAYMENT_QR_IMAGE_URL,
  ShowTicket,
  formatInr,
  getBookingConfirmWhatsAppUrl,
  getEnquiryWhatsAppUrl,
} from "../data/tickets";
import { recordPassBooking } from "../lib/firebase";

interface PaymentQrModalProps {
  ticket: ShowTicket | null;
  quantity: number;
  onChangeQuantity: (delta: number) => void;
  onClose: () => void;
}

type ModalStep = "details" | "payment";

interface FormErrors {
  name?: string;
  mobile?: string;
  email?: string;
}

export function PaymentQrModal({
  ticket,
  quantity,
  onChangeQuantity,
  onClose,
}: PaymentQrModalProps) {
  const [step, setStep] = useState<ModalStep>("details");
  const [guest, setGuest] = useState<BookingGuestDetails>({
    name: "",
    mobile: "",
    email: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const bookingRefIdRef = useRef<string>("");
  const lastProceedSignatureRef = useRef<string>("");

  useEffect(() => {
    if (!ticket) return;
    setStep("details");
    setErrors({});
    bookingRefIdRef.current = `${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 7)}`;
    lastProceedSignatureRef.current = "";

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

  const validateGuest = (data: BookingGuestDetails): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    const digitsOnly = data.mobile.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.mobile = "Please enter a valid 10-digit mobile number.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    return nextErrors;
  };

  const handleDetailsSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateGuest(guest);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    const signature = [
      ticket.id,
      quantity,
      guest.name.trim(),
      guest.mobile.trim(),
      guest.email.trim(),
    ].join("|");

    if (signature !== lastProceedSignatureRef.current) {
      lastProceedSignatureRef.current = signature;
      void recordPassBooking(
        ticket,
        quantity,
        guest,
        "proceeded_to_payment",
        bookingRefIdRef.current
      );
    }

    setStep("payment");
  };

  const confirmWhatsAppUrl = getBookingConfirmWhatsAppUrl(
    ticket,
    quantity,
    guest
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061A40]/75 p-2.5 backdrop-blur-[2px] sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94dvh] w-full max-w-md flex-col overflow-hidden rounded-xl border border-[#C5D8F0] bg-white text-[#08214D] shadow-[0_24px_60px_-15px_rgba(6,26,64,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Royal Navy Modal Header */}
        <div className="shrink-0 flex items-start justify-between gap-3 border-b-2 border-[#F4BD1D] bg-gradient-to-r from-[#071E4A] via-[#0B2E6E] to-[#124694] px-4 py-3 text-white sm:px-6 sm:py-4">
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#F6C324] sm:text-[11px]">
              {step === "details"
                ? "STEP 1 OF 2 · GUEST DETAILS"
                : "STEP 2 OF 2 · PAY & CONFIRM"}
            </p>
            <h3
              id="payment-modal-title"
              className="mt-0.5 truncate font-display text-xl font-bold text-white sm:text-2xl"
            >
              {ticket.title}
            </h3>
            <p className="text-[11px] text-[#C8DCF7] sm:text-xs">
              {EVENT_INFO.date} · {EVENT_INFO.fullVenue}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4BD1D]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto px-4 py-3 sm:px-6 sm:py-4">
          {/* Quantity & Live Payable Summary */}
          <div className="flex items-center justify-between gap-3 rounded-lg border border-[#D6E4F5] bg-[#F4F8FC] px-3.5 py-2.5">
            <div>
              <p className="text-[11px] font-medium text-[#5A708F]">
                Quantity ({ticket.unitLabel})
              </p>
              <div className="mt-1 flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => onChangeQuantity(-1)}
                  disabled={quantity <= 1}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[#CBD9EB] bg-white text-[#08214D] transition-colors hover:border-[#124694] hover:bg-[#EAF3FC] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="min-w-[1.75rem] text-center font-mono text-sm font-semibold text-[#08214D] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => onChangeQuantity(1)}
                  disabled={quantity >= 20}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[#CBD9EB] bg-white text-[#08214D] transition-colors hover:border-[#124694] hover:bg-[#EAF3FC] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[11px] font-medium text-[#5A708F]">
                Total Payable
              </p>
              <p className="mt-0.5 font-mono text-xl font-bold text-[#08214D] tabular-nums sm:text-2xl">
                {formatInr(totalAmount)}
              </p>
              <p className="font-mono text-[11px] text-[#5A708F] tabular-nums">
                {formatInr(ticket.price)} × {quantity}
              </p>
            </div>
          </div>

          {step === "details" ? (
            /* Step 1: Guest Details Form */
            <form onSubmit={handleDetailsSubmit} noValidate className="mt-4 space-y-3.5">
              <p className="text-xs leading-relaxed text-[#475C7A]">
                Enter your details below to unlock the UPI Payment QR code for{" "}
                <span className="font-semibold text-[#08214D]">{ticket.title}</span>.
              </p>

              <div>
                <label
                  htmlFor="booking-guest-name"
                  className="block text-xs font-semibold text-[#08214D]"
                >
                  Full Name <span className="text-[#B47206]">*</span>
                </label>
                <input
                  id="booking-guest-name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Enter your full name"
                  value={guest.name}
                  onChange={(e) => {
                    setGuest((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  className="mt-1 h-11 w-full rounded-md border border-[#CBD9EB] bg-white px-3.5 text-sm text-[#08214D] placeholder:text-[#8699B3] transition-colors focus:border-[#124694] focus:outline-none focus:ring-2 focus:ring-[#124694]/15"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-guest-mobile"
                  className="block text-xs font-semibold text-[#08214D]"
                >
                  Mobile Number <span className="text-[#B47206]">*</span>
                </label>
                <input
                  id="booking-guest-mobile"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  placeholder="e.g. 98765 43210"
                  value={guest.mobile}
                  onChange={(e) => {
                    setGuest((prev) => ({ ...prev, mobile: e.target.value }));
                    if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
                  }}
                  className="mt-1 h-11 w-full rounded-md border border-[#CBD9EB] bg-white px-3.5 font-mono text-sm text-[#08214D] placeholder:font-sans placeholder:text-[#8699B3] transition-colors focus:border-[#124694] focus:outline-none focus:ring-2 focus:ring-[#124694]/15"
                />
                {errors.mobile && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.mobile}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-guest-email"
                  className="block text-xs font-semibold text-[#08214D]"
                >
                  Email Address <span className="text-[#B47206]">*</span>
                </label>
                <input
                  id="booking-guest-email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={guest.email}
                  onChange={(e) => {
                    setGuest((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  className="mt-1 h-11 w-full rounded-md border border-[#CBD9EB] bg-white px-3.5 text-sm text-[#08214D] placeholder:text-[#8699B3] transition-colors focus:border-[#124694] focus:outline-none focus:ring-2 focus:ring-[#124694]/15"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#F4BD1D] px-5 text-xs font-bold tracking-wide text-[#071E4A] shadow-[0_6px_18px_rgba(244,189,29,0.34)] transition-colors duration-150 hover:bg-[#FFCE3A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08214D]"
              >
                <span>Proceed to Payment QR</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex flex-col items-center justify-between gap-2 border-t border-[#E3ECF7] pt-3 text-xs sm:flex-row">
                <span className="text-[#5A708F]">Need help with your pass?</span>
                <a
                  href={getEnquiryWhatsAppUrl(
                    `Hello Viking.193, I have an enquiry regarding ${ticket.title} (${quantity} × ${formatInr(ticket.price)}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#124694] transition-colors hover:text-[#08214D] tabular-nums"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp: {ENQUIRY_PHONE_DISPLAY}</span>
                </a>
              </div>
            </form>
          ) : (
            /* Step 2: Payment QR Code */
            <div className="mt-2.5">
              {/* Compact Guest Summary with Edit link */}
              <div className="flex items-center justify-between gap-3 rounded-lg border border-[#D6E4F5] bg-[#F4F8FC] px-3 py-2 text-xs">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-[#08214D]">
                    {guest.name.trim()}
                  </p>
                  <p className="truncate font-mono text-[11px] text-[#475C7A]">
                    {guest.mobile.trim()} · {guest.email.trim()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("details")}
                  className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#124694] transition-colors hover:text-[#08214D] cursor-pointer"
                >
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  <span>Edit</span>
                </button>
              </div>

              {/* Payment QR Code Frame */}
              <div className="mt-2.5 flex flex-col items-center rounded-lg border border-[#D6E4F5] bg-[#F8FBFF] p-3 text-center sm:p-4">
                <div className="overflow-hidden rounded-lg border border-[#E3ECF7] bg-white shadow-sm">
                  <img
                    src={PAYMENT_QR_IMAGE_URL}
                    alt={`BharatPe UPI payment QR code for ${ticket.title}`}
                    className="block max-h-[34dvh] w-auto max-w-[205px] object-contain sm:max-h-[38dvh] sm:max-w-[235px]"
                  />
                </div>

                <p className="mt-2.5 text-xs font-semibold leading-snug text-[#9A6300]">
                  Don&apos;t forget to send a screenshot of your payment after
                  booking on WhatsApp.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Pinned Bottom Action Bar for Step 2 — always visible without scrolling on mobile */}
        {step === "payment" && (
          <div className="shrink-0 border-t border-[#D6E4F5] bg-[#F4F8FC] px-4 py-3 sm:px-6">
            <a
              href={confirmWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                void recordPassBooking(
                  ticket,
                  quantity,
                  guest,
                  "whatsapp_confirmed",
                  bookingRefIdRef.current
                );
              }}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#F4BD1D] px-5 text-xs font-bold tracking-wide text-[#071E4A] shadow-[0_6px_18px_rgba(244,189,29,0.34)] transition-colors duration-150 hover:bg-[#FFCE3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#08214D]"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Confirm via WhatsApp</span>
            </a>

            <div className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-[#5A708F]">
              <span>Need help?</span>
              <a
                href={getEnquiryWhatsAppUrl(
                  `Hello Viking.193, I have an enquiry regarding ${ticket.title} (${quantity} × ${formatInr(ticket.price)}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono font-semibold text-[#124694] transition-colors hover:text-[#08214D] tabular-nums"
              >
                <MessageCircle className="h-3 w-3" aria-hidden="true" />
                <span>{ENQUIRY_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
