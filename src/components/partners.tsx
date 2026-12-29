import Image from "next/image";

// Sizes are balanced by eye, so wide and tall logos carry the same weight.
const partners = [
  { name: "Protean", file: "protean", width: 144, height: 46 },
  { name: "Mantra", file: "mantra", width: 164, height: 41 },
  { name: "Mentation Technologies", file: "mentation", width: 69, height: 64 },
  { name: "Noble Web Studio", file: "noble-web-studio", width: 210, height: 32 },
  { name: "CredoPay", file: "credopay", width: 149, height: 44 },
  { name: "Decentro", file: "decentro", width: 242, height: 27 },
  { name: "Prtainment Media and Communications", file: "prtainment", width: 105, height: 63 },
  { name: "Tork", file: "tork", width: 113, height: 59 },
  { name: "Vakilgiri", file: "vakilgiri", width: 173, height: 39 },
  { name: "Zopper", file: "zopper", width: 150, height: 44 },
];

function Logos({ copy = false }: { copy?: boolean }) {
  return (
    <ul
      aria-hidden={copy}
      className={`flex min-w-screen shrink-0 items-center justify-around gap-16 pr-16 sm:gap-24 sm:pr-24 ${copy ? "motion-reduce:hidden" : ""}`}
    >
      {partners.map((partner) => (
        <li key={partner.file} className="shrink-0">
          <Image
            src={`/partners/${partner.file}.webp`}
            alt={copy ? "" : partner.name}
            width={partner.width}
            height={partner.height}
            loading="eager"
            unoptimized
            className="max-w-none opacity-90"
          />
        </li>
      ))}
    </ul>
  );
}

export default function Partners() {
  return (
    <section aria-labelledby="partners-title" className="relative pt-22 pb-16 lg:pt-0 lg:pb-20">
      <h2 id="partners-title" className="sr-only">
        Our partners
      </h2>
      <div className="marquee relative z-10 overflow-hidden motion-reduce:overflow-x-auto">
        <div className="marquee-track flex w-max">
          <Logos />
          <Logos copy />
        </div>
      </div>
    </section>
  );
}
