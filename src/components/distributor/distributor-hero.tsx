"use client";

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
import { areas, yourArea, yourAreaCentre } from "./map-areas";
import PincodeInput from "./pincode-input";

const areaColours: Record<PincodeStatus | "unknown", { fill: string; text: string; label: string }> = {
  unknown: { fill: "#ff9f63", text: "#14153f", label: "Only yours" },
  available: { fill: "#ff9f63", text: "#14153f", label: "Available" },
  taken: { fill: "#14153f", text: "#ffffff", label: "Taken" },
  reserved: { fill: "#ffd0b0", text: "#14153f", label: "On hold" },
};

// Mostly lavender, with a few lighter areas.
const tints = ["#c9caee", "#c9caee", "#dcddf4", "#c9caee", "#ffe6d6", "#c9caee", "#dcddf4"];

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

        {/* A made-up map: every area has one distributor, and one of them can be yours. */}
        <svg
          viewBox="0 0 640 600"
          aria-hidden="true"
          className="w-full rounded-md bg-white max-lg:aspect-[1.2] max-lg:object-cover"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#fff" strokeWidth="5" strokeLinejoin="round">
            {areas.map((path, index) => (
              <path key={path} d={path} fill={tints[index % tints.length]} />
            ))}
            <path
              d={yourArea}
              fill={area.fill}
              className="transition-[fill] duration-300 motion-reduce:transition-none"
            />
          </g>
          <g textAnchor="middle" fill={area.text}>
            <text
              x={yourAreaCentre.x}
              y={yourAreaCentre.y}
              fontSize="29"
              fontWeight="700"
              letterSpacing="0.5"
            >
              {pincode || "110001"}
            </text>
            <text x={yourAreaCentre.x} y={yourAreaCentre.y + 25} fontSize="17" fontWeight="500">
              {area.label}
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
}
