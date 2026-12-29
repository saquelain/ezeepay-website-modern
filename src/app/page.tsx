import DotCanvas from "@/components/dot-canvas";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Partners from "@/components/partners";
import Services from "@/components/services";
import WhyJoin from "@/components/why-join";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Services />
        <WhyJoin />
        <DotCanvas />
      </main>
    </>
  );
}
