import { appUrl } from "./nav-links";
import { primary } from "./button-styles";

const reasons = [
  {
    title: "Earn on every transaction",
    text: "Each time you serve a customer through EzeePay, you earn a commission.",
  },
  {
    title: "Start with the shop you have",
    text: "Kirana, medical, clothing, hardware or mobile recharge: add EzeePay to it with a minimum investment.",
  },
  {
    title: "Join 500,000+ agents",
    text: "Retailers all over India already trust EzeePay to serve their customers.",
  },
];

export default function WhyJoin() {
  return (
    <section aria-labelledby="why-title" className="bg-white px-5 pt-10 pb-20 sm:px-8 lg:pt-14 lg:pb-28">
      <div className="mx-auto max-w-7xl">
        <h2
          id="why-title"
          className="max-w-3xl text-balance text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em]"
        >
          Why shop owners join EzeePay
        </h2>
        <ul className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-12">
          {reasons.map((reason) => (
            <li key={reason.title} className="border-t-2 border-ink pt-6">
              <h3 className="text-2xl leading-tight font-medium tracking-[-0.02em] sm:text-3xl">
                {reason.title}
              </h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed">{reason.text}</p>
            </li>
          ))}
        </ul>
        <a href={appUrl} className={`${primary} mt-12 min-h-13 px-7`}>
          Become an agent
        </a>
      </div>
    </section>
  );
}
