export type TicketId = string;

export interface ShowTicket {
  id: TicketId;
  code: string;
  title: string;
  subtitle: string;
  price: number;
  currency?: string;
  schedule: string;
  venue: string;
  tier: string;
  highlights: string;
  imageUrl?: string;
}

export interface ScheduleItem {
  time: string;
  title: string;
  detail: string;
  isHeadliner?: boolean;
}

export interface PartnerItem {
  role: string;
  name: string;
}

export interface VenueRuleItem {
  number: string;
  title: string;
  description: string;
}

export const WHATSAPP_NUMBER = "918200097767";
export const BOOKING_PHONE_DISPLAY = "+91 82000 97767";

export const EVENT_INFO = {
  brand: "Viking.193",
  tagline: "The Show of Divine Adventure",
  artist: "Kushal Gadhvi",
  eventTitle: "Kushal Gadhvi — Live in Jamnagar",
  eventSubtitle: "The Next-Gen Dayro: A New-Age Folk Jamming Experience",
  date: "19 December 2026",
  dayNote: "Saturday Evening",
  venueName: "Hotel Keshwara's",
  city: "Jamnagar",
  fullVenue: "Hotel Keshwara's, Jamnagar",
  doorsOpen: "7:00 PM",
  schedule: [
    {
      time: "5:00 PM",
      title: "Box Office Opens",
      detail: "Pass verification, wristband issuance, and on-site assistance.",
    },
    {
      time: "7:00 PM",
      title: "Gates Open",
      detail: "Venue entry begins along with cashless F&B wristband top-ups.",
    },
    {
      time: "8:00 PM",
      title: "Anchor Engagement",
      detail: "Evening welcome and live audience warm-up.",
    },
    {
      time: "8:15 PM",
      title: "Mimicry Singer",
      detail: "Live vocal and comedic performance set.",
    },
    {
      time: "8:30 PM",
      title: "SK Music Album Launch",
      detail: "Official live album premiere on the main stage.",
    },
    {
      time: "9:00 PM",
      title: "Vishyyy Exclusive",
      detail: "Special featured showcase leading into the headliner.",
    },
    {
      time: "9:30 PM",
      title: "Kushal Gadhvi — Live",
      detail: "The Next-Gen Dayro headlining folk jamming experience.",
      isHeadliner: true,
    },
  ] as ScheduleItem[],
  partners: [
    { role: "Venue Partner", name: "Keshwara's" },
    { role: "Ticketing Partner", name: "GateReady" },
    { role: "Media Partner", name: "Arthaarthaa News" },
    { role: "Decor Partner", name: "Upahaar Events" },
  ] as PartnerItem[],
  rules: [
    {
      number: "01",
      title: "Single Entry & Photo ID",
      description:
        "Strictly single entry only with no re-entry permitted. A valid government-issued photo ID is mandatory for verification at the gate.",
    },
    {
      number: "02",
      title: "Cashless F&B Wristbands",
      description:
        "All food and beverage purchases inside the venue operate via non-transferable wristband top-ups. Both Cash and UPI are accepted at top-up counters.",
    },
    {
      number: "03",
      title: "Parking Advisory",
      description:
        "Limited parking is available at the venue on a first-come, first-served basis. Arriving early is recommended.",
    },
    {
      number: "04",
      title: "Prohibited Items",
      description:
        "Strictly no smoking, outside food or beverages, alcohol, or bags larger than A4 size are permitted inside the venue.",
    },
  ] as VenueRuleItem[],
};

// Ready for your custom exclusive show pass details
export const SHOW_TICKETS: ShowTicket[] = [];

export function formatPrice(amount: number, currency = "INR"): string {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppBookingUrl(
  ticket: ShowTicket,
  quantity: number
): string {
  const currency = ticket.currency ?? "INR";
  const total = ticket.price * quantity;
  const lines = [
    `Hello ${EVENT_INFO.brand},`,
    "",
    `I would like to book passes for ${EVENT_INFO.eventTitle} (${EVENT_INFO.date}):`,
    `• Pass Category: ${ticket.title} (${ticket.code})`,
    `• Tier: ${ticket.tier}`,
    `• Venue: ${ticket.venue}`,
    `• Quantity: ${quantity} ${quantity === 1 ? "Pass" : "Passes"}`,
    `• Price per Pass: ${formatPrice(ticket.price, currency)}`,
    `• Total Amount: ${formatPrice(total, currency)}`,
    "",
    "Please confirm availability and booking confirmation.",
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function buildGeneralWhatsAppUrl(): string {
  const text = `Hello ${EVENT_INFO.brand}, I would like to book passes for ${EVENT_INFO.eventTitle} on ${EVENT_INFO.date} at ${EVENT_INFO.fullVenue}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
