const benefits = [
  {
    title: "Create your own retailers",
    text: "Create Retailer (RT) IDs yourself, under your Distributor ID.",
    tile: "bg-[#c9caee]",
  },
  {
    title: "Our teams add to your network",
    text: "Retailers created in your PIN code by our field and office teams are mapped under your Distributor ID.",
    tile: "bg-[#ffd0b0]",
  },
  {
    title: "Bring in existing retailers",
    text: "Send us a mapping request to move existing company retailers under your Distributor ID.",
    tile: "bg-cream",
  },
  {
    title: "Dedicated support",
    text: "Get support of your own, so your business runs smoothly and keeps growing.",
    tile: "bg-cream",
  },
];

const tile = "flex flex-col justify-between gap-12 rounded-md p-7 sm:p-8";

export default function Benefits() {
  return (
    <section
      aria-labelledby="benefits-title"
      className="border-t border-ink/10 bg-white px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="benefits-title"
          className="text-center text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
        >
          What you get <em className="text-navy/75">in your area</em>
        </h2>
        <p className="mx-auto mt-5 max-w-[31rem] text-center text-lg leading-relaxed text-ink/80">
          Your PIN code belongs to you alone. The shops you add there, and the ones our own teams
          add for you, all come under your Distributor ID.
        </p>
        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-5">
          <li className={`${tile} bg-[#ff9f63] sm:col-span-2 lg:col-span-1 lg:row-span-2`}>
            <p>
              <span className="text-xl">Up to</span>
              <span className="mt-1 block text-[clamp(4rem,8vw,7rem)] leading-none font-medium tracking-[-0.05em]">
                ₹1.50
              </span>
            </p>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">Higher commission</h3>
              <p className="mt-2 max-w-sm leading-relaxed">
                Earn a commission of up to ₹1.50 on every transaction.
              </p>
            </div>
          </li>
          {benefits.map((benefit) => (
            <li key={benefit.title} className={`${tile} justify-end lg:min-h-64 ${benefit.tile}`}>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">{benefit.title}</h3>
                <p className="mt-2 max-w-sm leading-relaxed text-ink/85">{benefit.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
