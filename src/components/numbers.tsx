import Image from "next/image";
import CountUp from "./count-up";

const numbers = [
  {
    value: 5,
    unit: " crore+",
    label: "Customers served",
    tile: "bg-[#ff9f63] sm:col-span-2",
    size: "text-[clamp(3.25rem,7.5vw,6.75rem)]",
  },
  {
    value: 10000,
    unit: "+",
    label: "PIN codes reached",
    tile: "bg-navy text-peach",
    size: "text-[clamp(2.75rem,4.4vw,4rem)]",
  },
  {
    value: 2,
    unit: " lakh",
    label: "Transactions a day on average",
    tile: "bg-[#ffd0b0]",
    size: "text-[clamp(2.75rem,4.4vw,4rem)]",
  },
];

export default function Numbers() {
  return (
    <section aria-labelledby="numbers-title" className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2
          id="numbers-title"
          className="mx-auto max-w-4xl text-center text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
        >
          Digital banking made easy for <em className="text-navy/75">rural India</em>
        </h2>
        <p className="mx-auto mt-5 max-w-[41rem] text-center text-lg leading-relaxed text-ink/80">
          We want digital banking to be easy and within reach in every village and rural area of
          India. Our agents bring it to their own neighbourhood, from the shops people already
          visit every day.
        </p>
        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-2">
          <Image
            src="/numbers/woman-in-orange-dupatta.webp"
            alt="A smiling woman holding out her orange dupatta"
            width={1392}
            height={1200}
            sizes="(min-width: 80rem) 40rem, (min-width: 64rem) 48vw, 100vw"
            className="aspect-[1.16] size-full rounded-md object-cover"
          />
          <dl className="grid gap-5 sm:grid-cols-2">
            {numbers.map((number) => (
              <div
                key={number.label}
                className={`flex min-h-44 flex-col justify-between gap-8 rounded-md p-6 sm:min-h-56 lg:p-7 ${number.tile}`}
              >
                <dt className="text-lg">{number.label}</dt>
                <dd
                  className={`leading-none font-medium tracking-[-0.04em] whitespace-nowrap ${number.size}`}
                >
                  <CountUp value={number.value} unit={number.unit} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
