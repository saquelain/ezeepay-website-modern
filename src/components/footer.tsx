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

const link = "inline-block py-1.5 text-white/85 underline-offset-4 hover:text-white hover:underline";

export default function Footer() {
  return (
    <footer className="rounded-t-[2.5rem] bg-ink px-5 pt-16 pb-10 text-white sm:px-8 lg:rounded-t-[4rem] lg:pt-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-x-10 gap-y-12 grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <h2 className="font-semibold">Help desk</h2>
            <a
              href="tel:+919205621622"
              className="mt-3 block w-fit text-3xl font-medium tracking-[-0.02em] underline-offset-4 hover:underline"
            >
              +91 92056 21622
            </a>
            <a href="mailto:support@ezeepay.app" className={`${link} mt-2 text-lg`}>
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

        <div className="mt-14 grid gap-x-10 gap-y-8 border-t border-white/20 pt-10 md:grid-cols-3">
          {offices.map((office) => (
            <div key={office.title}>
              <h2 className="font-semibold">{office.title}</h2>
              <address className="mt-2 max-w-xs leading-relaxed text-white/85 not-italic">
                {office.address}
              </address>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-3xl border-t border-white/20 pt-8 leading-relaxed text-white/85">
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
          <p className="text-white/85">© MJ Digital Services Pvt Ltd.</p>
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
      </div>
    </footer>
  );
}
