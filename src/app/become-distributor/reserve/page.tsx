import type { Metadata } from "next";
import { Suspense } from "react";
import Reserve from "@/components/distributor/reserve";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Reserve your PIN code | EzeePay",
  robots: { index: false },
};

export default function ReservePage() {
  return (
    <>
      <Navbar />
      <main className="-mt-23 min-h-dvh bg-cream px-5 pt-32 pb-20 sm:-mt-25 sm:px-8 sm:pt-36 lg:pb-28">
        <Suspense>
          <Reserve />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
