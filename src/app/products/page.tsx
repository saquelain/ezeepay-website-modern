import type { Metadata } from "next";
import Devices from "@/components/devices";
import Footer from "@/components/footer";
import GetStarted from "@/components/get-started";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Products | EzeePay",
  description:
    "Devices for EzeePay shops: Micro ATM, fingerprint scanner, Bluetooth printer and card machine. Order yours from EzeePay.",
};

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main>
        <section
          aria-labelledby="products-title"
          className="-mt-23 bg-white px-5 pt-32 sm:-mt-25 sm:px-8 sm:pt-36"
        >
          <div className="mx-auto grid max-w-7xl items-end gap-x-16 gap-y-6 lg:grid-cols-[1.5fr_1fr]">
            <h1
              id="products-title"
              className="text-[clamp(2.5rem,5.6vw,5rem)] leading-[1.04] font-medium tracking-[-0.035em]"
            >
              The right device <em className="block text-navy/75">for your shop</em>
            </h1>
            <p className="max-w-[33rem] text-lg leading-relaxed text-ink/80 lg:pb-2">
              Give cash, take card payments and print receipts at your own counter. Pick the device
              your shop needs, and our team will help you start.
            </p>
          </div>
          <Devices />
        </section>
        <GetStarted />
      </main>
      <Footer />
    </>
  );
}
