"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { apiRequest, isSample } from "@/lib/api";
import { primary } from "./button-styles";
import { Field, field } from "./form-fields";

const devices = [
  {
    name: "Micro ATM",
    text: "Turn your counter into a small ATM. Customers use it to withdraw cash and check their balance.",
    use: "Cash withdrawal and balance enquiry",
    image: { src: "/products/micro-atm.webp", width: 923, height: 1000 },
    alt: "Two EzeePay Micro ATM machines with keypads, one white and one black",
    tile: "bg-[#ffd0b0]",
  },
  {
    name: "Fingerprint scanner",
    text: "Customers touch the scanner to approve an Aadhaar payment. It plugs into a USB port.",
    use: "Aadhaar payments (AePS)",
    image: { src: "/products/fingerprint-scanner.webp", width: 1000, height: 953 },
    alt: "A silver and black Mantra fingerprint scanner",
    tile: "bg-[#ff9f63]",
  },
  {
    name: "Bluetooth printer",
    text: "A small wireless printer with a fingerprint scanner built in. Scan, pay and hand over a printed receipt with one device.",
    use: "Aadhaar payments and receipts",
    image: { src: "/products/bluetooth-printer.webp", width: 1000, height: 731 },
    alt: "An orange EzeePay printer with a fingerprint scanner, next to a small white receipt printer",
    tile: "bg-[#c9caee]",
  },
  {
    name: "Card machine (mPOS)",
    text: "A light machine you can carry around. Take payments from debit and credit cards, by chip and PIN or by swipe.",
    use: "Debit and credit card payments",
    image: { src: "/products/card-machine.webp", width: 1000, height: 839 },
    alt: "A silver card machine with a blue bank card in it",
    tile: "bg-cream",
  },
];

const quantities = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "More than 10"];
const empty = { device: "", quantity: "1", name: "", mobile: "", email: "", website: "" };

export default function Devices() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"editing" | "sending" | "sent">("editing");
  const [error, setError] = useState("");
  const order = useRef<HTMLElement>(null);
  const firstField = useRef<HTMLInputElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "sent") thanks.current?.focus();
  }, [status]);

  const set = (change: Partial<typeof empty>) => setForm((old) => ({ ...old, ...change }));

  const choose = (device: string) => {
    set({ device });
    setStatus("editing");
    order.current?.scrollIntoView();
    // The form may have to come back first, if an order was just sent.
    requestAnimationFrame(() => firstField.current?.focus({ preventScroll: true }));
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setStatus("sending");
    const { device, quantity, ...person } = form;
    try {
      if (!isSample) {
        await apiRequest("/enquiries", {
          json: { ...person, topic: "other", message: `Device order\nDevice: ${device}\nQuantity: ${quantity}` },
        });
      }
      setStatus("sent");
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Something went wrong. Please try again.");
      setStatus("editing");
    }
  };

  return (
    <>
      <ul className="mx-auto mt-14 grid max-w-7xl gap-x-5 gap-y-14 md:grid-cols-2 lg:mt-20 lg:gap-y-20">
        {devices.map((device, index) => (
          <li key={device.name} className="flex flex-col">
            <div className={`grid aspect-[1.35] place-items-center rounded-md p-6 ${device.tile}`}>
              <Image
                src={device.image.src}
                alt={device.alt}
                width={device.image.width}
                height={device.image.height}
                preload={index < 2}
                sizes="(min-width: 48rem) 24rem, 70vw"
                className="max-h-56 w-auto max-w-[80%] object-contain sm:max-h-72 lg:max-h-84"
              />
            </div>
            <h2 className="mt-7 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-tight font-medium tracking-[-0.03em]">
              {device.name}
            </h2>
            <p className="mt-3 max-w-lg text-lg leading-relaxed text-ink/80">{device.text}</p>
            <p className="mt-3 mb-6">
              <span className="text-ink/75">For: </span>
              <span className="font-semibold">{device.use}</span>
            </p>
            <button
              type="button"
              onClick={() => choose(device.name)}
              className={`${primary} mt-auto min-h-13 w-fit cursor-pointer px-7`}
            >
              Order<span className="sr-only"> a {device.name}</span>
            </button>
          </li>
        ))}
      </ul>

      <section
        ref={order}
        aria-labelledby="order-title"
        className="-mx-5 mt-20 scroll-mt-0 bg-cream px-5 py-20 sm:-mx-8 sm:px-8 lg:mt-28 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2
              id="order-title"
              className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.035em]"
            >
              Order <em className="block text-navy/75">your device</em>
            </h2>
            <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink/80">
              You don&apos;t pay anything here. Our team will contact you to confirm the right model,
              the price and the delivery.
            </p>
            <p className="mt-8 text-ink/75">Not sure which one you need?</p>
            <a
              href="tel:+919205621622"
              className="mt-1 inline-block text-2xl font-medium tracking-[-0.02em] whitespace-nowrap underline-offset-4 hover:underline"
            >
              +91 92056 21622
            </a>
          </div>

          {status === "sent" ? (
            <div className="self-start rounded-md bg-white p-6 sm:p-10">
              <h3 ref={thanks} tabIndex={-1} className="text-3xl font-medium tracking-[-0.03em] outline-none">
                Thank you, {form.name.trim().split(" ")[0]}
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-ink/80">
                We have your request for: {form.device}, quantity {form.quantity.toLowerCase()}. Our team will call you
                on {form.mobile} or write to <span className="wrap-anywhere">{form.email}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  set({ device: "", quantity: "1" });
                  setStatus("editing");
                }}
                className={`${primary} mt-8 cursor-pointer`}
              >
                Order another device
              </button>
            </div>
          ) : (
            <form onSubmit={submit} aria-labelledby="order-title" className="grid gap-5 rounded-md bg-white p-6 sm:p-10">
              {isSample && <p className="rounded-md bg-[#c9caee] px-5 py-3.5">Sample page. Nothing is sent.</p>}
              <div className="grid gap-5 sm:grid-cols-[1.6fr_1fr]">
                <label className="block font-semibold">
                  Device
                  <select
                    required
                    value={form.device}
                    onChange={(event) => set({ device: event.target.value })}
                    className={`${field} min-h-13 font-normal`}
                  >
                    <option value="" disabled>
                      Please choose
                    </option>
                    {devices.map(({ name }) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </label>
                <label className="block font-semibold">
                  Quantity
                  <select
                    value={form.quantity}
                    onChange={(event) => set({ quantity: event.target.value })}
                    className={`${field} min-h-13 font-normal`}
                  >
                    {quantities.map((quantity) => (
                      <option key={quantity}>{quantity}</option>
                    ))}
                  </select>
                </label>
              </div>
              <Field
                ref={firstField}
                label="Full name"
                autoComplete="name"
                minLength={2}
                maxLength={100}
                value={form.name}
                onChange={(event) => set({ name: event.target.value })}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Mobile number"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={form.mobile}
                  onChange={(event) => set({ mobile: event.target.value.replace(/\D/g, "").slice(0, 10) })}
                />
                <Field
                  label="Email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => set({ email: event.target.value })}
                />
              </div>
              {/* Hidden from people. Programs that send junk fill in every field. */}
              <div aria-hidden="true" className="absolute -left-[9999px]">
                <label>
                  Website
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(event) => set({ website: event.target.value })}
                  />
                </label>
              </div>
              <p role="alert" className="font-medium text-[#b3261e] empty:hidden">{error}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`${primary} min-h-13 cursor-pointer px-7 disabled:cursor-default disabled:opacity-70`}
                >
                  {status === "sending" ? "Sending…" : "Send order"}
                </button>
                <p className="text-sm text-ink/80">
                  We use your details only for this order.{" "}
                  <Link href="/privacy-policy" className="underline underline-offset-4">
                    Privacy Policy
                  </Link>
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
