"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  distributorApi,
  formatRupees,
  isPincode,
  isSample,
  registrationFee,
  type PincodeResult,
  type PincodeStatus,
} from "@/lib/distributor";
import { pill, primary } from "../button-styles";
import { areas, yourArea } from "./map-areas";
import PincodeInput from "./pincode-input";

const areaColours: Record<PincodeStatus | "unknown", { fill: string; label: string }> = {
  unknown: { fill: "#ff9f63", label: "Only yours" },
  available: { fill: "#ff9f63", label: "Available" },
  taken: { fill: "#14153f", label: "Taken" },
  reserved: { fill: "#ffd0b0", label: "On hold" },
};

// Mostly lavender, with a few lighter areas.
const tints = ["#c9caee", "#c9caee", "#dcddf4", "#c9caee", "#ffe6d6", "#c9caee", "#dcddf4"];

const facts = [
  { value: "Since 2018", label: "A registered Indian company" },
  { value: "5 lakh+", label: "EzeePay shops" },
  { value: "5 crore+", label: "Customers served" },
  { value: "10,000+", label: "PIN codes reached" },
];

const messages: Record<PincodeStatus, { title: string; text: string }> = {
  available: {
    title: "is available",
    text: "Reserve it now, and no other distributor can take it.",
  },
  taken: {
    title: "is already taken",
    text: "Another distributor looks after this area. Try a PIN code near it.",
  },
  reserved: {
    title: "is on hold",
    text: "We are checking someone's payment for this PIN code. Please try again later.",
  },
};

export default function DistributorHero() {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState<PincodeResult | null>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  // Only the newest check may show its answer.
  const latest = useRef(0);

  const change = (value: string) => {
    latest.current += 1;
    setPincode(value);
    setResult(null);
    setChecking(false);
    setError("");
  };

  const check = async (value: string) => {
    change(value);
    if (!isPincode(value)) {
      setError("Please enter a 6-digit PIN code.");
      return;
    }
    const id = latest.current;
    setChecking(true);
    try {
      const answer = await distributorApi.checkPincode(value);
      if (id === latest.current) setResult(answer);
    } catch (problem) {
      if (id === latest.current) {
        setError(problem instanceof Error ? problem.message : "We could not check this PIN code. Please try again.");
      }
    } finally {
      if (id === latest.current) setChecking(false);
    }
  };

  const area = areaColours[result?.status ?? "unknown"];

  return (
    <section
      aria-labelledby="distributor-title"
      className="bg-white px-5 pt-32 pb-20 -mt-23 sm:px-8 sm:-mt-25 sm:pt-36 lg:pb-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <h1
            id="distributor-title"
            className="text-[clamp(2.5rem,5.6vw,5rem)] leading-[1.04] font-medium tracking-[-0.035em]"
          >
            One PIN code, <em className="block text-navy/75">one distributor</em>
          </h1>
          <p className="mt-6 max-w-[33rem] text-lg leading-relaxed text-ink/80">
            Become the only EzeePay distributor in your PIN code. Build your own network of shops
            there and earn a commission on their transactions.
          </p>

          <form
            id="check"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              check(pincode);
            }}
            className="mt-9 max-w-[33rem] scroll-mt-32"
          >
            <label htmlFor="pincode" className="font-semibold">
              Is your PIN code available?
            </label>
            <div className="mt-3 flex gap-2.5 max-[380px]:flex-col">
              <PincodeInput
                id="pincode"
                value={pincode}
                onChange={change}
                aria-invalid={!!error}
                aria-describedby="pincode-answer"
              />
              <button
                type="submit"
                disabled={checking}
                className={`${primary} min-h-14 shrink-0 cursor-pointer px-7 disabled:cursor-default disabled:opacity-70`}
              >
                {checking ? "Checking…" : "Check"}
              </button>
            </div>

            <div id="pincode-answer" aria-live="polite" className="mt-4 lg:min-h-52">
              {error && <p className="font-medium text-[#b3261e]">{error}</p>}
              {!error && !result && (
                <p className="text-ink/75">
                  One-time registration of {formatRupees(registrationFee)}, including GST, paid in full by UPI.
                  {isSample && (
                    <span className="mt-2 block">
                      Sample page: try 110001 (available), 201313 (taken) or 700157 (on hold).
                    </span>
                  )}
                </p>
              )}
              {result && (
                <div className="rounded-md bg-cream p-5">
                  <p className="text-lg font-semibold">
                    {result.pincode} {messages[result.status].title}
                  </p>
                  {result.place && <p className="text-ink/75">{result.place}</p>}
                  <p className="mt-1.5 text-ink/80">{messages[result.status].text}</p>
                  {result.status === "available" && (
                    <Link
                      href={`/become-distributor/reserve?pincode=${result.pincode}`}
                      className={`${pill} mt-4 bg-orange text-ink hover:bg-[#ff9f63]`}
                    >
                      Reserve this PIN code
                    </Link>
                  )}
                  {result.nearby.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {result.nearby.map((near) => (
                        <button
                          key={near}
                          type="button"
                          onClick={() => check(near)}
                          className={`${pill} cursor-pointer border-[1.5px] border-ink/25 bg-white hover:border-ink`}
                        >
                          <span className="sr-only">Check </span>
                          {near}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </form>
        </div>

        <div className="relative">
          {/* A free stock photo from pexels.com, number 7413981. */}
          <Image
            src="/distributor/meeting-a-shop-owner.webp"
            alt="A smiling man shaking hands with a shop owner"
            width={1400}
            height={1366}
            preload
            sizes="(min-width: 80rem) 36rem, (min-width: 64rem) 44vw, 100vw"
            className="w-full rounded-md object-cover max-lg:aspect-[1.1]"
          />
          {/* A made-up map: every area has one distributor, and one of them can be yours. */}
          <div
            aria-hidden="true"
            className="absolute right-3 bottom-3 flex items-center gap-4 rounded-md bg-white p-2.5 pr-5 sm:right-5 sm:bottom-5 sm:pr-7"
          >
            <svg viewBox="190 170 300 280" className="size-20 rounded-sm sm:size-26" preserveAspectRatio="xMidYMid slice">
              <g stroke="#fff" strokeWidth="6" strokeLinejoin="round">
                {areas.map((path, index) => (
                  <path key={path} d={path} fill={tints[index % tints.length]} />
                ))}
                <path
                  d={yourArea}
                  fill={area.fill}
                  className="transition-[fill] duration-300 motion-reduce:transition-none"
                />
              </g>
            </svg>
            <p>
              <span className="block text-2xl font-semibold tracking-tight sm:text-3xl">{pincode || "110001"}</span>
              <span className="text-ink/75">{area.label}</span>
            </p>
          </div>
        </div>
      </div>

      <dl className="mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/15 pt-10 lg:mt-16 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-ink/80">{fact.label}</dt>
            <dd className="text-[clamp(1.75rem,3vw,2.75rem)] leading-tight font-medium tracking-[-0.03em]">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
