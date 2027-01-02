import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Refund Policy | EzeePay",
  description: "Cancellations, refunds and replacements for services and products bought in the EzeePay app and partner panel.",
};

const support = <a href="mailto:support@ezeepay.app">support@ezeepay.app</a>;

const sections = [
  {
    title: "Recharges and payments",
    text: (
      <>
        <p>
          Please check the mobile, DTH, toll or data card number and the amount before you pay. A completed transaction is
          final, and we can’t refund one made with wrong details.
        </p>
        <p>
          If you were charged but the recharge has not arrived within 24 hours, write to {support} or raise a ticket. If we
          find that you paid and did not get it, we refund the money to your EzeePay Wallet within 7 working days of your
          email.
        </p>
      </>
    ),
  },
  {
    title: "Cancelling a service order",
    text: (
      <p>
        You can cancel within 24 hours of ordering if we have not processed the order yet. We then refund the full amount
        within 10 to 15 days. We can’t cancel an order that has already been processed.
      </p>
    ),
  },
  {
    title: "IT services",
    text: <p>An IT service can’t be taken back once it has been given. Changes to it may cost extra.</p>,
  },
  {
    title: "Services from other companies",
    text: (
      <p>
        When another company provides the service or product, its own refund and replacement rules and times apply.
      </p>
    ),
  },
  {
    title: "EzeePay Wallet",
    text: (
      <p>
        Money in your EzeePay Wallet can be used for services in the app and partner panel. It can’t be paid out, and it
        does not earn interest.
      </p>
    ),
  },
  {
    title: "Damaged products",
    text: (
      <p>
        Send us clear photos as soon as the product arrives, and return it within 3 days of delivery in its original,
        undamaged packing. We replace products with manufacturing defects only.
      </p>
    ),
  },
  {
    title: "How to ask for a refund",
    text: (
      <p>
        Write to {support} or raise a ticket in the app or partner panel. Tell us your current wallet balance and what
        went wrong.
      </p>
    ),
  },
  {
    title: "Changes to this policy",
    text: <p>We may update this policy. The newest version is always on this page, with its date at the top.</p>,
  },
];

export default function RefundPage() {
  return (
    <LegalPage
      title={<>Refund <em className="text-navy/75">Policy</em></>}
      intro="For services and products you buy in the EzeePay app and partner panel."
      updated="2 January 2027"
      sections={sections}
    />
  );
}
