import DotCanvas from "./dot-canvas";
import { appUrl } from "./nav-links";
import { primary } from "./button-styles";

const reasons = [
  {
    title: "Earn on every transaction",
    text: "Each time you serve a customer through EzeePay, you earn a commission.",
    colours: "bg-orange text-ink",
    shape: "percent",
    label: "A percent sign made of dots",
  },
  {
    title: "Start with the shop you have",
    text: "Kirana, medical, clothing, hardware or mobile recharge: add EzeePay to it with a minimum investment.",
    colours: "bg-cream text-ink",
    shape: "shop",
    label: "A shop front made of dots",
  },
  {
    title: "Join 500,000+ agents",
    text: "Retailers all over India already trust EzeePay to serve their customers.",
    colours: "bg-navy text-white",
    shape: "network",
    label: "A globe of dots with connected points",
  },
] as const;

export default function WhyJoin() {
  return (
    <section aria-labelledby="why-title" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
          <h2
            id="why-title"
            className="max-w-3xl text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em]"
          >
            Why shop owners join EzeePay
          </h2>
          <a href={appUrl} className={`${primary} min-h-13 px-7 lg:mb-2`}>
            Become an agent
          </a>
        </div>

        {/* On large screens each panel sticks, and the next one slides over it. */}
        <ul className="mt-12 grid gap-5 lg:mt-16">
          {reasons.map((reason, index) => (
            <li
              key={reason.title}
              style={{ "--stack": `${6.5 + index * 1.25}rem` } as React.CSSProperties}
              className={`stacked grid items-center overflow-clip rounded-[2rem] lg:min-h-[min(34rem,calc(100svh-10.5rem))] lg:grid-cols-[1.15fr_1fr] lg:rounded-[2.5rem] ${reason.colours}`}
            >
              <div className="relative z-10 p-7 pb-0 sm:p-10 sm:pb-0 lg:p-14">
                <h3 className="max-w-xl text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.04] font-medium tracking-[-0.035em]">
                  {reason.title}
                </h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
                  {reason.text}
                </p>
              </div>
              <div className="relative mx-auto aspect-square w-4/5 max-w-sm lg:w-full lg:max-w-[min(28rem,calc(100svh-14rem))]">
                <DotCanvas shape={reason.shape} label={reason.label} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
