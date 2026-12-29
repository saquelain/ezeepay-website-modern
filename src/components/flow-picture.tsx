const icons = {
  cash: "M3 6.5h18v11H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M6 9.5v5M18 9.5v5",
  bill: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
  shop: "M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6",
  people:
    "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M3.5 19c0-3 2.4-5 5.5-5s5.5 2 5.5 5M16 11a2.5 2.5 0 1 0 0-5M17 14c2.2.4 3.5 2.2 3.5 5",
  pin: "M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11M12 12.3a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6",
  phone: "M7 3h10v18H7zM11 18h2",
};

export type Step = { icon: keyof typeof icons; title: string; text: string };
export type Flow = {
  tile: string;
  /** Colour of the lines on the tile. */
  line: string;
  top: string;
  step: Step;
  next: Step;
  previous?: Step;
};

function Card({ step, x, faded = false }: { step: Step; x: number; faded?: boolean }) {
  return (
    <g transform={`translate(${x} 262)`} opacity={faded ? 0.45 : 1}>
      <rect width="244" height="116" rx="10" fill="#fff" />
      <rect x="16" y="15" width="42" height="42" rx="8" fill="#14153f" />
      <path
        d={icons[step.icon]}
        transform="translate(25 24)"
        fill="none"
        stroke="#ff9a5c"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="70" y="42.5" fontSize="18.5" fontWeight="500" fill="#14153f">
        {step.title}
      </text>
      <path d="M0 72h244" stroke="#14153f" strokeOpacity="0.1" />
      <text x="16" y="99" fontSize="15.5" fill="#14153f" fillOpacity="0.75">
        {step.text}
      </text>
    </g>
  );
}

/** A small diagram on a plain coloured tile. Decorative: the text beside it says the same. */
export default function FlowPicture({ id, flow }: { id: string; flow: Flow }) {
  const { tile, line, top, step, next, previous } = flow;
  return (
    <svg viewBox="0 0 600 480" aria-hidden="true" className={`w-full rounded-md ${tile}`}>
      <defs>
        <linearGradient id={`${id}-ring`} x1="0" x2="1">
          <stop offset="0.3" stopColor={line} stopOpacity="0.7" />
          <stop offset="1" stopColor={line} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect
        x="146"
        y="102"
        width="308"
        height="90"
        rx="14"
        fill="none"
        stroke={`url(#${id}-ring)`}
        strokeWidth="1.5"
      />
      <rect x="161" y="117" width="278" height="60" rx="9" fill="#14153f" />
      <text x="300" y="153.5" fontSize="19" fontWeight="500" fill="#ffdcc5" textAnchor="middle">
        {top}
      </text>
      <path
        d={`M300 192v70M422 320h110${previous ? "M178 320H68" : ""}`}
        stroke={line}
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />
      <circle cx="300" cy="258" r="3.5" fill={line} />
      <Card step={step} x={178} />
      <Card step={next} x={532} faded />
      {previous && <Card step={previous} x={-176} faded />}
    </svg>
  );
}
