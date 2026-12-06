export type TicketId =
  | "amalfi_coast"
  | "swiss_alps"
  | "kyoto_private"
  | "maldives_atoll";

export interface TravelTicket {
  id: TicketId;
  code: string;
  destination: string;
  country: string;
  subtitle: string;
  price: number;
  duration: string;
  cabinClass: string;
  departureWindow: string;
  transferNote: string;
  routeCode: string;
  imageUrl: string;
}

export const WHATSAPP_CONCIERGE_NUMBER = "18005550199";

export const TRAVEL_TICKETS: TravelTicket[] = [
  {
    id: "amalfi_coast",
    code: "AV-01",
    destination: "Amalfi Coast",
    country: "Italy",
    subtitle: "Positano Cliffside & Private Yacht Charter",
    price: 4850,
    duration: "4 Nights",
    cabinClass: "Private Jet Seat",
    departureWindow: "Naples FBO · Flexible Dates",
    transferNote: "Helicopter arrival & Riva tender transfer included",
    routeCode: "LHR → NAP",
    imageUrl: "/src/assets/images/ticket_amalfi_coast_1796550677060.jpg",
  },
  {
    id: "swiss_alps",
    code: "AV-02",
    destination: "St. Moritz",
    country: "Switzerland",
    subtitle: "Engadin Alpine Sanctuary & Heli-Access",
    price: 5400,
    duration: "5 Nights",
    cabinClass: "First Charter",
    departureWindow: "Samedan Private Terminal · Daily",
    transferNote: "Chauffeured Maybach tarmac pickup & ski valet",
    routeCode: "GVA → SMV",
    imageUrl: "/src/assets/images/ticket_swiss_alps_1796550680174.jpg",
  },
  {
    id: "kyoto_private",
    code: "AV-03",
    destination: "Kyoto",
    country: "Japan",
    subtitle: "Secluded Machiya Estate & Kaiseki Access",
    price: 6200,
    duration: "5 Nights",
    cabinClass: "Suite Class",
    departureWindow: "Kansai VIP Terminal · Curated",
    transferNote: "Fast-track diplomatic customs & private tea master",
    routeCode: "LAX → KIX",
    imageUrl: "/src/assets/images/ticket_kyoto_private_1796550681245.jpg",
  },
  {
    id: "maldives_atoll",
    code: "AV-04",
    destination: "Noonu Atoll",
    country: "Maldives",
    subtitle: "Overwater Black-Teak Reserve & Seaplane",
    price: 7900,
    duration: "6 Nights",
    cabinClass: "Ultra-VIP Charter",
    departureWindow: "Velana Private Lounge · On Demand",
    transferNote: "Direct private twin-otter seaplane to villa jetty",
    routeCode: "DXB → MLE",
    imageUrl: "/src/assets/images/ticket_maldives_atoll_1796550680664.jpg",
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppBookingUrl(
  ticket: TravelTicket,
  quantity: number
): string {
  const total = ticket.price * quantity;
  const lines = [
    "Hello Aurelia Voyages,",
    "",
    "I would like to book the following VIP Travel Ticket:",
    `• Destination: ${ticket.destination}, ${ticket.country} (${ticket.code})`,
    `• Experience: ${ticket.subtitle}`,
    `• Travel Details: ${ticket.duration} | ${ticket.cabinClass} | ${ticket.routeCode}`,
    `• Quantity: ${quantity} ${quantity === 1 ? "Guest" : "Guests"}`,
    `• Ticket Price: ${formatCurrency(ticket.price)} each`,
    `• Total Price: ${formatCurrency(total)}`,
    "",
    "Please confirm availability and private boarding arrangements.",
  ];

  return `https://wa.me/${WHATSAPP_CONCIERGE_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
