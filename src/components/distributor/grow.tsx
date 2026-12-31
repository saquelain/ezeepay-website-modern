import Image from "next/image";
import ArrowLink from "../arrow-link";

export default function Grow() {
  return (
    <section aria-labelledby="grow-title" className="bg-cream px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2 lg:gap-5">
        {/* Decorative: the text beside it says the same. */}
        <Image
          src="/partner-types/distributor.webp"
          alt=""
          width={1100}
          height={880}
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
            earning potential grow too.
          </p>
          <ArrowLink href="#check">Check your PIN code</ArrowLink>
        </div>
      </div>
    </section>
  );
}
