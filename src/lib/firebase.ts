import { initializeApp } from "firebase/app";
import { Analytics, getAnalytics, isSupported, logEvent } from "firebase/analytics";
import {
  addDoc,
  collection,
  doc,
  getFirestore,
  increment,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { BookingGuestDetails, EVENT_INFO, ShowTicket } from "../data/tickets";

const firebaseConfig = {
  apiKey: "AIzaSyCvXyedYs7myxvZta5TPc97e64PK-a4TqM",
  authDomain: "dasaram425.firebaseapp.com",
  projectId: "dasaram425",
  storageBucket: "dasaram425.firebasestorage.app",
  messagingSenderId: "439883988221",
  appId: "1:439883988221:web:6fe77ed3cce08ced131294",
  measurementId: "G-LGLZF2L7PV",
};

export const firebaseApp = initializeApp(firebaseConfig);
export const db = getFirestore(firebaseApp);

let analyticsPromise: Promise<Analytics | null> | null = null;

function getAnalyticsSafe(): Promise<Analytics | null> {
  if (!analyticsPromise) {
    analyticsPromise = isSupported()
      .then((supported) => (supported ? getAnalytics(firebaseApp) : null))
      .catch(() => null);
  }
  return analyticsPromise;
}

const SESSION_VISIT_KEY = "viking193_session_visit_logged";
const UNIQUE_VISITOR_KEY = "viking193_unique_visitor_logged";

/**
 * Records a site visit in Firebase Analytics and Firestore (`site_stats/visitors`).
 * Safe against React StrictMode double-invocation and offline/blocked environments.
 */
export async function trackSiteVisit(): Promise<void> {
  try {
    if (typeof window === "undefined") return;

    const analytics = await getAnalyticsSafe();
    if (analytics) {
      logEvent(analytics, "page_view", {
        page_title: document.title,
        page_location: window.location.href,
      });
    }

    if (window.sessionStorage.getItem(SESSION_VISIT_KEY)) {
      return;
    }
    window.sessionStorage.setItem(SESSION_VISIT_KEY, "1");

    const isNewUniqueVisitor = !window.localStorage.getItem(UNIQUE_VISITOR_KEY);
    if (isNewUniqueVisitor) {
      window.localStorage.setItem(UNIQUE_VISITOR_KEY, "1");
    }

    const statsRef = doc(db, "site_stats", "visitors");
    await setDoc(
      statsRef,
      {
        totalVisits: increment(1),
        ...(isNewUniqueVisitor ? { uniqueVisitors: increment(1) } : {}),
        lastVisitAt: serverTimestamp(),
      },
      { merge: true }
    );
  } catch {
    // Silent fallback so visitor experience is never interrupted
  }
}

export type BookingStatus = "proceeded_to_payment" | "whatsapp_confirmed";

/**
 * Saves guest booking details to Firestore (`pass_bookings`) and logs an Analytics event.
 * Called immediately when clicking "Proceed to Payment QR" and again on "Confirm via WhatsApp"
 * with the same `bookingRefId` so the Admin Panel merges them cleanly without duplicates.
 */
export async function recordPassBooking(
  ticket: ShowTicket,
  quantity: number,
  guest: BookingGuestDetails,
  status: BookingStatus,
  bookingRefId: string
): Promise<void> {
  const totalAmount = ticket.price * quantity;

  try {
    const analytics = await getAnalyticsSafe();
    if (analytics) {
      logEvent(
        analytics,
        status === "proceeded_to_payment"
          ? "proceed_to_payment_qr"
          : "whatsapp_booking_confirm",
        {
          pass_id: ticket.id,
          pass_type: ticket.title,
          unit_price: ticket.price,
          quantity,
          value: totalAmount,
          currency: "INR",
        }
      );
    }

    await addDoc(collection(db, "pass_bookings"), {
      bookingRefId,
      name: guest.name.trim(),
      mobile: guest.mobile.trim(),
      email: guest.email.trim(),
      passId: ticket.id,
      passType: ticket.title,
      passTier: ticket.tier,
      unitPrice: ticket.price,
      quantity,
      totalAmount,
      eventName: `${EVENT_INFO.brand} — ${EVENT_INFO.eventTitle}`,
      eventDate: EVENT_INFO.date,
      status,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Silent fallback so payment QR & WhatsApp flow always succeed
  }
}
