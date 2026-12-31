"use client";

import { QRCodeSVG } from "qrcode.react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  baseFee,
  distributorApi,
  formatRupees,
  gst,
  isPincode,
  isSample,
  registrationFee,
  sampleOtp,
  upiId,
  upiLink,
  type Details,
  type Documents,
  type PincodeResult,
} from "@/lib/distributor";
import { pill, primary } from "../button-styles";

type Step = "details" | "verify" | "documents" | "payment" | "done";
type Side = "front" | "back";
type Picture = { name: string; url: string | null };

const steps: { id: Step; label: string }[] = [
  { id: "details", label: "Details" },
  { id: "verify", label: "Verify" },
  { id: "documents", label: "KYC" },
  { id: "payment", label: "Payment" },
];

const declarations = [
  "I agree to complete KYC whenever it is required.",
  "I agree to add only genuine merchants and business owners.",
  "I agree to follow EzeePay's distributor policies and guidelines.",
  "I understand that breaking the policies may lead to suspension or termination.",
];

const sampleDetails: Details = {
  name: "Sample Name",
  mobile: "9000000000",
  email: "name@example.com",
  referralCode: "",
};
const sampleDocuments: Documents = {
  pan: "ABCDE1234F",
  aadhaarAddress: "12 Sample Street, New Delhi",
  shopName: "Sample General Store",
  shopAddress: "14 Sample Market, New Delhi",
};

const field =
  "mt-2 w-full rounded-md border-[1.5px] border-ink/25 bg-white px-4 py-3 placeholder:text-ink/55 focus:border-ink";
const heading = "text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.03em] outline-none";

function Field({
  label,
  optional,
  ...props
}: React.ComponentProps<"input"> & { label: string; optional?: boolean }) {
  return (
    <label className="block font-semibold">
      {label}
      {optional && <span className="font-normal text-ink/75"> (optional)</span>}
      <input required={!optional} {...props} className={`${field} font-normal ${props.className ?? ""}`} />
    </label>
  );
}

function TextArea({ label, ...props }: React.ComponentProps<"textarea"> & { label: string }) {
  return (
    <label className="block font-semibold">
      {label}
      <textarea required rows={2} {...props} className={`${field} resize-none font-normal`} />
    </label>
  );
}

export default function Reserve() {
  const pincode = useSearchParams().get("pincode") ?? "";
  // A new PIN code starts the form again.
  return <ReserveForm key={pincode} pincode={pincode} />;
}

function ReserveForm({ pincode }: { pincode: string }) {
  const [area, setArea] = useState<PincodeResult | null>(null);
  const [step, setStep] = useState<Step>("details");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [details, setDetails] = useState<Details>({ name: "", mobile: "", email: "", referralCode: "" });
  const [agreed, setAgreed] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [otp, setOtp] = useState("");
  const [resendIn, setResendIn] = useState(0);
  const [documents, setDocuments] = useState<Documents>({
    pan: "",
    aadhaarAddress: "",
    shopName: "",
    shopAddress: "",
  });
  const [pictures, setPictures] = useState<Partial<Record<Side, Picture>>>({});
  const [reference, setReference] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef<Step>("details");
  const [checkFailed, setCheckFailed] = useState(false);
  const valid = isPincode(pincode);

  useEffect(() => {
    if (!valid) return;
    let current = true;
    distributorApi.checkPincode(pincode).then(
      (answer) => current && setArea(answer),
      () => current && setCheckFailed(true),
    );
    return () => {
      current = false;
    };
  }, [pincode, valid]);

  // Tell screen readers about the new step, and show it from the top.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    title.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [step]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const timer = setTimeout(() => setResendIn(resendIn - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendIn]);

  const go = (next: Step) => {
    setError("");
    setStep(next);
  };

  /** Runs one request at a time and shows its error, if any. */
  const run = async (task: () => Promise<void>) => {
    if (busy) return;
    setError("");
    setBusy(true);
    try {
      await task();
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const sendCode = async () => {
    setBookingId(await distributorApi.sendOtp(pincode, details));
    setOtp("");
    setResendIn(45);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (step === "details") {
      if (!/^[6-9]\d{9}$/.test(details.mobile)) {
        setError("Please enter a 10-digit mobile number.");
      } else {
        run(async () => {
          await sendCode();
          go("verify");
        });
      }
    } else if (step === "verify") {
      run(async () => {
        await distributorApi.verifyOtp(bookingId, otp);
        go("documents");
      });
    } else if (step === "documents") {
      if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(documents.pan)) {
        setError("Please enter a valid PAN, such as ABCDE1234F.");
      } else if (!pictures.front || !pictures.back) {
        setError("Please add photos of both sides of your Aadhaar card.");
      } else {
        go("payment");
      }
    } else if (step === "payment") {
      if (!/^[A-Za-z0-9]{6,22}$/.test(reference)) {
        setError("Please enter the reference number from your UPI app.");
      } else {
        run(async () => {
          await distributorApi.submitPayment(bookingId, reference, documents);
          go("done");
        });
      }
    }
  };

  const addPicture = (side: Side, file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return setError("Please choose a photo.");
    if (file.size > 5 * 1024 * 1024) return setError("Please choose a photo smaller than 5 MB.");
    setError("");
    const old = pictures[side]?.url;
    if (old) URL.revokeObjectURL(old);
    setPictures({ ...pictures, [side]: { name: file.name, url: URL.createObjectURL(file) } });
  };

  const fillSample = () => {
    setError("");
    if (step === "details") {
      setDetails(sampleDetails);
      setAgreed(true);
    }
    if (step === "verify") setOtp(sampleOtp);
    if (step === "documents") {
      setDocuments(sampleDocuments);
      setPictures({
        front: { name: "Sample front", url: null },
        back: { name: "Sample back", url: null },
      });
    }
    if (step === "payment") setReference("SAMPLE123456");
  };

  if (!valid || checkFailed || (area && area.status !== "available")) {
    return (
      <div className="mx-auto max-w-2xl rounded-md bg-white p-7 text-center sm:p-12">
        <h1 className={heading}>
          {!valid
            ? "Choose a PIN code first"
            : checkFailed
              ? "We could not check this PIN code"
              : `PIN code ${pincode} is not available`}
        </h1>
        <p className="mt-4 text-lg text-ink/80">
          {checkFailed ? "Please go back and try again." : "Check your area, and reserve it if it is available."}
        </p>
        <Link href="/become-distributor#check" className={`${primary} mt-7`}>
          Check a PIN code
        </Link>
      </div>
    );
  }

  const current = steps.findIndex(({ id }) => id === step);

  return (
    <div className="mx-auto max-w-6xl">
      {isSample && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-md bg-[#c9caee] px-5 py-3.5">
          <p>
            <strong className="font-semibold">Sample page.</strong> Nothing is saved or sent. Please
            don&apos;t enter real documents or pay.
          </p>
          {step !== "done" && (
            <button
              type="button"
              onClick={fillSample}
              className={`${pill} cursor-pointer bg-white hover:bg-cream`}
            >
              Fill sample details
            </button>
          )}
        </div>
      )}

      <div className="grid items-start gap-5 lg:grid-cols-[1.7fr_1fr]">
        <div className="rounded-md bg-white p-6 sm:p-10">
          {step !== "done" && (
            <ol className="mb-9 grid grid-cols-4 gap-2 text-sm sm:text-base">
              {steps.map(({ id, label }, index) => (
                <li
                  key={id}
                  aria-current={id === step ? "step" : undefined}
                  className={`border-t-3 pt-2.5 ${index <= current ? "border-orange" : "border-ink/15"} ${id === step ? "font-semibold" : "text-ink/75"}`}
                >
                  {label}
                </li>
              ))}
            </ol>
          )}

          {step === "done" ? (
            <Done title={title} pincode={pincode} bookingId={bookingId} />
          ) : (
            <form onSubmit={submit} className="grid gap-5">
              {step === "details" && (
                <>
                  <h1 ref={title} tabIndex={-1} className={heading}>
                    Your details
                  </h1>
                  <Field
                    label="Full name"
                    autoComplete="name"
                    value={details.name}
                    onChange={(event) => setDetails({ ...details, name: event.target.value })}
                  />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Mobile number"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      value={details.mobile}
                      onChange={(event) =>
                        setDetails({ ...details, mobile: event.target.value.replace(/\D/g, "").slice(0, 10) })
                      }
                    />
                    <Field
                      label="Email"
                      type="email"
                      autoComplete="email"
                      value={details.email}
                      onChange={(event) => setDetails({ ...details, email: event.target.value })}
                    />
                  </div>
                  <Field
                    label="Referral code"
                    optional
                    value={details.referralCode}
                    onChange={(event) => setDetails({ ...details, referralCode: event.target.value })}
                  />
                  <div className="rounded-md bg-cream p-5">
                    <p className="font-semibold">Please read before you continue</p>
                    <ul className="mt-3 grid list-disc gap-1.5 pl-5 text-ink/85">
                      {declarations.map((text) => (
                        <li key={text}>{text}</li>
                      ))}
                    </ul>
                    <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
                      <input
                        type="checkbox"
                        required
                        checked={agreed}
                        onChange={(event) => setAgreed(event.target.checked)}
                        className="size-5 shrink-0 accent-ink"
                      />
                      I have read and agree to all of these
                    </label>
                  </div>
                </>
              )}

              {step === "verify" && (
                <>
                  <h1 ref={title} tabIndex={-1} className={heading}>
                    Verify your email
                  </h1>
                  <p className="text-lg text-ink/80">
                    Enter the 6-digit code we sent to{" "}
                    <strong className="font-semibold wrap-anywhere text-ink">{details.email}</strong>.
                  </p>
                  <Field
                    label="6-digit code"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    minLength={6}
                    value={otp}
                    onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
                    className="text-xl tracking-[0.2em]"
                  />
                  <div className="flex flex-wrap gap-x-6">
                    <button
                      type="button"
                      disabled={resendIn > 0 || busy}
                      onClick={() => run(sendCode)}
                      className="min-h-11 cursor-pointer font-semibold underline underline-offset-4 disabled:cursor-default disabled:font-normal disabled:no-underline"
                    >
                      {resendIn > 0 ? `Send a new code in ${resendIn}s` : "Send a new code"}
                    </button>
                    <button
                      type="button"
                      onClick={() => go("details")}
                      className="min-h-11 cursor-pointer font-semibold underline underline-offset-4"
                    >
                      Change email
                    </button>
                  </div>
                </>
              )}

              {step === "documents" && (
                <>
                  <h1 ref={title} tabIndex={-1} className={heading}>
                    Your documents
                  </h1>
                  <Field
                    label="PAN"
                    autoComplete="off"
                    placeholder="ABCDE1234F"
                    value={documents.pan}
                    onChange={(event) =>
                      setDocuments({ ...documents, pan: event.target.value.toUpperCase().slice(0, 10) })
                    }
                  />
                  <TextArea
                    label="Address on your Aadhaar card"
                    value={documents.aadhaarAddress}
                    onChange={(event) => setDocuments({ ...documents, aadhaarAddress: event.target.value })}
                  />
                  <fieldset>
                    <legend className="font-semibold">Photos of your Aadhaar card</legend>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      {(["front", "back"] as const).map((side) => {
                        const picture = pictures[side];
                        return (
                          <label
                            key={side}
                            className="relative grid aspect-[1.6] cursor-pointer place-items-center overflow-hidden rounded-md border-[1.5px] border-dashed border-ink/35 bg-cream p-3 text-center hover:border-ink has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-orange"
                          >
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(event) => addPicture(side, event.target.files?.[0])}
                            />
                            {picture?.url && (
                              // A photo from the visitor's own device, so the image optimizer can't be used.
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={picture.url} alt="" className="absolute inset-0 size-full object-cover" />
                            )}
                            <span
                              className={`relative ${picture ? "rounded-sm bg-white px-3 py-1.5 text-sm font-semibold" : ""}`}
                            >
                              {picture ? `Change ${side}` : `Add ${side} side`}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                  <Field
                    label="Shop name"
                    autoComplete="organization"
                    value={documents.shopName}
                    onChange={(event) => setDocuments({ ...documents, shopName: event.target.value })}
                  />
                  <TextArea
                    label="Shop address"
                    value={documents.shopAddress}
                    onChange={(event) => setDocuments({ ...documents, shopAddress: event.target.value })}
                  />
                </>
              )}

              {step === "payment" && (
                <>
                  <h1 ref={title} tabIndex={-1} className={heading}>
                    Pay {formatRupees(registrationFee)} by UPI
                  </h1>
                  <div className="grid items-center gap-6 rounded-md bg-cream p-5 sm:grid-cols-[13rem_1fr] sm:p-6">
                    <div className="w-full max-w-52">
                      <QRCodeSVG
                        value={upiLink}
                        title={`UPI QR code to pay ${formatRupees(registrationFee)} to EzeePay`}
                        fgColor="#14153f"
                        level="M"
                        marginSize={3}
                        className="h-auto w-full rounded-sm"
                      />
                      <p className="mt-2 text-center font-semibold">{upiId}</p>
                    </div>
                    <ol className="grid list-decimal gap-2.5 pl-5 text-lg">
                      <li>Scan the code with any UPI app.</li>
                      <li>Pay the full {formatRupees(registrationFee)} once.</li>
                      <li>Copy the UTR or reference number from your app.</li>
                    </ol>
                  </div>
                  <Field
                    label="UTR or reference number"
                    autoComplete="off"
                    value={reference}
                    onChange={(event) => setReference(event.target.value.replace(/\s/g, "").slice(0, 22))}
                  />
                </>
              )}

              <p role="alert" className="font-medium text-[#b3261e] empty:hidden">
                {error}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={busy || !area}
                  className={`${primary} min-h-13 cursor-pointer px-8 disabled:cursor-default disabled:opacity-70`}
                >
                  {busy ? "Please wait…" : step === "payment" ? "Submit payment" : "Continue"}
                </button>
                {step === "payment" && (
                  <button
                    type="button"
                    onClick={() => go("documents")}
                    className={`${pill} min-h-13 cursor-pointer border-[1.5px] border-ink px-7 hover:bg-cream`}
                  >
                    Back
                  </button>
                )}
              </div>
            </form>
          )}
        </div>

        <aside aria-label="Your reservation" className="rounded-md bg-navy p-7 text-peach max-lg:order-first sm:p-8">
          <div className="flex items-start justify-between gap-4 lg:block">
            <div>
              <p>Your PIN code</p>
              <p className="mt-1 text-4xl font-medium tracking-[-0.02em] lg:text-5xl">{pincode}</p>
              <p className="mt-1.5">{area?.place}</p>
            </div>
            {step === "details" && (
              <Link
                href="/become-distributor#check"
                className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
              >
                Change
              </Link>
            )}
          </div>
          <dl className="mt-6 grid gap-1.5 border-t border-peach/30 pt-5">
            <div className="flex justify-between gap-4">
              <dt>Registration charge</dt>
              <dd>{formatRupees(baseFee)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>GST (18%)</dt>
              <dd>{formatRupees(gst)}</dd>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between gap-4 font-semibold">
              <dt>Total, one time</dt>
              <dd className="text-2xl">{formatRupees(registrationFee)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-peach/90 max-lg:hidden">
            One full payment. Only one distributor is appointed for each PIN code.
          </p>
        </aside>
      </div>
    </div>
  );
}

function Done({
  title,
  pincode,
  bookingId,
}: {
  title: React.Ref<HTMLHeadingElement>;
  pincode: string;
  bookingId: string;
}) {
  const next = [
    { label: "Payment details received", text: "We have your reference number.", done: true },
    { label: "We check your payment", text: `PIN code ${pincode} is on hold for you until then.` },
    { label: "Your PIN code is active", text: "We email you and set up your Distributor ID." },
  ];
  return (
    <>
      <h1 ref={title} tabIndex={-1} className={heading}>
        Thank you, we are checking your payment
      </h1>
      <p className="mt-4 text-lg text-ink/80">
        You don&apos;t need to do anything else. Your booking number is{" "}
        <strong className="font-semibold whitespace-nowrap text-ink">{bookingId}</strong>.
      </p>
      <ol className="mt-9">
        {next.map((item) => (
          <li key={item.label} className="flex gap-4 border-t border-ink/15 py-5">
            <span
              aria-hidden="true"
              className={`mt-1.5 size-4 shrink-0 rounded-full border-2 border-orange ${item.done ? "bg-orange" : ""}`}
            />
            <div>
              <p className="text-lg font-semibold">
                {item.label}
                {item.done && <span className="sr-only"> (done)</span>}
              </p>
              <p className="text-ink/80">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link href="/" className={`${primary} mt-4`}>
        Back to home
      </Link>
    </>
  );
}
