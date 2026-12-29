import Link from "next/link";
import { secondary } from "./button-styles";

const types = [
  {
    title: "Agent",
    text: "Offer EzeePay services to the customers who already visit your shop.",
    suits: "Kirana, medical and clothing shops, restaurants, travel agencies",
  },
  {
    title: "Distributor",
    text: "Bring EzeePay to the shops in your network and earn a commission.",
    suits: "Telecom, pharma, retail and FMCG businesses",
  },
  {
    title: "Master Distributor",
    text: "Build and support a larger chain of distributors and agents.",
    suits: "Self-help groups, Griha Udyog members, teachers",
  },
  {
    title: "District Franchise",
    text: "Represent EzeePay across your district, without a store or godown.",
    suits: "Self-help groups, Griha Udyog members, teachers",
  },
];

export default function PartnerTypes() {
  return (
    <section aria-labelledby="partner-types-title" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2
            id="partner-types-title"
            className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
          >
            Four ways to partner with us
          </h2>
          <p className="mt-5 max-w-sm text-lg leading-relaxed">
            Tell us where you are and which one suits you. We will help you get started.
          </p>
          <Link href="/contact-us" className={`${secondary} mt-7 min-h-13 px-7`}>
            Apply to partner
          </Link>
        </div>
        <ul className="border-t border-ink/25">
          {types.map((type) => (
            <li key={type.title} className="border-b border-ink/25 py-7">
              <h3 className="text-2xl leading-tight font-medium tracking-[-0.02em] sm:text-3xl">
                {type.title}
              </h3>
              <p className="mt-2 max-w-xl text-lg leading-relaxed">{type.text}</p>
              <p className="mt-1 max-w-xl text-ink/75">Suits: {type.suits}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
