import type { Metadata } from "next";
import Image from "next/image";
import { company, gst, startupIndia } from "@/components/certificates";
import Footer from "@/components/footer";
import GetStarted from "@/components/get-started";
import Navbar from "@/components/navbar";

export const metadata: Metadata = {
  title: "Certificates | EzeePay",
  description:
    "The company, GST and Startup India certificates of MJ Digital Services, the company behind EzeePay, and how to check each one.",
};

const certificates = [
  {
    ...company,
    text: "EzeePay is a brand of MJ Digital Services Private Limited. The company was registered in Delhi on 5 July 2018.",
    numberLabel: "Company number (CIN)",
    how: "Search for the company number",
    tile: "bg-[#ffd0b0]",
  },
  {
    ...startupIndia,
    text: "The Government of India recognises our company as a startup in finance technology. The certificate is valid up to 4 July 2028.",
    numberLabel: "Certificate number",
    how: "Enter the certificate number",
    tile: "bg-[#c9caee]",
  },
  {
    ...gst,
    text: "We are registered for GST, and have been since 9 August 2018.",
    numberLabel: "GST number (GSTIN)",
    how: "Enter the GST number",
    tile: "bg-[#ff9f63]",
  },
];

export default function CertificatesPage() {
  return (
    <>
      <Navbar />
      <main>
        <section
          aria-labelledby="certificates-title"
          className="-mt-23 bg-white px-5 pt-32 pb-20 sm:-mt-25 sm:px-8 sm:pt-36 lg:pb-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.5fr_1fr]">
              <h1
                id="certificates-title"
                className="text-[clamp(2.5rem,5.6vw,5rem)] leading-[1.04] font-medium tracking-[-0.035em]"
              >
                A real company <em className="block text-navy/75">you can check</em>
              </h1>
              <p className="max-w-[33rem] text-lg leading-relaxed text-ink/80 lg:pb-2">
                These are our certificates from the Government of India. Don&apos;t just take our
                word for it: look up each number yourself on the official website.
              </p>
            </div>
            <ul className="mt-14 grid gap-16 lg:mt-20 lg:gap-24">
              {certificates.map(({ name, number, image, check, text, numberLabel, how, tile }, index) => (
                <li key={name} className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
                  <div className={`grid aspect-[1.3] place-items-center rounded-md p-5 sm:p-10 ${tile}`}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      preload={index === 0}
                      sizes="(min-width: 80rem) 38rem, (min-width: 64rem) 48vw, 90vw"
                      className="w-full rounded-sm"
                    />
                  </div>
                  <div>
                    <h2 className="text-[clamp(1.9rem,3.4vw,3.25rem)] leading-[1.1] font-medium tracking-[-0.03em]">
                      {name}
                    </h2>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/80">{text}</p>
                    <dl className="mt-7 border-y border-ink/15 py-4">
                      <dt className="text-ink/75">{numberLabel}</dt>
                      <dd className="mt-0.5 text-xl font-semibold wrap-anywhere">{number}</dd>
                    </dl>
                    <p className="mt-4 text-ink/80">
                      {how} on{" "}
                      <a
                        href={check.href}
                        className="inline-block py-2 font-semibold text-navy underline underline-offset-4"
                      >
                        {check.site}
                      </a>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-14 text-ink/75 lg:mt-20">
              The company and GST certificates are shown in part.
            </p>
          </div>
        </section>
        <GetStarted />
      </main>
      <Footer />
    </>
  );
}
