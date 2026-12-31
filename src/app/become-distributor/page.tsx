import type { Metadata } from "next";
import Benefits from "@/components/distributor/benefits";
import DistributorHero from "@/components/distributor/distributor-hero";
import Grow from "@/components/distributor/grow";
import HowItWorks from "@/components/distributor/how-it-works";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Become a Distributor | EzeePay",
  description:
    "One PIN code, one distributor. Reserve your PIN code, build your own network of EzeePay retailers and earn a commission of up to ₹1.50 per transaction.",
  // The page still uses sample data. Remove this when the backend is connected.
  robots: { index: false },
};

export default function BecomeDistributor() {
  return (
    <>
      <Navbar />
      <main>
        <DistributorHero />
        <Benefits />
        <Grow />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
