import Image from "next/image";
import ArrowLink from "./arrow-link";

const types = [
  {
    name: "Agent",
    heading: "Serve the customers you already have",
    text: "Offer EzeePay services to the people who already visit your shop, and earn a commission. It suits kirana, medical and clothing shops, restaurants and travel agencies.",
    link: "Apply as an agent",
    image: "/partner-types/agent.webp",
  },
  {
    name: "Distributor",
    heading: "Bring EzeePay to the shops you know",
    text: "Add the shops in your network and earn a commission. It suits telecom, pharma, retail and FMCG businesses.",
    link: "Check your PIN code",
    href: "/become-distributor",
    image: "/partner-types/distributor.webp",
  },
  {
    name: "Master Distributor",
    heading: "Build a larger chain",
    text: "Set up and support a chain of distributors and agents. It suits self-help groups, Griha Udyog members and teachers.",
    link: "Apply as a master distributor",
    image: "/partner-types/master-distributor.webp",
  },
  {
    name: "District Franchise",
    heading: "Represent EzeePay in your district",
    text: "Run it all digitally, without a store or a godown. It suits self-help groups, Griha Udyog members and teachers.",
    link: "Apply for a franchise",
    image: "/partner-types/district-franchise.webp",
  },
];

export default function PartnerTypes() {
  return (
    <section
      aria-labelledby="partner-types-title"
      className="bg-cream px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="partner-types-title"
          className="text-center text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
        >
          Four ways to <em className="text-navy/75">partner with us</em>
        </h2>
        <p className="mx-auto mt-5 max-w-[41rem] text-center text-lg leading-relaxed text-ink/80">
          Run a shop, manage a network of shops or look after a whole district. Tell us where you
          are and which one suits you, and our team will help you with every step to get started.
        </p>
        <ul className="mt-14 grid gap-14 lg:mt-20 lg:gap-20">
          {types.map((type, index) => (
            <li key={type.name} className="grid items-center gap-7 lg:grid-cols-2 lg:gap-5">
              <div className={index % 2 === 0 ? "lg:order-2" : ""}>
                {/* Decorative: the text beside it says the same. */}
                <Image
                  src={type.image}
                  alt=""
                  width={1100}
                  height={880}
                  sizes="(min-width: 80rem) 40rem, (min-width: 64rem) 48vw, 100vw"
                  className="w-full rounded-md"
                />
              </div>
              <div className="px-2 lg:px-14 xl:px-18">
                <p className="text-ink/75">{type.name}</p>
                <h3 className="mt-3 max-w-md text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.14] font-medium tracking-[-0.03em] text-balance">
                  {type.heading}
                </h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-ink/80">{type.text}</p>
                <ArrowLink href={type.href ?? "/contact-us"}>{type.link}</ArrowLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
