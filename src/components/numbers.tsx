const numbers = [
  { value: "5 crore+", label: "customers served" },
  { value: "10,000+", label: "PIN codes reached" },
  { value: "2 lakh", label: "transactions a day on average" },
];

export default function Numbers() {
  return (
    <section
      aria-labelledby="numbers-title"
      className="rounded-[2.5rem] bg-ink px-5 py-20 text-white sm:px-8 lg:rounded-[4rem] lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <h2
          id="numbers-title"
          className="max-w-4xl text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
        >
          Making digital banking easy for rural India
        </h2>
        <dl className="mt-14 grid gap-10 sm:grid-cols-3 lg:mt-24">
          {numbers.map((number) => (
            <div key={number.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-lg text-white/85">{number.label}</dt>
              <dd className="text-[clamp(2.5rem,5.5vw,5rem)] leading-none font-medium tracking-[-0.035em] whitespace-nowrap">
                {number.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
