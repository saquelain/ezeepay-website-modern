import Image from "next/image";
import { appUrl } from "./nav-links";
import { primary } from "./button-styles";

const check = (
  <svg viewBox="0 0 12 12" className="size-2.5 fill-none stroke-current stroke-2">
    <path d="m2.5 6.5 2.3 2.3 4.7-5.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function FingerprintIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${className} fill-none stroke-current stroke-[1.4]`}
      strokeLinecap="round"
    >
      <path d="M5 16.5c.7-1.4 1-2.9 1-4.500a6 6 0 0 1 12 0c0 1.5-.1 3-.5 4.5" />
      <path d="M8.2 19c.9-2.1 1.3-4.5 1.3-7a2.5 2.5 0 0 1 5 0c0 2.9-.5 5.6-1.5 8" />
      <path d="M12 12c0 2.7-.4 5.2-1.3 7.700M4 9.500A8.6 8.6 0 0 1 12 3.500a8.6 8.6 0 0 1 8 6" />
    </svg>
  );
}

// The small app cards on the photos are examples, not real screens, so screen
// readers skip them.
const payment = (
  <>
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm text-ink/75">Cash withdrawal</p>
        <p className="mt-0.5 text-2xl font-medium tracking-[-0.02em]">₹2,000</p>
      </div>
      <p className="rounded-full bg-peach px-2.5 py-1 text-xs font-semibold">Successful</p>
    </div>
    <p className="mt-3 flex items-center gap-2 border-t border-ink/10 pt-3 text-sm font-semibold">
      <span className="grid size-5 place-items-center rounded-full bg-ink text-[#ff9a5c]">
        {check}
      </span>
      Commission earned
    </p>
  </>
);

const fingerprint = (
  <div className="flex items-center gap-3">
    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-[#ff9a5c]">
      <FingerprintIcon className="size-6" />
    </span>
    <div>
      <p className="font-semibold">Fingerprint matched</p>
      <p className="text-sm text-ink/75">No card needed</p>
    </div>
  </div>
);

const helpDesk = (
  <div className="flex items-center gap-3">
    <Image src="/icon.png" alt="" width={40} height={40} className="size-10 rounded-md" />
    <div>
      <p className="font-semibold">EzeePay help desk</p>
      <p className="text-sm text-ink/75">How can we help you?</p>
    </div>
  </div>
);

// The photos are free stock photos from pexels.com, with their plain backdrops changed
// to the site's orange, navy and peach. The number is the photo's id there.
const features = [
  {
    title: "Earn on every transaction",
    text: "Each time you serve a customer through EzeePay, you earn a commission.",
    image: "/features/card-machine.webp", // 9122014
    alt: "A hand holding a bank card to a card machine",
    card: payment,
  },
  {
    title: "Cash with just a fingerprint",
    text: "Customers withdraw money with their Aadhaar number and fingerprint. No debit or credit card needed.",
    image: "/features/phone.webp", // 3756879
    alt: "A hand holding up a phone with a fingerprint on its screen",
    onPhoto: (
      <FingerprintIcon className="absolute top-[45%] left-[43%] w-[21%] -translate-1/2 -rotate-[19deg] text-[#ff9a5c]" />
    ),
    card: fingerprint,
  },
  {
    title: "Support for every agent",
    text: "Our team guides you from your first transaction and answers your questions.",
    image: "/features/headset.webp", // 4672949
    alt: "A headset with a microphone",
    card: helpDesk,
  },
];

export default function Features() {
  return (
    <section
      aria-labelledby="features-title"
      className="bg-white px-5 pt-20 pb-10 sm:px-8 lg:pt-28 lg:pb-14"
    >
      <div className="mx-auto max-w-7xl">
        <h2 id="features-title" className="sr-only">
          What EzeePay offers
        </h2>
        <ul className="mx-auto grid max-w-md gap-12 lg:max-w-none lg:grid-cols-3 lg:gap-7">
          {features.map((feature) => (
            <li key={feature.title}>
              <div className="relative">
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  width={1090}
                  height={1000}
                  sizes="(min-width: 80rem) 25rem, (min-width: 64rem) 30vw, 28rem"
                  className="aspect-[1.09] w-full rounded-md object-cover"
                />
                {feature.onPhoto}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-[4%] bottom-[4%] sm:inset-x-[9%] sm:bottom-[8%] rounded-lg bg-white p-4 shadow-[0_12px_32px_rgb(20_21_63/0.22)]"
                >
                  {feature.card}
                </div>
              </div>
              <div className="px-2">
                <h3 className="mt-6 text-2xl leading-tight font-medium tracking-[-0.02em]">
                  {feature.title}
                </h3>
                <p className="mt-3 max-w-sm text-lg leading-relaxed text-ink/80">{feature.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center lg:mt-14">
          <a href={appUrl} className={`${primary} min-h-13 px-7`}>
            Become an agent
          </a>
        </div>
      </div>
    </section>
  );
}
