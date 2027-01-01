import type { DistributorApi, PincodeResult } from "./distributor";

// SAMPLE DATA, used only while NEXT_PUBLIC_API_URL is not set. Nothing is sent.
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

export const sampleApi: DistributorApi = {
  async registration() {
    return {
      fee: { base: 500000, gst: 90000, total: 590000 },
      // No bank uses "@sample", so nobody can pay this by mistake.
      upiId: "ezeepay@sample",
      upiLink: "upi://pay?pa=ezeepay@sample&pn=EzeePay&am=5900&cu=INR&tn=Distributor%20registration",
    };
  },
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
    return "sample-token";
  },
  async uploadAadhaar() {
    await wait();
  },
  async submitPayment() {
    await wait();
  },
};
