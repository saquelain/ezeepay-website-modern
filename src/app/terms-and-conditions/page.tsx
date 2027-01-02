import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions | EzeePay",
  description: "The terms for using the EzeePay website, app and partner panel, and for reserving a PIN code as a distributor.",
};

const sections = [
  {
    title: "About these terms",
    text: (
      <p>
        EzeePay is a brand of MJ Digital Services Pvt Ltd. “We”, “us” and “our” mean this company. By using our website,
        app or services, you agree to these terms. If you don’t agree, please don’t use them. We may stop access for
        anyone who breaks these terms.
      </p>
    ),
  },
  {
    title: "Your details",
    text: (
      <p>
        Please give correct and complete information, and use only documents that are your own. Keep your passwords and
        codes private. Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we use your information.
      </p>
    ),
  },
  {
    title: "Reserving a PIN code",
    text: (
      <ul>
        <li>Each PIN code has one EzeePay distributor, and each person can hold one PIN code.</li>
        <li>The registration charge is shown before you pay. It is paid once, in full, by UPI.</li>
        <li>Checking a PIN code does not hold it. We hold it when you send your payment details and it is still free.</li>
        <li>
          If someone else’s payment details reach us first, we save yours and our team contacts you.
        </li>
        <li>The PIN code becomes yours when we have checked your payment and told you by email.</li>
      </ul>
    ),
  },
  {
    title: "Working as a distributor",
    text: (
      <p>
        You agree to complete KYC whenever it is required, to add only genuine merchants and business owners, and to
        follow our distributor policies. Breaking them may lead to suspension or termination.
      </p>
    ),
  },
  {
    title: "Services from other companies",
    text: (
      <p>
        Banks, billers, insurers, travel companies and others provide some of the services in EzeePay. Their own terms
        and prices apply too, and they can change them.
      </p>
    ),
  },
  {
    title: "Our content and name",
    text: (
      <p>
        The text, pictures and other material on this website belong to EzeePay or are used with permission. Please don’t
        copy or use them for business without our written permission. The same applies to the EzeePay name, logo and
        taglines.
      </p>
    ),
  },
  {
    title: "Our responsibility",
    text: (
      <p>
        We work to keep our services correct and available, but we can’t promise that they will never have errors or
        breaks. As far as the law allows, we are not responsible for losses caused by wrong details you enter, or by a
        fault or virus on your own device.
      </p>
    ),
  },
  {
    title: "Law",
    text: <p>The laws of India apply to these terms, and Indian courts decide any dispute.</p>,
  },
  {
    title: "Changes and questions",
    text: (
      <p>
        We may update these terms. The newest version is always on this page. For questions, write to{" "}
        <a href="mailto:legal@ezeepay.app">legal@ezeepay.app</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title={<>Terms <em className="text-navy/75">&amp; Conditions</em></>}
      intro="Please read these before you use EzeePay or reserve a PIN code."
      updated="2 January 2027"
      sections={sections}
    />
  );
}
