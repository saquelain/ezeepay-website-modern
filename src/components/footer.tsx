import Link from "next/link";
import { loginUrl, pages, services } from "./nav-links";

const columns = [
  { title: "Services", links: services.map(({ title, href }) => ({ label: title, href })) },
  {
    title: "Company",
    links: [
      ...pages,
      { label: "Certificates", href: "/certificates" },
      { label: "Partner Login", href: loginUrl },
    ],
  },
  {
    title: "Follow us",
    links: [
      { label: "Facebook", href: "https://www.facebook.com/ezeepay.co.in/" },
      { label: "Instagram", href: "https://www.instagram.com/ezeepay.app/" },
      { label: "LinkedIn", href: "https://in.linkedin.com/company/ezeepay-digital-bharat" },
      { label: "X", href: "https://twitter.com/ezeepayofficial" },
      { label: "YouTube", href: "https://www.youtube.com/channel/UCicphjxypN0vC4JrsVG2sxQ" },
    ],
  },
];

const offices = [
  {
    title: "Noida, corporate office",
    address: "7th Floor, Bhutani Technopark, Tower D, Sector 127, Noida, Uttar Pradesh 201313",
  },
  {
    title: "Delhi, registered office",
    address: "D-19, A.F.E - 1, Okhla Vihar, NFC New Delhi, Delhi 110025",
  },
  {
    title: "Kolkata, regional office",
    address:
      "PS Abacus Tower, 3rd Floor, Office No. 342, Action Area IIE, New Town, Kolkata, West Bengal 700157",
  },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Refund Policy", href: "/refundpolicy" },
];

const link = "inline-block py-1.5 text-ink/80 underline-offset-4 hover:text-ink hover:underline";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-peach px-5 pt-16 sm:px-8 lg:pt-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-x-10 gap-y-12 grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <h2 className="text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.14] font-medium tracking-[-0.03em]">
              Need help? <em className="whitespace-nowrap text-navy/80 lg:block">Call us</em>
            </h2>
            <a
              href="tel:+919205621622"
              className="mt-6 block w-fit text-2xl font-medium tracking-[-0.02em] underline-offset-4 hover:underline"
            >
              +91 92056 21622
            </a>
            <a href="mailto:support@ezeepay.app" className={`${link} mt-1 text-lg`}>
              support@ezeepay.app
            </a>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-semibold">{column.title}</h2>
              <ul className="mt-2">
                {column.links.map(({ label, href }) => (
                  <li key={label}>
                    {href.startsWith("/") ? (
                      <Link href={href} className={link}>
                        {label}
                      </Link>
                    ) : (
                      <a href={href} className={link}>
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-8 border-t border-ink/20 pt-10 md:grid-cols-3">
          {offices.map((office) => (
            <div key={office.title}>
              <h2 className="font-semibold">{office.title}</h2>
              <address className="mt-2 max-w-xs leading-relaxed text-ink/80 not-italic">
                {office.address}
              </address>
            </div>
          ))}
        </div>

        <p className="mt-10 border-t border-ink/20 pt-8 leading-relaxed text-ink/80">
          Our lending partner is{" "}
          <a href="https://www.arthmate.com" className="underline underline-offset-4">
            ArthMate
          </a>
          . Grievance Redressal Officer: Ms. Deepika Rawat,{" "}
          <a
            href="mailto:statutory.compliance@arthmate.com"
            className="underline underline-offset-4"
          >
            statutory.compliance@arthmate.com
          </a>
          ,{" "}
          <a href="tel:+917835009643" className="whitespace-nowrap underline underline-offset-4">
            +91 78350 09643
          </a>
          .
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
          <p className="text-ink/80">© MJ Digital Services Pvt Ltd.</p>
          <ul className="flex flex-wrap gap-x-6">
            {legal.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={link}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* The name in large letters, cut off by the end of the page. */}
        <p
          aria-hidden="true"
          className="mt-12 -mb-[0.3em] pr-[0.11em] text-center text-[min(24vw,20rem)] leading-none font-semibold tracking-[-0.055em] text-[#ff9f63] select-none lg:mt-16"
        >
          EzeePay
        </p>
      </div>
    </footer>
  );
}
