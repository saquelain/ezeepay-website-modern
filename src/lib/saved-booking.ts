import type { Details, Documents, Side } from "./distributor";

// People leave this page to open their email or UPI app, and phones often close
// the tab behind them. This brings them back to the same step. It stays in this
// one tab and is removed when the payment details are sent.
export type SavedBooking = {
  pincode: string;
  step: "verify" | "documents" | "payment";
  bookingId: string;
  token: string;
  details: Details;
  documents: Documents;
  uploaded: Side[];
  reference: string;
};

const key = "ezeepay-booking";

export const saveBooking = (booking: SavedBooking) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(booking));
  } catch {
    // Storage can be switched off. The form works without it.
  }
};

export const readBooking = (pincode: string): SavedBooking | null => {
  try {
    const saved: SavedBooking | null = JSON.parse(sessionStorage.getItem(key) ?? "null");
    return saved?.pincode === pincode ? saved : null;
  } catch {
    return null;
  }
};

export const clearBooking = () => {
  try {
    sessionStorage.removeItem(key);
  } catch {}
};
