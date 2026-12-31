// SAMPLE DATA. The screens only talk to `distributorApi`, so connecting the real
// backend means replacing the functions at the bottom of this file.
export const isSample = true;

/** The one-time registration charge, in rupees. */
export const registrationFee = 5900;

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

const samplePlaces: Record<string, Omit<PincodeResult, "pincode">> = {
  "110001": { place: "New Delhi, Delhi", status: "available", nearby: [] },
  "201313": {
    place: "Gautam Buddha Nagar, Uttar Pradesh",
    status: "taken",
    nearby: ["201301", "201304", "201305"],
  },
  "700157": { place: "North 24 Parganas, West Bengal", status: "reserved", nearby: [] },
};

export const sampleOtp = "123456";

const wait = () => new Promise((resolve) => setTimeout(resolve, 600));

type DistributorApi = {
  checkPincode(pincode: string): Promise<PincodeResult>;
  /** Emails a 6-digit code and returns the id of the booking. */
  sendOtp(pincode: string, details: Details): Promise<string>;
  /** Throws when the code is wrong. */
  verifyOtp(bookingId: string, otp: string): Promise<void>;
  /** Sends the UPI reference number and the documents, and puts the PIN code on hold. */
  submitPayment(bookingId: string, reference: string, documents: Documents): Promise<void>;
};

export const distributorApi: DistributorApi = {
  async checkPincode(pincode) {
    await wait();
    return {
      pincode,
      ...(samplePlaces[pincode] ?? { place: null, status: "available", nearby: [] }),
    };
  },
  async sendOtp() {
    await wait();
    return "SAMPLE-0001";
  },
  async verifyOtp(_bookingId, otp) {
    await wait();
    if (otp !== sampleOtp) throw new Error("That code is not correct. Please check it and try again.");
  },
  async submitPayment() {
    await wait();
  },
};
