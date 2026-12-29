import Link from "next/link";
import DotCanvas from "./dot-canvas";
import { services } from "./nav-links";

const [banking, ...others] = services;

const bankingServices = [
  "Cash withdrawal",
  "Cash deposit",
  "Balance enquiry",
  "Mini statement",
  "Aadhaar Pay",
  "UPI cash point",
  "Prepaid cards",
  "Loans",
];

const summaries: Record<string, string> = {
  "Recharge and Bills": "Pay electricity, postpaid and other bills for your customers.",
  Insurance: "Cover for your customers’ health, vehicles, shops and devices.",
  Travel: "Book trains, flights, buses and hotels.",
  "E-Governance": "File ITR and complete PAN, GST and MSME applications.",
  "Neo Banking": "Open bank accounts, send and receive money, and apply for cards.",
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="size-6 shrink-0 fill-none stroke-current stroke-[1.75] transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
    >
      <path d="M3 10h14m-5.5-5.5L17 10l-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Services() {
  return (
    <section
      aria-labelledby="services-title"
      className="rounded-t-[2.5rem] bg-white px-5 py-20 sm:px-8 lg:rounded-t-[4rem] lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-5 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
          <h2
            id="services-title"
            className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em]"
          >
            60+ services from one app
          </h2>
          <p className="max-w-md text-lg leading-relaxed lg:pb-2">
            Serve your customers from your own shop and earn a commission on every service.
          </p>
        </div>

        <div className="relative mt-12 grid overflow-clip rounded-[2rem] bg-ink text-white lg:mt-16 lg:grid-cols-[1.15fr_1fr] lg:rounded-[2.5rem]">
          <div className="relative z-10 p-7 sm:p-10 lg:p-14">
            <h3 className="text-[clamp(2.5rem,5.5vw,5rem)] leading-none font-medium tracking-[-0.035em]">
              {banking.title}
            </h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85">
              Turn your shop into a mini bank.
            </p>
            <ul className="mt-8 grid max-w-md gap-x-8 sm:grid-cols-2">
              {bankingServices.map((service) => (
                <li key={service} className="border-t border-white/20 py-2.5">
                  {service}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              {banking.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="inline-flex min-h-13 items-center rounded-full border-[1.5px] border-white/60 px-7 font-semibold transition-colors hover:bg-white hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={banking.href}
                className="inline-flex min-h-13 items-center rounded-full bg-orange px-7 font-semibold text-ink transition-colors hover:bg-white"
              >
                All banking services
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-4/5 max-w-sm self-center lg:w-full lg:max-w-md">
            <DotCanvas shape="rupee" label="A rupee sign made of dots" />
          </div>
        </div>

        <ul className="mt-10 lg:mt-14">
          {others.map((service) => (
            <li key={service.title} className="border-b border-ink/15">
              <Link
                href={service.href}
                className="group -mx-4 grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 rounded-2xl px-4 py-6 transition-colors hover:bg-peach lg:grid-cols-[1fr_1.2fr_auto] lg:py-8"
              >
                <h3 className="text-[clamp(1.5rem,3vw,2.5rem)] leading-tight font-medium tracking-[-0.025em]">
                  {service.title}
                </h3>
                <p className="col-start-1 text-lg leading-relaxed text-ink/80 lg:col-start-2">
                  {summaries[service.title]}
                </p>
                <span className="col-start-2 row-span-2 row-start-1 lg:col-start-3 lg:row-span-1">
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
