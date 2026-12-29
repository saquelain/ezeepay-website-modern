import Link from "next/link";
import { appUrl } from "./nav-links";
import { primary, secondary } from "./button-styles";

export default function GetStarted() {
  return (
    <section
      aria-labelledby="start-title"
      className="px-5 py-24 text-center sm:px-8 lg:py-40"
    >
      <h2
        id="start-title"
        lang="hi-Latn"
        className="mx-auto max-w-5xl text-[clamp(2.5rem,7vw,6rem)] leading-[1.04] font-medium tracking-[-0.035em] text-balance"
      >
        Kuch bhi pay karo, EzeePay karo
      </h2>
      <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-balance sm:text-xl">
        Download the app and start serving your customers.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={appUrl} className={`${primary} min-h-13 px-7`}>
          Download App
        </a>
        <Link href="/contact-us" className={`${secondary} min-h-13 px-7`}>
          Talk to us
        </Link>
      </div>
    </section>
  );
}
