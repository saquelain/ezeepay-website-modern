import { baseFee, formatRupees, gst, registrationFee } from "@/lib/distributor";
import { pill } from "../button-styles";

const steps = [
  { title: "Check your PIN code", text: "See if your area is still available." },
  { title: "Share your details", text: "Your name, mobile number and email. We send a code to your email." },
  { title: "Add your documents", text: "Your PAN, Aadhaar and shop details." },
  { title: "Pay once by UPI", text: "Scan the QR code, pay, and enter the reference number." },
  { title: "Your PIN code is active", text: "We check your payment and set up your Distributor ID." },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="steps-title" className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2
          id="steps-title"
          className="text-center text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em] text-balance"
        >
          Five steps <em className="text-navy/75">to your own area</em>
        </h2>
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <ol>
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-5 border-t border-ink/15 py-6 first:border-0 first:pt-0 sm:gap-8">
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-sm bg-peach font-semibold"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{step.title}</h3>
                  <p className="mt-1 text-lg leading-relaxed text-ink/80">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-col justify-between gap-14 rounded-md bg-navy p-7 text-peach sm:p-10">
            <div>
              <h3 className="text-lg">Registration charge</h3>
              <p className="mt-3 text-[clamp(3.5rem,8vw,6rem)] leading-none font-medium tracking-[-0.05em]">
                {formatRupees(registrationFee)}
              </p>
              <p className="mt-3">
                {formatRupees(baseFee)} + {formatRupees(gst)} GST (18%)
              </p>
            </div>
            <div>
              <p className="max-w-sm text-lg leading-relaxed">
                One full payment, one time. There are no part payments and nothing more to pay later.
              </p>
              <a
                href="#check"
                className={`${pill} mt-7 min-h-13 bg-peach px-7 text-ink hover:bg-white`}
              >
                Check your PIN code
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
