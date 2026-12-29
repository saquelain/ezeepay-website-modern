import Link from "next/link";
import HeroModel from "./hero-model";
import { appUrl } from "./nav-links";
import { primary, secondary } from "./button-styles";

const facts = [
  { value: "500,000+", label: "agents" },
  { value: "60+", label: "digital services" },
];

export default function Hero() {
  return (
    <section className="overflow-x-clip px-5 pt-12 pb-16 sm:px-8 xl:pt-16 xl:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-8">
        <div className="relative z-10">
          <h1 className="text-[clamp(2.75rem,7vw,6.5rem)] leading-[1.04] font-medium tracking-[-0.035em]">
            Banking for the new{" "}
            <span lang="hi" className="tracking-normal">
              भारत
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            Become an EzeePay Agent, offer digital services to your customers
            and earn a commission.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={appUrl} className={`${primary} min-h-13 px-7`}>
              Download App
            </a>
            <Link href="/contact-us" className={`${secondary} min-h-13 px-7`}>
              Talk to us
            </Link>
          </div>
          <dl className="mt-12 flex gap-6 whitespace-nowrap sm:gap-10">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse">
                <dt>{fact.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none">
          <div className="absolute inset-[8%] rounded-full bg-orange" />
          <HeroModel name="kirana-shop" label="A small shop with a rupee sign on its roof" />
        </div>
      </div>
    </section>
  );
}
