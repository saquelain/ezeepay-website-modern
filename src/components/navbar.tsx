"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { primary, secondary } from "./button-styles";
import { appUrl, distributorPage, loginUrl, pages, services } from "./nav-links";

type Menu = "services" | "mobile" | null;

const navItem =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 font-medium transition-colors hover:bg-cream";

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 8"
      aria-hidden="true"
      className={`h-2 w-3 shrink-0 fill-none stroke-current stroke-2 transition-transform motion-reduce:transition-none ${className}`}
    >
      <path d="m1 1.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState<Menu>(null);
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(null);
  const toggle = (menu: Menu) => setOpen(open === menu ? null : menu);

  // Hide the bar while scrolling down, and bring it back while scrolling up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const now = window.scrollY;
      // Ignore tiny movements, so the bar does not flicker.
      if (Math.abs(now - last) < 6 && now > 80) return;
      setHidden(now > last && now > 80);
      last = now;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      (open === "mobile" ? mobileButton : servicesButton).current?.focus();
    };
    const onOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(null);
    };
    // The desktop and mobile menus swap at this width, so neither stays open.
    const desktop = window.matchMedia("(min-width: 80rem)");
    const onResize = () => setOpen(null);

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className={`sticky top-0 z-50 px-3 pt-3 transition-[translate] duration-300 has-[:focus-visible]:translate-none motion-reduce:transition-none sm:px-5 sm:pt-5 ${hidden && !open ? "-translate-y-[140%]" : ""}`}
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="flex items-center justify-between gap-4 rounded-full bg-white py-2.5 pr-2.5 pl-5 shadow-[0_6px_24px_rgb(20_21_63/0.08)] xl:pl-7">
          <Link href="/" onClick={close} className="shrink-0">
            <Image
              src="/logo.png"
              alt="EzeePay home"
              width={833}
              height={120}
              loading="eager"
              sizes="222px"
              className="h-7 w-auto xl:h-7.5"
            />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center">
              <li>
                <button
                  ref={servicesButton}
                  type="button"
                  aria-expanded={open === "services"}
                  aria-controls="services-menu"
                  onClick={() => toggle("services")}
                  className={`${navItem} cursor-pointer ${open === "services" ? "bg-cream" : ""}`}
                >
                  Services
                  <Chevron className={open === "services" ? "rotate-180" : ""} />
                </button>
              </li>
              {[distributorPage, ...pages].map((page) => (
                <li key={page.label}>
                  <Link href={page.href} onClick={close} className={`${navItem} whitespace-nowrap`}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 xl:flex">
            <Link href={loginUrl} onClick={close} className={secondary}>
              Partner Login
            </Link>
            <a href={appUrl} className={primary}>
              Download App
            </a>
          </div>

          <button
            ref={mobileButton}
            type="button"
            aria-label={open === "mobile" ? "Close menu" : "Open menu"}
            aria-expanded={open === "mobile"}
            aria-controls="mobile-menu"
            onClick={() => toggle("mobile")}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-ink text-white xl:hidden"
          >
            <svg
              viewBox="0 0 20 20"
              aria-hidden="true"
              className="size-5 stroke-current stroke-2"
            >
              <path
                d={open === "mobile" ? "m4 4 12 12M16 4 4 16" : "M2 6.5h16M2 13.5h16"}
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div
          id="services-menu"
          hidden={open !== "services"}
          className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-7.5rem)] overflow-y-auto rounded-4xl bg-white p-8 shadow-[0_24px_60px_rgb(20_21_63/0.16)]"
        >
          <div className="grid grid-cols-6 gap-x-5">
            {services.map((group) => (
              <div key={group.title}>
                <Link
                  href={group.href}
                  onClick={close}
                  className="mb-1.5 block text-lg font-semibold tracking-tight hover:text-navy hover:underline"
                >
                  {group.title}
                </Link>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={close}
                        className="block py-1.5 text-[15px] text-ink/80 hover:text-ink hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Main"
          hidden={open !== "mobile"}
          className="absolute right-0 top-full mt-2 max-h-[calc(100dvh-6.5rem)] w-full max-w-md overflow-y-auto overscroll-contain rounded-4xl bg-white p-5 shadow-[0_24px_60px_rgb(20_21_63/0.16)] xl:hidden"
        >
          <Link
            href={distributorPage.href}
            onClick={close}
            className="mb-4 flex min-h-14 items-center justify-between rounded-md bg-peach px-4 text-lg font-semibold"
          >
            {distributorPage.label}
            <Chevron className="-rotate-90" />
          </Link>
          <p className="px-2 pb-1 text-sm text-ink/70">Services</p>
          {services.map((group) => (
            <details
              key={group.title}
              name="mobile-services"
              className="group border-b border-ink/10"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-2 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {group.title}
                <Chevron className="group-open:rotate-180" />
              </summary>
              <ul className="pb-3">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={close}
                      className="flex min-h-11 items-center px-2 text-ink/80"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}

          <ul className="grid grid-cols-2 py-3">
            {pages.map((page) => (
              <li key={page.label}>
                <Link
                  href={page.href}
                  onClick={close}
                  className="flex min-h-12 items-center px-2 text-lg font-medium"
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="grid gap-2 min-[360px]:grid-cols-2">
            <Link href={loginUrl} onClick={close} className={secondary}>
              Partner Login
            </Link>
            <a href={appUrl} className={primary}>
              Download App
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
