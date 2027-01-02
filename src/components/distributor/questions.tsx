import { baseFee, formatRupees, gst, registrationFee } from "@/lib/distributor";
import { primary, secondary } from "../button-styles";

const questions = [
  {
    question: "How do I know my payment goes to EzeePay?",
    answer:
      "When you scan our QR code, your UPI app shows the name EZEEPAY. Check the name and the amount before you enter your UPI PIN. Pay only on this website, never to a person's own UPI ID.",
  },
  {
    question: "What happens after I pay?",
    answer:
      "You enter the reference number from your UPI app, and we hold your PIN code for you. Our team checks that the payment has reached us. Then we email you a receipt and set up your Distributor ID.",
  },
  {
    question: "How much do I pay in total?",
    answer: `${formatRupees(registrationFee)}, one time. That is ${formatRupees(baseFee)} plus ${formatRupees(gst)} GST. There is nothing more to pay later.`,
  },
  {
    question: "What do I need to register?",
    answer:
      "Your mobile number, email, PAN, photos of both sides of your Aadhaar card, and your shop name and address.",
  },
  {
    question: "Is my Aadhaar photo safe?",
    answer:
      "Your photos are kept in private storage, not on the website. Only our team can open them, and only to check who you are.",
  },
  {
    question: "Can another distributor take my PIN code?",
    answer: "No. Once your PIN code is active, it has one EzeePay distributor, and that is you.",
  },
];

export default function Questions() {
  return (
    <section aria-labelledby="questions-title" className="bg-cream px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h2
            id="questions-title"
            className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em]"
          >
            Still have <em className="block text-navy/75">a question?</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
            Talk to our team before you decide. Our help desk is open seven days a week.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:+919205621622" className={`${primary} min-h-13 px-7`}>
              Call +91 92056 21622
            </a>
            <a href="#check" className={`${secondary} min-h-13 px-7 hover:bg-white`}>
              Check your PIN code
            </a>
          </div>
        </div>
        <div className="border-t border-ink/20">
          {questions.map(({ question, answer }, index) => (
            <details key={question} name="distributor-questions" open={index === 0} className="group border-b border-ink/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-medium tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                {question}
                <svg
                  viewBox="0 0 12 8"
                  aria-hidden="true"
                  className="h-2 w-3 shrink-0 fill-none stroke-current stroke-2 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                >
                  <path d="m1 1.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <p className="max-w-xl pb-6 text-lg leading-relaxed text-ink/80">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
