import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Partners from "@/components/partners";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Partners />
      </main>
    </>
  );
}
