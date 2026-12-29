import Link from "next/link";

/** A text link with a small round arrow in front of it. */
export default function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group mt-5 inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-semibold"
    >
      <span className="grid size-6 place-items-center rounded-full bg-ink text-[#ff9a5c] transition-colors group-hover:bg-orange group-hover:text-ink">
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className="size-2.5 fill-none stroke-current stroke-[1.6]"
        >
          <path d="m4 1.5 4.5 4.5L4 10.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {children}
    </Link>
  );
}
