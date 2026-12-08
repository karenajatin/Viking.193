import paymentQrImage from "../assets/payment-qr.jpg";

export type TicketId =
  | "normal_pass"
  | "couple_pass"
  | "group_booking"
  | "n_card_pass"
  | "n_card_vip_pass";

export interface ShowTicket {
  id: TicketId;
  code: string;
  title: string;
  subtitle: string;
  price: number;
  unitLabel: string;
  tier: string;
  highlights: string;
  featured?: boolean;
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

export const ENQUIRY_PHONE_RAW = "+919510820164";
export const ENQUIRY_PHONE_DISPLAY = "+91 95108 20164";
export const ENQUIRY_WHATSAPP_NUMBER = "919510820164";

export function getEnquiryWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ??
    "Hello Viking.193, I have an enquiry regarding Kushal Gadhvi Live in Jamnagar (19 Dec 2026).";
  return `https://wa.me/${ENQUIRY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PAYMENT_QR_IMAGE_URL: string = paymentQrImage;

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

export const SHOW_TICKETS: ShowTicket[] = [
  {
    id: "normal_pass",
    code: "PASS 01",
    title: "Normal Pass",
    subtitle: "Standard Single Entry Pass",
    price: 500,
    unitLabel: "per guest",
    tier: "General Access",
    highlights: "Full evening access to all live acts and main stage show",
  },
  {
    id: "couple_pass",
    code: "PASS 02",
    title: "Couple Pass",
    subtitle: "Admits Two Guests Together",
    price: 800,
    unitLabel: "per couple",
    tier: "Duo Entry",
    highlights: "Paired entry for two guests with full access to the evening lineup",
  },
  {
    id: "group_booking",
    code: "PASS 03",
    title: "Group Booking",
    subtitle: "Minimum 10 Members Package",
    price: 4000,
    unitLabel: "min. 10 members",
    tier: "Group Package",
    highlights: "Dedicated group entry package designed for 10 or more members",
  },
  {
    id: "n_card_pass",
    code: "PASS 04",
    title: "N Card Pass",
    subtitle: "Exclusive N Card Access",
    price: 1000,
    unitLabel: "per pass",
    tier: "N Card Zone",
    highlights: "Priority N Card enclosure access with elevated stage view",
  },
  {
    id: "n_card_vip_pass",
    code: "PASS 05",
    title: "N Card VIP Pass",
    subtitle: "Premier Front-Stage VIP Experience",
    price: 2500,
    unitLabel: "per VIP pass",
    tier: "VIP Enclosure",
    highlights: "Prime VIP zone access for Kushal Gadhvi Live & exclusive evening sets",
    featured: true,
  },
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
