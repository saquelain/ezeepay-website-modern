import type { Metadata } from "next";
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

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <section
          aria-labelledby="contact-title"
          className="-mt-23 bg-white px-5 pt-32 pb-20 sm:-mt-25 sm:px-8 sm:pt-36 lg:pb-28"
        >
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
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
              <p className="mt-10 font-semibold">Help desk, seven days a week</p>
              <a
                href="tel:+919205621622"
                className="mt-1 inline-block text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em] whitespace-nowrap underline-offset-8 hover:underline"
              >
                +91 92056 21622
              </a>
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
              className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em]"
            >
              Visit us <em className="text-navy/75">in person</em>
            </h2>
            <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
              {offices.map((office) => (
                <li key={office.title} className="flex flex-col rounded-md bg-white p-6 sm:p-8">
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
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer showOffices={false} />
    </>
  );
}
