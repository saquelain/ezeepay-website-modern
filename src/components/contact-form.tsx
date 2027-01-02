"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { apiRequest, isSample } from "@/lib/api";
import { primary } from "./button-styles";
import { Field, field, TextArea } from "./form-fields";

const topics = [
  { id: "retailer", label: "Become a retailer", partner: true },
  { id: "distributor", label: "Become a distributor", partner: true },
  { id: "master_distributor", label: "Become a master distributor", partner: true },
  { id: "district_franchise", label: "Take a district franchise", partner: true },
  { id: "support", label: "Help with EzeePay" },
  { id: "other", label: "Something else" },
];
const empty = { topic: "", name: "", mobile: "", email: "", pincode: "", message: "", website: "" };
const digits = (value: string, length: number) => value.replace(/\D/g, "").slice(0, length);

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"editing" | "sending" | "sent">("editing");
  const [error, setError] = useState("");
  const thanks = useRef<HTMLHeadingElement>(null);
  const topic = topics.find(({ id }) => id === form.topic);

  useEffect(() => {
    if (status === "sent") thanks.current?.focus();
  }, [status]);

  const set = (change: Partial<typeof empty>) => setForm({ ...form, ...change });

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setStatus("sending");
    try {
      if (!isSample) await apiRequest("/enquiries", { json: form });
      setStatus("sent");
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : "Something went wrong. Please try again.");
      setStatus("editing");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-md bg-cream p-6 sm:p-10">
        <h2 ref={thanks} tabIndex={-1} className="text-3xl font-medium tracking-[-0.03em] outline-none">
          Thank you, {form.name.trim().split(" ")[0]}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink/80">
          We have your message. Our team will call you on {form.mobile} or write to{" "}
          <span className="wrap-anywhere">{form.email}</span>.
        </p>
        <button
          type="button"
          onClick={() => {
            set({ topic: "", message: "", pincode: "" });
            setStatus("editing");
          }}
          className={`${primary} mt-8 cursor-pointer`}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} aria-label="Send us a message" className="grid gap-5 rounded-md bg-cream p-6 sm:p-10">
      {isSample && <p className="rounded-md bg-[#c9caee] px-5 py-3.5">Sample page. Nothing is sent.</p>}
      <label className="block font-semibold">
        What is it about?
        <select
          required
          value={form.topic}
          onChange={(event) => set({ topic: event.target.value })}
          className={`${field} min-h-13 font-normal`}
        >
          <option value="" disabled>
            Please choose
          </option>
          {topics.map(({ id, label }) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
      {form.topic === "distributor" && (
        <p className="-mt-2 text-ink/80">
          You can also{" "}
          <Link href="/become-distributor" className="font-semibold text-ink underline underline-offset-4">
            check and reserve your PIN code
          </Link>{" "}
          yourself.
        </p>
      )}
      <Field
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
          onChange={(event) => set({ mobile: digits(event.target.value, 10) })}
        />
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => set({ email: event.target.value })}
        />
      </div>
      {topic?.partner && (
        <Field
          label="PIN code of your area"
          inputMode="numeric"
          autoComplete="postal-code"
          value={form.pincode}
          onChange={(event) => set({ pincode: digits(event.target.value, 6) })}
        />
      )}
      <TextArea
        label="Your message"
        rows={4}
        maxLength={2000}
        value={form.message}
        onChange={(event) => set({ message: event.target.value })}
      />
      {/* Hidden from people. Programs that send junk fill in every field. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => set({ website: event.target.value })} />
        </label>
      </div>
      <p role="alert" className="font-medium text-[#b3261e] empty:hidden">{error}</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className={`${primary} min-h-13 cursor-pointer px-7 disabled:cursor-default disabled:opacity-70`}
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="text-sm text-ink/80">
          We use your details only to answer you.{" "}
          <Link href="/privacy-policy" className="underline underline-offset-4">
            Privacy Policy
          </Link>
        </p>
      </div>
    </form>
  );
}
