import React, { useMemo } from "react";

// Single-file React app styled with Tailwind. Cards-only view.
// Adds country flags and top infographics. Includes light runtime checks.

const DATA = [
  {
    name: "Tempo",
    hq: "Canada — Toronto",
    country: "CA",
    fundingUSDMM: "Unknown",
    status: "Independent startup",
    category: "Prompt→UI / React editor",
    investors: ["Y Combinator (S23 batch)"]
  },
  {
    name: "nut.new",
    hq: "USA — San Francisco",
    country: "US",
    fundingUSDMM: "Unknown", // placeholder if not disclosed
    status: "Independent startup",
    category: "Prompt→app platform",
    investors: ["Undisclosed early-stage investors"]
  },
  {
    name: "same.new",
    hq: "USA — San Francisco",
    country: "US",
    fundingUSDMM: 5,
    status: "Independent startup",
    category: "Prompt→app platform",
    investors: ["Undisclosed early-stage investors"]
  },
  {
    name: "Replit",
    hq: "USA — Foster City / SF Bay Area",
    country: "US",
    fundingUSDMM: 522,
    status: "Independent startup",
    category: "Prompt→app platform",
    investors: [
      "Andreessen Horowitz (Growth)",
      "Khosla Ventures",
      "Coatue",
      "SV Angel",
      "Y Combinator",
      "Bloomberg Beta",
      "Naval Ravikant",
      "ARK Ventures",
      "Hamilton Helmer",
      "Craft Ventures (employee liquidity)"
    ],
  },
  {
    name: "Lovable",
    hq: "Sweden — Stockholm",
    country: "SE",
    fundingUSDMM: 224,
    status: "Independent startup",
    category: "Prompt→app platform",
    investors: [
      "Accel (Series A lead)",
      "20VC",
      "byFounders",
      "Creandum",
      "Hummingbird Ventures",
      "Visionaries Club",
      "Sebastian Siemiatkowski (Klarna)",
      "Nik Storonsky (Revolut)",
      "Charlie Songhurst",
      "Thomas Wolf (Hugging Face)"
    ],
  },
  {
    name: "Bolt (Bolt.new)",
    hq: "USA — San Francisco",
    country: "US",
    fundingUSDMM: 105.5,
    status: "Independent startup",
    category: "Prompt→app platform",
    investors: [
      "Emergence",
      "GV (Google Ventures)",
      "Madrona",
      "Mantis (The Chainsmokers)",
      "Conviction"
    ],
  },
  {
    name: "Vibecode",
    hq: "USA — mobile-first (iOS)",
    country: "US",
    fundingUSDMM: 9.4,
    status: "Independent startup",
    category: "Prompt→app (mobile)",
    investors: [
      "Seven Seven Six (lead)",
      "Long Journey Ventures",
      "Neo",
      "First Harmonic",
      "Afore Capital",
      "Angels (Google, OpenAI, Expo)"
    ],
  },
  {
    name: "Base44 (acquired by Wix)",
    hq: "Israel — Tel Aviv (under Wix)",
    country: "IL",
    fundingUSDMM: 80,
    status: "Acquired for ~$80M (bootstrapped)",
    category: "Prompt→full‑stack (acquired)",
    investors: ["Bootstrapped; now part of Wix"],
  },
  {
    name: "v0 (by Vercel)",
    hq: "USA — San Francisco (Vercel)",
    country: "US",
    fundingUSDMM: 250,
    status: "Product within Vercel",
    category: "Prompt→UI / front‑end",
    investors: [
      "Backed by Vercel’s Series E ($250M, 2024)",
      "Parent-company investors; tool not independently funded"
    ],
  },
];

function classNames(...s) { return s.filter(Boolean).join(" "); }

function Flag({ code }) {
  return (
    <span className="text-lg mr-1" title={code}>
      {code ? String.fromCodePoint(...code.toUpperCase().split("").map(c => 127397 + c.charCodeAt())) : ""}
    </span>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium shadow-sm">
      {children}
    </span>
  );
}

function Infographic({ label, value }) {
  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white border rounded-2xl shadow-sm">
      <div className="text-3xl font-bold text-gray-900">{value}</div>
      <div className="text-sm text-gray-500 mt-1">{label}</div>
    </div>
  );
}

export default function App() {
  const numericFunding = DATA.filter(r => typeof r.fundingUSDMM === "number").map(r => r.fundingUSDMM);
  const totalFunding = useMemo(() => numericFunding.reduce((s, n) => s + n, 0), []);
  const medianFunding = useMemo(() => {
    if (numericFunding.length === 0) return 0;
    const nums = [...numericFunding].sort((a, b) => a - b);
    const mid = Math.floor(nums.length / 2);
    return nums.length % 2 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;
  }, []);

  const sortedData = useMemo(() => {
    const known = DATA.filter(r => typeof r.fundingUSDMM === "number").sort((a, b) => b.fundingUSDMM - a.fundingUSDMM);
    const unknown = DATA.filter(r => typeof r.fundingUSDMM !== "number");
    return [...known, ...unknown];
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-900">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-7xl px-4 py-4 md:py-5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-black text-white grid place-items-center font-bold">VC</div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight">Vibe‑Coding Landscape</h1>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 md:py-10">
        <section className="mb-6 md:mb-8 grid gap-4 md:grid-cols-3">
          <Infographic label="Companies" value={DATA.length} />
          <Infographic label="Total funding (USD M)" value={totalFunding.toLocaleString()} />
          <Infographic label="Median funding (USD M)" value={medianFunding.toLocaleString()} />
        </section>

        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedData.map((r) => (
            <article key={r.name} className="group rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md transition">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-lg font-semibold tracking-tight">{r.name}</h2>
                <Badge>{r.category}</Badge>
              </div>
              <p className="mt-1 text-sm text-gray-600 flex items-center"><Flag code={r.country} />{r.hq}</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="text-2xl font-semibold">{typeof r.fundingUSDMM === "number" ? `$${r.fundingUSDMM.toLocaleString()}M` : "Unknown"}</div>
                <Badge>{r.status}</Badge>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium mb-1">Main investors</p>
                <ul className="text-sm text-gray-700 list-disc ml-5 space-y-1">
                  {r.investors.map((i, idx) => (
                    <li key={idx}>{i}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <footer className="mt-10 mb-8 text-xs text-gray-500">
          <p>
            Notes: funding amounts are approximate (USD, millions). Flags use Unicode regional indicators. "Unknown" values are excluded from funding totals.
          </p>
        </footer>
      </main>
    </div>
  );
}
