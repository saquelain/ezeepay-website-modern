import type { Metadata } from "next";
import Benefits from "@/components/distributor/benefits";
import DistributorHero from "@/components/distributor/distributor-hero";
import Grow from "@/components/distributor/grow";
import HowItWorks from "@/components/distributor/how-it-works";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { isSample } from "@/lib/distributor";

export const metadata: Metadata = {
  title: "Become a Distributor | EzeePay",
  description:
    "One PIN code, one distributor. Reserve your PIN code, build your own network of EzeePay retailers and earn a commission of up to ₹1.50 per transaction.",
  // Search engines may list the page once it is connected to the backend.
  robots: { index: !isSample },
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
