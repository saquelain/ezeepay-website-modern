import { apiRequest, isSample, type RequestOptions } from "./api";
import { sampleApi } from "./distributor-sample";

export { ApiError, isSample } from "./api";

// The price in the page text, in rupees: ₹5,000 plus 18% GST. The payment
// screen doesn't use these. It asks the backend, which has the last word.
export const baseFee = 5000;
export const gst = 900;
export const registrationFee = baseFee + gst;

export const formatRupees = (rupees: number) => `₹${rupees.toLocaleString("en-IN")}`;

export const isPincode = (value: string) => /^[1-9]\d{5}$/.test(value);

/** Where "reserved" means a payment for the PIN code is being checked. */
export type PincodeStatus = "available" | "taken" | "reserved";

export type PincodeResult = {
  pincode: string;
  place: string | null;
  status: PincodeStatus;
  nearby: string[];
};

export type Registration = {
  /** In paise. */
  fee: { base: number; gst: number; total: number };
  upiId: string;
  /** What the QR code holds. UPI apps read the payee and the amount from it. */
  upiLink: string;
};

export type Details = {
  name: string;
  mobile: string;
  email: string;
  referralCode: string;
};

export type Documents = {
  pan: string;
  aadhaarAddress: string;
  shopName: string;
  shopAddress: string;
};

export type Side = "front" | "back";

export type DistributorApi = {
  registration(): Promise<Registration>;
  checkPincode(pincode: string): Promise<PincodeResult>;
  /** Emails a 6-digit code and returns the id of the booking. */
  sendOtp(pincode: string, details: Details): Promise<string>;
  /** Returns the token the next steps need. Throws when the code is wrong. */
  verifyOtp(bookingId: string, otp: string): Promise<string>;
  uploadAadhaar(token: string, side: Side, photo: Blob): Promise<void>;
  /** Sends the UPI reference number and the documents, and puts the PIN code on hold. */
  submitPayment(token: string, reference: string, documents: Documents): Promise<void>;
};

const request = <T>(path: string, options?: RequestOptions) => apiRequest<T>(`/distributor${path}`, options);

const liveApi: DistributorApi = {
  registration: () => request("/registration"),
  checkPincode: (pincode) => request(`/pincodes/${pincode}`),
  async sendOtp(pincode, details) {
    const json = { ...details, pincode, accepted: true };
    return (await request<{ bookingId: string }>("/otp", { json })).bookingId;
  },
  async verifyOtp(bookingId, otp) {
    return (await request<{ bookingToken: string }>("/otp/verify", { json: { bookingId, otp } })).bookingToken;
  },
  async uploadAadhaar(token, side, photo) {
    const body = new FormData();
    body.append("photo", photo, `${side}.jpg`);
    await request(`/aadhaar/${side}`, { method: "PUT", token, body });
  },
  async submitPayment(token, reference, documents) {
    await request("/payment", { token, json: { ...documents, reference } });
  },
};

export const distributorApi = isSample ? sampleApi : liveApi;
