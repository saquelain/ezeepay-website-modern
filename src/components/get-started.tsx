import Link from "next/link";
import AppPicture from "./app-picture";
import { pill } from "./button-styles";
import { appUrl } from "./nav-links";

export default function GetStarted() {
  return (
    <section aria-labelledby="start-title" className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-10 overflow-hidden rounded-md bg-navy text-peach lg:grid-cols-[1.35fr_1fr]">
        <div className="px-6 pt-12 pb-14 sm:px-12 sm:pt-16 lg:self-center lg:py-24 lg:pr-0 lg:pl-18">
          <h2
            id="start-title"
            lang="hi-Latn"
            className="text-[clamp(1.9rem,5.4vw,5rem)] leading-[1.06] font-medium tracking-[-0.035em]"
          >
            Kuch bhi pay karo, <em className="text-[#ff9f63] block">EzeePay karo</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            Download the app and start serving your customers. If you have a question first, our
            team is here to help.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={appUrl} className={`${pill} min-h-13 bg-peach px-5 text-ink sm:px-7 hover:bg-white`}>
              Download App
            </a>
            <Link
              href="/contact-us"
              className={`${pill} min-h-13 border-[1.5px] border-peach px-5 hover:bg-peach hover:text-ink sm:px-7`}
            >
              Talk to us
            </Link>
          </div>
        </div>
        {/* The phone is taller than its space, so the tile cuts it off at the bottom. */}
        <div className="h-96 px-3 sm:h-104 sm:px-7 lg:h-auto lg:max-h-136 lg:min-h-full lg:pt-16 lg:pr-14 lg:pl-0">
          <AppPicture />
        </div>
      </div>
    </section>
  );
}
