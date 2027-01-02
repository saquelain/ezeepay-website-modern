import type { Metadata } from "next";
import Image from "next/image";
import { primary, secondary } from "@/components/button-styles";
import ContactForm from "@/components/contact-form";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { offices } from "@/components/offices";

export const metadata: Metadata = {
  title: "Contact us | EzeePay",
  description:
    "Call or write to EzeePay. Ask about becoming a retailer or distributor, or get help with your EzeePay account.",
};

const emails = [
  { label: "Questions", email: "info@ezeepay.app" },
  { label: "Help with your account", email: "support@ezeepay.app" },
  { label: "Complaints", email: "nodal@ezeepay.app" },
  { label: "Legal", email: "legal@ezeepay.app" },
];

const reasons = [
  {
    title: "Become a distributor",
    text: "See if your PIN code is free, and reserve it yourself.",
    link: "Check your PIN code",
    href: "/become-distributor",
    tile: "bg-[#ff9f63]",
  },
  {
    title: "Open EzeePay in your shop",
    text: "Offer banking, recharge and travel booking at your counter.",
    link: "Ask about becoming a retailer",
    href: "#message",
    tile: "bg-[#ffd0b0]",
  },
  {
    title: "Get help with your account",
    text: "Write to our support team about a payment or your login.",
    link: "support@ezeepay.app",
    href: "mailto:support@ezeepay.app",
    tile: "bg-[#c9caee]",
  },
];

const heading = "text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em]";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <section
          aria-labelledby="contact-title"
          className="-mt-23 bg-white px-5 pt-32 pb-20 sm:-mt-25 sm:px-8 sm:pt-36 lg:pb-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
              <div>
                <h1
                  id="contact-title"
                  className="text-[clamp(2.5rem,5.6vw,5rem)] leading-[1.04] font-medium tracking-[-0.035em]"
                >
                  Talk to us, <em className="block text-navy/75">we will help</em>
                </h1>
                <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink/80">
                  Want to work with EzeePay, or need help with your account? Call us, or send a
                  message and our team will get back to you.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="tel:+919205621622" className={`${primary} min-h-13 px-7`}>
                    Call +91 92056 21622
                  </a>
                  <a href="#message" className={`${secondary} min-h-13 px-7`}>
                    Send a message
                  </a>
                </div>
                <p className="mt-5 text-ink/80">Our help desk is open seven days a week.</p>
              </div>
              {/* A free stock photo from pexels.com, number 4308091. */}
              <Image
                src="/contact/two-people-at-work.webp"
                alt="A woman and a man smiling as they work together at a laptop"
                width={1400}
                height={1207}
                preload
                sizes="(min-width: 80rem) 36rem, (min-width: 64rem) 44vw, 100vw"
                className="w-full rounded-md"
              />
            </div>

            <h2 className="sr-only">How can we help?</h2>
            <ul className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-20">
              {reasons.map((reason) => (
                <li key={reason.title} className={`flex flex-col rounded-md p-6 sm:p-8 lg:min-h-64 ${reason.tile}`}>
                  <h3 className="text-2xl font-semibold tracking-tight">{reason.title}</h3>
                  <p className="mt-2 mb-8 leading-relaxed">{reason.text}</p>
                  <a
                    href={reason.href}
                    className="mt-auto inline-flex min-h-11 w-fit items-center font-semibold underline underline-offset-4"
                  >
                    {reason.link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="message"
          aria-labelledby="message-title"
          className="scroll-mt-4 border-t border-ink/10 bg-white px-5 py-20 sm:px-8 lg:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <h2 id="message-title" className={heading}>
                Send us <em className="block text-navy/75">a message</em>
              </h2>
              <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink/80">
                Tell us what you need, and the right person in our team will call or write to you.
                You can also email us directly.
              </p>
              <dl className="mt-8 max-w-[30rem] border-t border-ink/15">
                {emails.map(({ label, email }) => (
                  <div key={email} className="flex flex-wrap items-center justify-between gap-x-6 border-b border-ink/15 py-2.5">
                    <dt className="text-ink/80">{label}</dt>
                    <dd>
                      <a href={`mailto:${email}`} className="inline-block py-1.5 font-semibold underline-offset-4 hover:underline">
                        {email}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <ContactForm />
          </div>
        </section>

        <section aria-labelledby="offices-title" className="bg-cream px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <h2
              id="offices-title"
              className={heading}
            >
              Visit us <em className="text-navy/75">in person</em>
            </h2>
            <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
              {offices.map((office) => (
                <li key={office.title} className="flex flex-col overflow-hidden rounded-md bg-white">
                  <Image
                    src={office.photo.src}
                    alt={office.photo.alt}
                    width={900}
                    height={643}
                    sizes="(min-width: 80rem) 26rem, (min-width: 48rem) 32vw, 100vw"
                    className="w-full"
                  />
                  <div className="flex grow flex-col p-6 sm:p-8">
                  <h3 className="text-xl font-semibold tracking-tight">{office.title}</h3>
                  <address className="mt-3 mb-6 leading-relaxed text-ink/80 not-italic">{office.address}</address>
                  <div className="mt-auto flex flex-wrap gap-x-6">
                    <a
                      href={`tel:${office.phone.replaceAll(" ", "")}`}
                      className="inline-flex min-h-11 items-center font-semibold whitespace-nowrap underline-offset-4 hover:underline"
                    >
                      {office.phone}
                    </a>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`}
                      className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4"
                    >
                      Open map<span className="sr-only"> of {office.title}</span>
                    </a>
                  </div>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink/75">The photos show each city or the area near it, not our buildings.</p>
          </div>
        </section>
      </main>
      <Footer showOffices={false} />
    </>
  );
}
