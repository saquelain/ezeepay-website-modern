import Image from "next/image";
import { appUrl } from "./nav-links";
import { primary } from "./button-styles";

const check = (
  <svg viewBox="0 0 12 12" className="size-2.5 fill-none stroke-current stroke-2">
    <path d="m2.5 6.5 2.3 2.3 4.7-5.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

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

const shopTypes = (
  <>
    <p className="text-sm font-semibold">What do you sell?</p>
    <ul className="mt-3 flex gap-1.5 text-xs font-semibold sm:text-sm lg:text-xs xl:text-sm">
      {["Kirana", "Medical", "Clothing"].map((type, index) => (
        <li
          key={type}
          className={`rounded-full border px-2 py-1 min-[22rem]:px-2.5 ${index === 0 ? "border-ink bg-ink text-white" : "border-ink/20"}`}
        >
          {type}
        </li>
      ))}
    </ul>
  </>
);

const welcome = (
  <div className="flex items-center gap-3">
    <Image src="/icon.png" alt="" width={40} height={40} className="size-10 rounded-md" />
    <div>
      <p className="font-semibold">Welcome to EzeePay</p>
      <p className="text-sm text-ink/75">You are now an agent</p>
    </div>
  </div>
);

// The photos are free stock photos from pexels.com. The number is the photo's id there.
const reasons = [
  {
    title: "Earn on every transaction",
    text: "Each time you serve a customer through EzeePay, you earn a commission.",
    image: "/why/qr-payment.webp", // 12935064
    alt: "A customer holding a phone over a payment machine to pay",
    card: payment,
  },
  {
    title: "Start with the shop you have",
    text: "Kirana, medical, clothing, hardware or mobile recharge: add EzeePay to it with a minimum investment.",
    image: "/why/shopkeeper.webp", // 26861411
    alt: "A shopkeeper behind the counter of his kirana shop",
    card: shopTypes,
  },
  {
    title: "Join 500,000+ agents",
    text: "Retailers all over India already trust EzeePay to serve their customers.",
    image: "/why/market-street.webp", // 18390869
    alt: "An Indian market street lined with shops",
    card: welcome,
  },
];

export default function WhyJoin() {
  return (
    <section
      aria-labelledby="why-title"
      className="bg-white px-5 pt-20 pb-10 sm:px-8 lg:pt-28 lg:pb-14"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="why-title"
          className="text-center text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
        >
          Why shop owners join <em className="text-navy/75">EzeePay</em>
        </h2>
        <ul className="mx-auto mt-12 grid max-w-md gap-12 lg:mt-16 lg:max-w-none lg:grid-cols-3 lg:gap-7">
          {reasons.map((reason) => (
            <li key={reason.title}>
              <div className="relative">
                <Image
                  src={reason.image}
                  alt={reason.alt}
                  width={1090}
                  height={1000}
                  sizes="(min-width: 80rem) 25rem, (min-width: 64rem) 30vw, 28rem"
                  className="aspect-[1.09] w-full rounded-md object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-[9%] bottom-[8%] rounded-lg bg-white p-4 shadow-[0_12px_32px_rgb(20_21_63/0.22)]"
                >
                  {reason.card}
                </div>
              </div>
              <div className="px-2">
                <h3 className="mt-6 text-2xl leading-tight font-medium tracking-[-0.02em]">
                  {reason.title}
                </h3>
                <p className="mt-3 max-w-sm text-lg leading-relaxed text-ink/80">{reason.text}</p>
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
