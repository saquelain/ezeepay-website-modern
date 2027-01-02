import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/footer";
import GetStarted from "@/components/get-started";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "About us | EzeePay",
  description:
    "EzeePay is a rural fintech company from MJ Digital Services. We help local shops offer banking, bill payments, insurance and travel booking.",
};

const aims = [
  {
    name: "Our vision",
    text: "Digital banking and financial services that are easy, convenient and within reach for rural India.",
    tile: "bg-navy text-peach",
  },
  {
    name: "Our mission",
    text: "To build the largest branchless banking network, so that easy access to money helps every community move forward.",
    tile: "bg-[#ff9f63]",
  },
];

const steps = [
  {
    title: "A customer visits a shop they know",
    text: "It is close to home, so there is no long trip to a bank branch.",
  },
  {
    title: "The shopkeeper opens EzeePay",
    text: "Cash withdrawal, recharge, bills, insurance and travel, all from one app.",
  },
  {
    title: "Both of them gain",
    text: "The customer gets the service nearby, and the shopkeeper earns a commission.",
  },
];

const company = [
  { label: "Company", value: "MJ Digital Services Pvt Ltd" },
  { label: "Brand", value: "EzeePay" },
  { label: "What we do", value: "60+ banking, payment, insurance, travel and e-governance services" },
  { label: "Registered office", value: "New Delhi" },
  { label: "Other offices", value: "Noida and Kolkata" },
];

const heading = "text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em]";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <section
          aria-labelledby="about-title"
          className="-mt-23 bg-white px-5 pt-32 pb-20 sm:-mt-25 sm:px-8 sm:pt-36 lg:pb-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.5fr_1fr]">
              <h1
                id="about-title"
                className="text-[clamp(2.5rem,5.6vw,5rem)] leading-[1.04] font-medium tracking-[-0.035em]"
              >
                Banking that is <em className="block text-navy/75">close to home</em>
              </h1>
              <p className="max-w-[33rem] text-lg leading-relaxed text-ink/80 lg:pb-2">
                EzeePay is a rural fintech company. We turn the shops people already visit into places
                where they can withdraw cash, pay bills, buy insurance and book travel.
              </p>
            </div>
            {/* A free stock photo from pexels.com, number 15399322. */}
            <Image
              src="/about/woman-at-home.webp"
              alt="A smiling woman in a bright sari outside her village home"
              width={2200}
              height={1188}
              preload
              sizes="(min-width: 80rem) 80rem, 100vw"
              className="mt-12 aspect-[1.1] w-full rounded-md object-cover object-[64%_50%] sm:aspect-[1.85] lg:mt-16 lg:aspect-[2.1]"
            />
          </div>
        </section>

        <section aria-labelledby="aims-title" className="bg-white px-5 pb-20 sm:px-8 lg:pb-28">
          <h2 id="aims-title" className="sr-only">
            Our vision and mission
          </h2>
          <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
            {aims.map((aim) => (
              <div key={aim.name} className={`flex flex-col justify-between gap-14 rounded-md p-7 sm:p-10 lg:min-h-96 ${aim.tile}`}>
                <h3 className="text-lg">{aim.name}</h3>
                <p className="text-[clamp(1.5rem,2.7vw,2.375rem)] leading-[1.2] font-medium tracking-[-0.025em]">
                  {aim.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="growth-title" className="bg-cream px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div>
              <h2 id="growth-title" className={heading}>
                From 5,000 shops <em className="block text-navy/75">to 5 lakh</em>
              </h2>
              <p className="mt-6 max-w-[33rem] text-lg leading-relaxed text-ink/80">
                Our network has grown a hundred times. Each new shop brings banking to one more
                neighbourhood, and a new income to the family that runs it.
              </p>
            </div>
            {/* Drawn to scale: the large square has a hundred times the area of the small one. */}
            <div
              role="img"
              aria-label="A small square for 5,000 shops next to a square a hundred times larger for 5 lakh shops"
              className="flex items-end gap-4 sm:gap-6"
            >
              <div className="w-[9%] shrink-0">
                <p className="mb-2 whitespace-nowrap max-sm:-ml-1 max-sm:text-sm">5,000</p>
                <div className="aspect-square rounded-[2px] bg-orange" />
              </div>
              <div className="w-[90%]">
                <div className="flex aspect-square flex-col justify-between rounded-md bg-[#ffd0b0] p-6 sm:p-8">
                  <p className="text-lg">EzeePay shops</p>
                  <p className="text-[clamp(3rem,8vw,6.5rem)] leading-none font-medium tracking-[-0.05em]">5 lakh</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="how-title" className="bg-white px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <h2 id="how-title" className={heading}>
              How EzeePay works <em className="text-navy/75">in a village</em>
            </h2>
            <ol className="mt-12 grid gap-x-10 gap-y-8 lg:mt-16 lg:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title} className="border-t border-ink/20 pt-6">
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-sm bg-peach font-semibold">
                    {index + 1}
                  </span>
                  <h3 className="mt-6 text-2xl leading-tight font-medium tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-3 max-w-sm text-lg leading-relaxed text-ink/80">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="company-title" className="bg-cream px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <h2 id="company-title" className={heading}>
              The company <em className="block text-navy/75">behind it</em>
            </h2>
            <dl className="border-t border-ink/20">
              {company.map(({ label, value }) => (
                <div key={label} className="grid gap-x-6 gap-y-1 border-b border-ink/20 py-5 sm:grid-cols-[12rem_1fr]">
                  <dt className="text-ink/75">{label}</dt>
                  <dd className="text-lg font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <GetStarted />
      </main>
      <Footer />
    </>
  );
}
