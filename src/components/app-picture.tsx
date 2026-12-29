import Image from "next/image";
import { services } from "./nav-links";

const icons: Record<string, string> = {
  Banking: "M4 10h16L12 4zM6 10v7M10 10v7M14 10v7M18 10v7M4 20h16",
  Recharge: "M13 3 6 13.5h5L10.5 21 18 10.5h-5z",
  Insurance: "M12 3 5 5.5V11c0 4.5 3 8 7 10 4-2 7-5.5 7-10V5.5zM9 12l2.2 2.2L15 10",
  Travel: "M7 4h10v12H7zM7 11h10M9.5 13.5h.01M14.5 13.5h.01M8.5 16 7 20M15.5 16l1.5 4",
  "E-Governance": "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
  "Neo Banking": "M3 6h18v12H3zM3 10h18M6 14.5h4",
};

// "Recharge and Bills" is too long for the small tile.
const labels = services.map(({ title }) => title.split(" and ")[0]);

/** A phone drawn in the site's colours. It stands for the app; it is not a real screen. */
export default function AppPicture() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-80 rounded-t-[2.75rem] border-x-[10px] border-t-[10px] border-ink bg-cream px-3 pt-4 sm:px-4 text-ink"
    >
      <div className="mx-auto h-1.5 w-16 rounded-full bg-ink" />
      <Image src="/logo.png" alt="" width={833} height={120} className="mt-6 h-5 w-auto" />
      <div className="mt-5 flex items-center gap-3 rounded-md bg-[#ff9f63] p-3.5">
        <span className="grid size-11 shrink-0 place-items-center rounded-md bg-ink text-[#ff9a5c]">
          <svg
            viewBox="0 0 24 24"
            className="size-7 fill-none stroke-current stroke-[1.4]"
            strokeLinecap="round"
          >
            <path d="M5 16.5c.7-1.4 1-2.9 1-4.5a6 6 0 0 1 12 0c0 1.5-.1 3-.5 4.5" />
            <path d="M8.2 19c.9-2.1 1.3-4.5 1.3-7a2.5 2.5 0 0 1 5 0c0 2.9-.5 5.6-1.5 8" />
            <path d="M12 12c0 2.7-.4 5.2-1.3 7.7M4 9.5A8.6 8.6 0 0 1 12 3.5a8.6 8.6 0 0 1 8 6" />
          </svg>
        </span>
        <div>
          <p className="leading-tight font-semibold tracking-[-0.01em] whitespace-nowrap">Cash withdrawal</p>
          <p className="mt-0.5 text-sm">Scan a fingerprint</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 pb-6">
        {labels.map((label) => (
          <div key={label} className="rounded-md bg-white p-3 sm:p-3.5">
            <svg
              viewBox="0 0 24 24"
              className="size-6 fill-none stroke-navy stroke-[1.5]"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={icons[label]} />
            </svg>
            <p className="mt-4 text-[0.8125rem] font-semibold tracking-[-0.01em] whitespace-nowrap">
              {label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
