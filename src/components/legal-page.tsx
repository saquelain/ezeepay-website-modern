import type { ReactNode } from "react";
import Footer from "./footer";
import Navbar from "./navbar";

type Props = {
  title: ReactNode;
  intro: string;
  updated: string;
  sections: { title: string; text: ReactNode }[];
};

/** One layout for the privacy, terms and refund pages. */
export default function LegalPage({ title, intro, updated, sections }: Props) {
  return (
    <>
      <Navbar />
      <main className="-mt-23 bg-white px-5 pt-32 pb-20 sm:-mt-25 sm:px-8 sm:pt-36 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-[clamp(2.5rem,5.6vw,5rem)] leading-[1.04] font-medium tracking-[-0.035em]">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">{intro}</p>
          <p className="mt-3 text-ink/75">Last updated on {updated}</p>
          <div className="mt-12 lg:mt-16">
            {sections.map((section) => (
              <section
                key={section.title}
                className="grid gap-x-12 gap-y-3 border-t border-ink/15 py-8 lg:grid-cols-[1fr_2fr] lg:py-10"
              >
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{section.title}</h2>
                <div className="max-w-2xl space-y-4 leading-relaxed text-ink/85 sm:text-lg sm:leading-relaxed [&_a]:font-semibold [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_li]:mt-1.5 [&_ul]:list-disc [&_ul]:pl-5">
                  {section.text}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
