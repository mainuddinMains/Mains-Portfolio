import Link from "next/link";

/** Deterministic pseudo-random dots for the tag patterns (no Math.random at render). */
function speckles(seed: number, cx: number, cy: number, half: number, n: number, rMax: number) {
  let x = seed;
  const next = () => {
    x = (x * 1103515245 + 12345) % 2147483648;
    return x / 2147483648;
  };
  return Array.from({ length: n }, (_, i) => ({
    key: i,
    cx: +(cx + (next() * 2 - 1) * half).toFixed(1),
    cy: +(cy + (next() * 2 - 1) * half).toFixed(1),
    r: +(0.8 + next() * (rMax - 0.8)).toFixed(1),
    o: +(0.45 + next() * 0.55).toFixed(2),
  }));
}

const realTag = speckles(3, 39, 95, 24, 34, 3);
const fakeTag = speckles(11, 39, 95, 24, 34, 3);
const realShot = speckles(3, 134, 74, 11, 22, 1.6);
const fakeShot = speckles(11, 134, 74, 11, 22, 1.6);

const A = "var(--accent)";

function Dots({ dots }: { dots: ReturnType<typeof speckles> }) {
  return dots.map((d) => <circle key={d.key} cx={d.cx} cy={d.cy} r={d.r} fill={A} opacity={d.o} />);
}

/**
 * Header animation: a phone photographs a PUF tag, turns it into a key, the server
 * checks it and answers Real, then the same for a fake tag. Decorative, so the
 * link carries the accessible name.
 */
export function PufAnimation({ href }: { href?: string }) {
  const svg = (
    <svg viewBox="0 0 290 160" className="puf-anim block h-auto w-full" aria-hidden="true">
      <defs>
        <clipPath id="puf-tag-clip">
          <rect x="10" y="66" width="58" height="58" rx="10" />
        </clipPath>
      </defs>
      <polygon className="puf-flash" points="112,70 112,84 70,128 70,62" fill={A} opacity="0" />
      <rect
        x="8"
        y="64"
        width="62"
        height="62"
        rx="12"
        fill="var(--card)"
        stroke={A}
        strokeWidth="2"
      />
      <g clipPath="url(#puf-tag-clip)">
        <g className="puf-real">
          <Dots dots={realTag} />
        </g>
        <g className="puf-fake" opacity="0">
          <Dots dots={fakeTag} />
        </g>
      </g>
      <text
        x="39"
        y="144"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="var(--foreground)"
      >
        PUF tag
      </text>
      <rect
        x="112"
        y="30"
        width="44"
        height="88"
        rx="8"
        fill="var(--card)"
        stroke="var(--foreground)"
        strokeWidth="2"
      />
      <rect x="117" y="40" width="34" height="66" rx="3" fill="var(--surface)" />
      <rect x="128" y="33" width="12" height="3" rx="1.5" fill="var(--border)" />
      <g className="puf-shot-real" opacity="0">
        <rect x="122" y="62" width="24" height="24" rx="3" fill="var(--card)" />
        <Dots dots={realShot} />
      </g>
      <g className="puf-shot-fake" opacity="0">
        <rect x="122" y="62" width="24" height="24" rx="3" fill="var(--card)" />
        <Dots dots={fakeShot} />
      </g>
      <g
        className="puf-key"
        opacity="0"
        fill="none"
        stroke={A}
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <circle cx="128" cy="74" r="5" />
        <path d="M133 74h10M140 74v4M143 74v3" />
      </g>
      <g className="puf-ok" opacity="0">
        <circle cx="134" cy="70" r="11" fill={A} />
        <path
          d="M128 70l4 4 7-8"
          fill="none"
          stroke="var(--on-accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="134"
          y="96"
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="var(--accent-text)"
        >
          Real
        </text>
      </g>
      <g className="puf-no" opacity="0">
        <circle cx="134" cy="70" r="11" fill="var(--bad)" />
        <path
          d="M129.5 65.5l9 9M138.5 65.5l-9 9"
          fill="none"
          stroke="var(--on-bad)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <text x="134" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--bad)">
          Fake
        </text>
      </g>
      <text
        x="134"
        y="134"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="var(--foreground)"
      >
        Phone
      </text>
      <line
        x1="160"
        y1="56"
        x2="198"
        y2="56"
        stroke="var(--border)"
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      <line
        x1="198"
        y1="96"
        x2="160"
        y2="96"
        stroke="var(--border)"
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      <g
        className="puf-send"
        opacity="0"
        fill="none"
        stroke={A}
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="164" cy="48" r="3.5" />
        <path d="M167.5 48h7M172 48v3" />
      </g>
      <g className="puf-back-real" opacity="0">
        <circle cx="192" cy="88" r="5" fill={A} />
        <path
          d="M189.5 88l2 2 3.5-4"
          fill="none"
          stroke="var(--on-accent)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="puf-back-fake" opacity="0">
        <circle cx="192" cy="88" r="5" fill="var(--bad)" />
        <path
          d="M190 86l4 4M194 86l-4 4"
          fill="none"
          stroke="var(--on-bad)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
      <rect
        x="200"
        y="36"
        width="84"
        height="84"
        rx="10"
        fill="var(--card)"
        stroke="var(--border)"
        strokeWidth="1.5"
      />
      <text
        x="242"
        y="54"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="var(--foreground)"
      >
        Server
      </text>
      <rect x="210" y="64" width="64" height="14" rx="4" fill="var(--surface)" />
      <rect
        className="puf-row-real"
        x="210"
        y="64"
        width="64"
        height="14"
        rx="4"
        fill={A}
        opacity="0"
      />
      <rect
        className="puf-row-fake"
        x="210"
        y="64"
        width="64"
        height="14"
        rx="4"
        fill="var(--bad)"
        opacity="0"
      />
      <rect x="210" y="83" width="64" height="14" rx="4" fill="var(--surface)" />
      <rect x="210" y="102" width="64" height="10" rx="4" fill="var(--surface)" />
    </svg>
  );

  if (!href) return <div className="p-3">{svg}</div>;
  return (
    <Link
      href={href}
      aria-label="Open my PUF authentication project"
      title="PUF authentication project"
      className="block rounded-2xl border border-transparent p-3 transition hover:-translate-y-0.5 hover:border-accent hover:bg-surface/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {svg}
    </Link>
  );
}
