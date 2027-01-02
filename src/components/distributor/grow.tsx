import Image from "next/image";
import ArrowLink from "../arrow-link";
import { services } from "../nav-links";

export default function Grow() {
  return (
    <section aria-labelledby="grow-title" className="bg-cream px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2 lg:gap-5">
        {/* A free stock photo from pexels.com, number 26861411. */}
        <Image
          src="/distributor/shop-owner.webp"
          alt="A shop owner behind the counter of a full grocery shop"
          width={1400}
          height={1120}
          sizes="(min-width: 80rem) 40rem, (min-width: 64rem) 48vw, 100vw"
          className="w-full rounded-md"
        />
        <div className="px-2 lg:px-14 xl:px-18">
          <h2
            id="grow-title"
            className="text-[clamp(2.1rem,4vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.035em] text-balance"
          >
            Your earnings grow <em className="text-navy/75">with your network</em>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/80">
            As more customers and merchants join in your PIN code, your business opportunities and
            earning potential grow too. Their shops can offer:
          </p>
          <ul className="mt-5 flex max-w-md flex-wrap gap-2">
            {services.map((service) => (
              <li key={service.title} className="rounded-sm bg-peach px-3 py-1.5 font-medium">
                {service.title}
              </li>
            ))}
          </ul>
          <ArrowLink href="#check">Check your PIN code</ArrowLink>
        </div>
      </div>
    </section>
  );
}
