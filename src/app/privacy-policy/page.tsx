import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | EzeePay",
  description: "What EzeePay collects about you, why we need it, who can see it and how to contact us about it.",
};

const sections = [
  {
    title: "Who we are",
    text: (
      <p>
        EzeePay is a brand of MJ Digital Services Pvt Ltd, D-19, A.F.E - 1, Okhla Vihar, NFC New Delhi, Delhi 110025.
        In this policy, “we” and “us” mean this company. The policy covers this website, the EzeePay app and the
        partner panel.
      </p>
    ),
  },
  {
    title: "When you apply as a distributor",
    text: (
      <>
        <p>We ask for:</p>
        <ul>
          <li>your name, mobile number, email, PIN code and referral code, if you have one</li>
          <li>your PAN, the address on your Aadhaar card and photos of both sides of the card</li>
          <li>your shop’s name and address</li>
          <li>the reference number of your UPI payment</li>
        </ul>
        <p>
          We use these to confirm who you are, check your payment, hold your PIN code, send you a receipt and set up
          your distributor account.
        </p>
      </>
    ),
  },
  {
    title: "When you send us a message",
    text: (
      <p>
        We keep your name, mobile number, email, PIN code and message, so that we can answer you.
      </p>
    ),
  },
  {
    title: "When you use the app or partner panel",
    text: (
      <>
        <p>
          We use your account and transaction details to provide the services you ask for, solve problems and disputes,
          prevent fraud, improve our services and tell you about offers and updates.
        </p>
        <p>
          We also send SMS messages, for example to reset a password, add a beneficiary or tell you about maintenance.
        </p>
      </>
    ),
  },
  {
    title: "Technical information",
    text: (
      <>
        <p>
          Our systems record your IP address, browser, operating system and the pages or services you use. We need this to
          keep our services running and safe.
        </p>
        <p>
          While you fill in the distributor form, your browser remembers your progress until you finish or close the tab.
        </p>
      </>
    ),
  },
  {
    title: "Who can see your information",
    text: (
      <>
        <p>We do not sell your personal information. We share it only:</p>
        <ul>
          <li>with our own staff who need it for their work</li>
          <li>with companies that host our website, store our data and send our emails</li>
          <li>with the bank, biller, insurer or travel company that provides a service you ask for</li>
          <li>with the authorities, when the law requires it or to stop fraud</li>
          <li>with a new owner, if our business is merged or sold. This policy would still apply</li>
        </ul>
        <p>Some of the companies that help us may store or handle information outside India.</p>
      </>
    ),
  },
  {
    title: "How we protect it",
    text: (
      <p>
        Your information is encrypted when it is sent to us. Aadhaar photos are kept in private storage, and only approved
        staff can open them after logging in with a password and a second code. No system is completely safe, so please
        tell us at once if you think someone has used your information wrongly.
      </p>
    ),
  },
  {
    title: "How long we keep it",
    text: (
      <p>
        We keep your information for as long as we need it for the reasons above, or for as long as tax, banking and
        other laws require. You can ask us to delete it earlier, and we will unless the law requires us to keep it.
      </p>
    ),
  },
  {
    title: "Your choices",
    text: (
      <p>
        You can ask us what we hold about you, ask us to correct or delete it, or take back your permission to use it. If
        you take back your permission, we may not be able to continue a service that needs that information.
      </p>
    ),
  },
  {
    title: "Questions and complaints",
    text: (
      <p>
        Write to <a href="mailto:support@ezeepay.app">support@ezeepay.app</a>. For a complaint, write to{" "}
        <a href="mailto:nodal@ezeepay.app">nodal@ezeepay.app</a>.
      </p>
    ),
  },
  {
    title: "Changes to this policy",
    text: <p>We may update this policy. The newest version is always on this page, with its date at the top.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title={<>Privacy <em className="text-navy/75">Policy</em></>}
      intro="What we collect, why we need it and who can see it, in plain words."
      updated="2 January 2027"
      sections={sections}
    />
  );
}
