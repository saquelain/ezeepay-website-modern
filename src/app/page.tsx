import Footer from "@/components/footer";
import GetStarted from "@/components/get-started";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Numbers from "@/components/numbers";
import Partners from "@/components/partners";
import PartnerTypes from "@/components/partner-types";
import Services from "@/components/services";
import Stories from "@/components/stories";
import WhyJoin from "@/components/why-join";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <WhyJoin />
        <Services />
        <Numbers />
        <PartnerTypes />
        <Stories />
        <GetStarted />
      </main>
      <Footer />
    </>
  );
}
