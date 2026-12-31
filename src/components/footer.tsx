import Image from "next/image";
import Link from "next/link";
import { primary } from "./button-styles";
import { appUrl, loginUrl, pages, services } from "./nav-links";

const columns = [
  { title: "Services", links: services.map(({ title, href }) => ({ label: title, href })) },
  {
    title: "Company",
    links: [
      ...pages,
      { label: "Become a Distributor", href: "/become-distributor" },
      { label: "Certificates", href: "/certificates" },
      { label: "Partner Login", href: loginUrl },
    ],
  },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/ezeepay.co.in/",
    icon: <path d="M15 8h1.5V5h-2.3c-2.3 0-3.7 1.4-3.7 3.7V11H8v3h2.5v7h3.1v-7h2.5l.5-3h-3V9.1c0-.7.4-1.1 1.4-1.1z" />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ezeepay.app/",
    icon: (
      <>
        <path
          d="M8.5 4.5h7a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4v-7a4 4 0 0 1 4-4zM12 8.7a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6z"
          className="fill-none stroke-current stroke-[1.7]"
        />
        <circle cx="16.3" cy="7.7" r="1.1" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://in.linkedin.com/company/ezeepay-digital-bharat",
    icon: (
      <path d="M4.7 9.5h3V19h-3zM6.2 4.7a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zM9.8 9.5h2.9v1.3c.5-.9 1.6-1.5 2.9-1.5 2.7 0 3.7 1.6 3.7 4.2V19h-3v-4.9c0-1.3-.3-2.2-1.6-2.2-1.3 0-1.9.9-1.9 2.2V19h-3z" />
    ),
  },
  {
    label: "X",
    href: "https://twitter.com/ezeepayofficial",
    icon: (
      <path
        fillRule="evenodd"
        d="M4 4.5h4.9l3.7 5 4.4-5h2.2l-5.6 6.4 6.2 8.6h-4.9l-4.1-5.6-4.9 5.6H3.7l6.1-7zM7 6l8.8 12h1.2L8.2 6z"
      />
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCicphjxypN0vC4JrsVG2sxQ",
    icon: (
      <path
        fillRule="evenodd"
        d="M6.5 5.5h11a3.5 3.5 0 0 1 3.5 3.5v6a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 15V9a3.5 3.5 0 0 1 3.5-3.5zM10 9v6l5-3z"
      />
    ),
  },
];

const emails = [
  { label: "Information", email: "info@ezeepay.app" },
  { label: "Support", email: "support@ezeepay.app" },
  { label: "Grievances", email: "nodal@ezeepay.app" },
];

const offices = [
  {
    title: "Noida, corporate office",
    phone: "+91 11 44469751",
    address: "7th Floor, Bhutani Technopark, Tower D, Sector 127, Noida, Uttar Pradesh 201313",
  },
  {
    title: "Delhi, registered office",
    phone: "+91 81306 99931",
    address: "D-19, A.F.E - 1, Okhla Vihar, NFC New Delhi, Delhi 110025",
  },
  {
    title: "Kolkata, regional office",
    phone: "+91 81306 99931",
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
        <div className="grid grid-cols-2 gap-x-10 gap-y-12 md:grid-cols-[1fr_1fr_1.3fr] lg:grid-cols-[1.7fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-block rounded-md bg-white px-5 py-4">
              <Image
                src="/logo.png"
                alt="EzeePay home"
                width={833}
                height={120}
                sizes="222px"
                className="h-7 w-auto"
              />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-ink/80">
              Aadhaar payments, banking, recharge, bill payments and travel booking, all from one
              app. EzeePay is a brand of MJ Digital.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={`EzeePay on ${label}`}
                    className="grid size-11 place-items-center rounded-md bg-ink text-peach transition-colors hover:bg-orange hover:text-ink"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5.5 fill-current">
                      {icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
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
          <div className="col-span-2 md:col-span-1">
            <h2 className="font-semibold">Help desk</h2>
            <a
              href="tel:+919205621622"
              className="mt-3 block w-fit text-2xl font-medium tracking-[-0.02em] whitespace-nowrap underline-offset-4 hover:underline"
            >
              +91 92056 21622
            </a>
            <dl className="mt-3">
              {emails.map(({ label, email }) => (
                <div key={email} className="flex flex-wrap items-baseline gap-x-2 md:max-xl:block">
                  <dt>{label}</dt>
                  <dd>
                    <a href={`mailto:${email}`} className={link}>
                      {email}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <a href={appUrl} className={`${primary} mt-5`}>
              Download App
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-8 border-t border-ink/20 pt-10 md:grid-cols-3">
          {offices.map((office) => (
            <div key={office.title}>
              <h2 className="font-semibold">{office.title}</h2>
              <address className="mt-2 max-w-xs leading-relaxed text-ink/80 not-italic">
                {office.address}
              </address>
              <a href={`tel:${office.phone.replaceAll(" ", "")}`} className={`${link} mt-1`}>
                {office.phone}
              </a>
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

        {/* The name in large letters, cut off a little below the middle by the end of the page. */}
        <p
          aria-hidden="true"
          className="mt-10 -mb-[0.38em] pr-[0.11em] text-center text-[min(24vw,20rem)] leading-none font-semibold tracking-[-0.055em] text-[#ff9f63] select-none lg:mt-14"
        >
          EzeePay
        </p>
      </div>
    </footer>
  );
}
