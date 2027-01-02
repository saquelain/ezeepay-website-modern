import Image from "next/image";
import { offices } from "../offices";

// Copied from the company's own certificates on the previous EzeePay website.
const records = [
  { label: "Company", value: "MJ Digital Services Private Limited" },
  { label: "Registered on", value: "5 July 2018" },
  {
    label: "Company number (CIN)",
    value: "U74999DL2018PTC336180",
    link: { href: "https://www.mca.gov.in/", text: "Look it up on mca.gov.in" },
  },
  {
    label: "GST number",
    value: "07AALCM9474E1Z1",
    link: { href: "https://services.gst.gov.in/services/searchtp", text: "Look it up on gst.gov.in" },
  },
  { label: offices[0].title, value: offices[0].address },
];

export default function Proof() {
  return (
    <section aria-labelledby="proof-title" className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2
          id="proof-title"
          className="text-center text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
        >
          Check us <em className="text-navy/75">before you pay</em>
        </h2>
        <p className="mx-auto mt-5 max-w-[36rem] text-center text-lg leading-relaxed text-ink/80">
          EzeePay is a brand of MJ Digital Services. Here are our company records, so you can look
          us up yourself on the government websites.
        </p>
        <div className="mt-14 grid items-center gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-16">
          <figure>
            <div className="rounded-md bg-[#c9caee] p-5 sm:p-9">
              <Image
                src="/distributor/startup-india-certificate.webp"
                alt="Startup India certificate of recognition for MJ Digital Services Private Limited, number DIPP103204, valid up to 4 July 2028"
                width={1400}
                height={990}
                sizes="(min-width: 80rem) 36rem, (min-width: 64rem) 45vw, 100vw"
                className="w-full rounded-sm"
              />
            </div>
            <figcaption className="mt-4 text-ink/80">
              Recognised by Startup India, Government of India. Certificate DIPP103204.
            </figcaption>
          </figure>
          <dl className="border-t border-ink/15">
            {records.map(({ label, value, link }) => (
              <div key={label} className="border-b border-ink/15 py-4">
                <dt className="text-ink/75">{label}</dt>
                <dd className="mt-0.5 text-lg font-semibold wrap-anywhere">
                  {value}
                  {link && (
                    <a
                      href={link.href}
                      className="flex min-h-11 w-fit items-center text-base font-medium text-navy underline underline-offset-4"
                    >
                      {link.text}
                    </a>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
