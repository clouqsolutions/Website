/**
 * Concept product previews, built in code. Every size is in `em`, and the
 * `.mock-inner` font-size is tied to container width (1em = 1.25% of width),
 * so each composition scales crisply at any size.
 *
 * These illustrate planned interfaces. Replace with real screenshots once the
 * products are built (see ProductPreview `image` prop).
 */

const Avatar = ({ i, c }: { i: string; c: string }) => (
  <span
    className="inline-flex h-[1.9em] w-[1.9em] items-center justify-center rounded-full border-[0.15em] border-white text-[0.75em] font-semibold text-white"
    style={{ background: c }}
  >
    {i}
  </span>
);

/* ---------------------------------- FlowPilot --------------------------------- */
export function FlowPilotMock() {
  const cols = [
    {
      name: "To do",
      count: 4,
      cards: [
        { t: "Draft onboarding emails", tag: "Content", tc: "#C9B98F", a: [["AN", "#609488"]], due: "Fri" },
        { t: "Pricing page wireframe", tag: "Design", tc: "#A3B3C4", a: [["RK", "#5F6B7A"]], due: "Mon" },
      ],
    },
    {
      name: "In progress",
      count: 3,
      cards: [
        {
          t: "Role-based permissions",
          tag: "Backend",
          tc: "#94c2b7",
          a: [
            ["SV", "#3E4A3F"],
            ["AN", "#609488"],
          ],
          due: "Today",
          p: 70,
        },
        { t: "Activity feed component", tag: "Frontend", tc: "#B9CFA0", a: [["MJ", "#8A6A5A"]], due: "Thu", p: 35 },
      ],
    },
    {
      name: "Review",
      count: 2,
      cards: [
        { t: "Workspace invite flow", tag: "Frontend", tc: "#B9CFA0", a: [["RK", "#5F6B7A"]], due: "Wed", done: true },
        { t: "Project templates API", tag: "Backend", tc: "#94c2b7", a: [["SV", "#3E4A3F"]], due: "Wed" },
      ],
    },
  ];
  return (
    <div className="mock-inner flex aspect-[16/10] w-full overflow-hidden rounded-[0.8em] bg-[#FAFAF6] text-[#0C2622] shadow-[0_2em_5em_-1em_rgb(0_0_0/0.35)]">
      {/* Sidebar */}
      <aside className="flex w-[17em] shrink-0 flex-col border-r border-black/[0.07] bg-[#F1F1EA] p-[1.4em]">
        <div className="flex items-center gap-[0.7em]">
          <span className="flex h-[2.2em] w-[2.2em] items-center justify-center rounded-[0.5em] bg-[#0C2622] text-[0.9em] font-bold text-[#94c2b7]">
            F
          </span>
          <div className="leading-tight">
            <p className="text-[0.95em] font-semibold">Studio team</p>
            <p className="text-[0.75em] text-black/45">8 members</p>
          </div>
        </div>
        <nav className="mt-[2em] space-y-[0.3em] text-[0.9em]">
          {["Overview", "Projects", "My tasks", "Team", "Reports"].map((n) => (
            <div
              key={n}
              className={`rounded-[0.45em] px-[0.8em] py-[0.55em] ${n === "Projects" ? "bg-white font-semibold shadow-sm" : "text-black/55"}`}
            >
              {n}
            </div>
          ))}
        </nav>
        <p className="mt-[2em] text-[0.7em] font-semibold uppercase tracking-[0.12em] text-black/40">Projects</p>
        <div className="mt-[0.8em] space-y-[0.7em] text-[0.85em]">
          {[
            ["Website relaunch", "#94c2b7"],
            ["Mobile app v2", "#C9B98F"],
            ["Client portal", "#A3B3C4"],
          ].map(([n, c]) => (
            <div key={n} className="flex items-center gap-[0.6em] text-black/70">
              <span className="h-[0.7em] w-[0.7em] rounded-[0.15em]" style={{ background: c }} />
              {n}
            </div>
          ))}
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col p-[1.8em]">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[0.75em] text-black/45">Projects / Website relaunch</p>
            <p className="mt-[0.3em] text-[1.7em] font-semibold tracking-[-0.03em]">Website relaunch</p>
          </div>
          <div className="flex items-center gap-[1em]">
            <div className="flex -space-x-[0.5em]">
              <Avatar i="AN" c="#609488" />
              <Avatar i="SV" c="#3E4A3F" />
              <Avatar i="RK" c="#5F6B7A" />
              <Avatar i="MJ" c="#8A6A5A" />
            </div>
            <span className="rounded-[0.5em] bg-[#0C2622] px-[1em] py-[0.6em] text-[0.8em] font-medium text-white">
              + New task
            </span>
          </div>
        </div>

        <div className="mt-[1.4em] grid grid-cols-4 gap-[0.9em]">
          {[
            ["Progress", "64%"],
            ["Open tasks", "17"],
            ["Done this week", "12"],
            ["Due soon", "3"],
          ].map(([k, v], i) => (
            <div key={k} className="rounded-[0.6em] border border-black/[0.07] bg-white p-[0.9em]">
              <p className="text-[0.7em] text-black/45">{k}</p>
              <p className="mt-[0.2em] text-[1.35em] font-semibold tracking-[-0.03em]">{v}</p>
              {i === 0 && (
                <div className="mt-[0.4em] h-[0.3em] rounded-full bg-black/[0.07]">
                  <div className="h-full w-[64%] rounded-full bg-[#609488]" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-[1.4em] grid min-h-0 flex-1 grid-cols-3 gap-[0.9em]">
          {cols.map((col) => (
            <div key={col.name} className="flex min-h-0 flex-col rounded-[0.7em] bg-black/[0.035] p-[0.8em]">
              <div className="mb-[0.7em] flex items-center justify-between px-[0.2em] text-[0.8em]">
                <span className="font-semibold">{col.name}</span>
                <span className="text-black/40">{col.count}</span>
              </div>
              <div className="space-y-[0.7em]">
                {col.cards.map((c) => (
                  <div key={c.t} className="rounded-[0.55em] border border-black/[0.06] bg-white p-[0.85em] shadow-[0_0.1em_0.3em_rgb(0_0_0/0.04)]">
                    <span
                      className="rounded-[0.3em] px-[0.5em] py-[0.15em] text-[0.65em] font-medium"
                      style={{ background: c.tc + "55" }}
                    >
                      {c.tag}
                    </span>
                    <p className={`mt-[0.5em] text-[0.82em] font-medium leading-snug ${"done" in c && c.done ? "text-black/45 line-through" : ""}`}>
                      {c.t}
                    </p>
                    {"p" in c && c.p !== undefined && (
                      <div className="mt-[0.6em] h-[0.25em] rounded-full bg-black/[0.07]">
                        <div className="h-full rounded-full bg-[#94c2b7]" style={{ width: `${c.p}%` }} />
                      </div>
                    )}
                    <div className="mt-[0.7em] flex items-center justify-between">
                      <div className="flex -space-x-[0.4em] text-[0.8em]">
                        {c.a.map(([i, col]) => (
                          <Avatar key={i} i={i} c={col} />
                        ))}
                      </div>
                      <span className="text-[0.68em] text-black/45">{c.due}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------- Cartly ----------------------------------- */
type Product = { n: string; p: string; bg: string; shape: React.ReactNode };

const products: Product[] = [
  {
    n: "Stoneware carafe",
    p: "₹1,450",
    bg: "#E4DCCB",
    shape: (
      <div className="flex flex-col items-center">
        <div className="h-[1.6em] w-[1.8em] rounded-t-[0.4em] bg-[#8B6E55]" />
        <div className="h-[6em] w-[4.6em] rounded-[1.6em_1.6em_0.8em_0.8em] bg-[#A9876A]" />
      </div>
    ),
  },
  {
    n: "Linen lounge chair",
    p: "₹18,900",
    bg: "#D9DECF",
    shape: (
      <div className="relative h-[7em] w-[8em]">
        <div className="absolute bottom-[1.6em] left-[0.6em] h-[4.6em] w-[2em] rounded-[0.8em] bg-[#609488]" />
        <div className="absolute bottom-[1.6em] left-[1.2em] h-[2em] w-[6.4em] rounded-[0.8em] bg-[#8E9A7E]" />
        <div className="absolute bottom-0 left-[1.6em] h-[1.6em] w-[0.35em] bg-[#3E4A3F]" />
        <div className="absolute bottom-0 right-[0.6em] h-[1.6em] w-[0.35em] bg-[#3E4A3F]" />
      </div>
    ),
  },
  {
    n: "Arc desk lamp",
    p: "₹4,200",
    bg: "#E9E1D3",
    shape: (
      <div className="relative h-[7em] w-[6em]">
        <div className="absolute bottom-0 left-[1em] h-[0.6em] w-[3.4em] rounded-full bg-[#2E342F]" />
        <div className="absolute bottom-[0.5em] left-[2.5em] h-[5em] w-[0.3em] origin-bottom rotate-[18deg] bg-[#2E342F]" />
        <div className="absolute left-[3.2em] top-[0.6em] h-[2em] w-[3em] rounded-t-full bg-[#A8A43C]" />
      </div>
    ),
  },
  {
    n: "Ceramic planter",
    p: "₹980",
    bg: "#DCD6C6",
    shape: (
      <div className="flex flex-col items-center">
        <div className="flex gap-[0.2em]">
          <div className="h-[3em] w-[1em] -rotate-12 rounded-full bg-[#5E7350]" />
          <div className="h-[3.8em] w-[1em] rounded-full bg-[#6F8760]" />
          <div className="h-[3em] w-[1em] rotate-12 rounded-full bg-[#5E7350]" />
        </div>
        <div className="h-[3.4em] w-[4.4em] rounded-b-[1.4em] bg-[#F3EFE6]" />
      </div>
    ),
  },
  {
    n: "Wool throw",
    p: "₹3,650",
    bg: "#DCE3D2",
    shape: (
      <div className="h-[5em] w-[7em] rounded-[0.6em] bg-[repeating-linear-gradient(90deg,#5D9788_0_0.8em,#93AE80_0.8em_1.6em)]" />
    ),
  },
  {
    n: "Pour-over set",
    p: "₹2,300",
    bg: "#D7DAD0",
    shape: (
      <div className="flex flex-col items-center">
        <div className="h-0 w-[4.4em] border-x-[1.3em] border-t-[3em] border-x-transparent border-t-[#F3EFE6]" />
        <div className="mt-[0.2em] h-[3.2em] w-[4em] rounded-b-[0.8em] rounded-t-[0.3em] border-[0.25em] border-[#3E4A3F]/40 bg-white/40" />
      </div>
    ),
  },
];

export function CartlyMock() {
  return (
    <div className="mock-inner relative flex aspect-[16/10] w-full flex-col overflow-hidden rounded-[0.8em] bg-[#FBF9F4] text-[#25221D] shadow-[0_2em_5em_-1em_rgb(0_0_0/0.3)]">
      <header className="flex items-center gap-[2em] border-b border-black/[0.07] px-[2em] py-[1.1em]">
        <span className="text-[1.35em] font-bold tracking-[-0.05em]">
          cartly<span className="text-[#609488]">.</span>
        </span>
        <nav className="flex gap-[1.6em] text-[0.82em] text-black/60">
          <span className="font-semibold text-black">Home</span>
          <span>Living</span>
          <span>Kitchen</span>
          <span>Lighting</span>
        </nav>
        <div className="ml-auto flex w-[18em] items-center gap-[0.6em] rounded-full bg-black/[0.05] px-[1em] py-[0.55em] text-[0.8em] text-black/45">
          <span className="inline-block h-[0.9em] w-[0.9em] rounded-full border-[0.15em] border-black/40" />
          Search products
        </div>
        <span className="relative text-[0.85em] font-medium">
          Cart
          <span className="absolute -right-[1.4em] -top-[0.7em] flex h-[1.4em] w-[1.4em] items-center justify-center rounded-full bg-[#609488] text-[0.75em] text-white">
            3
          </span>
        </span>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="w-[14em] shrink-0 space-y-[1.6em] border-r border-black/[0.07] p-[1.6em] text-[0.82em]">
          <div>
            <p className="mb-[0.8em] font-semibold">Category</p>
            {["Living", "Kitchen", "Lighting", "Textiles"].map((c, i) => (
              <label key={c} className="mb-[0.5em] flex items-center gap-[0.6em] text-black/65">
                <span
                  className={`h-[1em] w-[1em] rounded-[0.25em] border ${i < 2 ? "border-[#3E4A3F] bg-[#3E4A3F]" : "border-black/25"}`}
                />
                {c}
              </label>
            ))}
          </div>
          <div>
            <p className="mb-[0.8em] font-semibold">Price</p>
            <div className="relative h-[0.3em] rounded-full bg-black/10">
              <div className="absolute left-[15%] right-[30%] h-full rounded-full bg-[#3E4A3F]" />
              <span className="absolute left-[15%] top-1/2 h-[1em] w-[1em] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#3E4A3F] bg-white" />
              <span className="absolute right-[30%] top-1/2 h-[1em] w-[1em] -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-[#3E4A3F] bg-white" />
            </div>
            <div className="mt-[0.8em] flex justify-between text-black/50">
              <span>₹500</span>
              <span>₹20,000</span>
            </div>
          </div>
          <div>
            <p className="mb-[0.8em] font-semibold">Colour</p>
            <div className="flex gap-[0.5em]">
              {["#A9876A", "#609488", "#2E342F", "#E4DCCB", "#5D9788"].map((c, i) => (
                <span
                  key={c}
                  className={`h-[1.4em] w-[1.4em] rounded-full ${i === 1 ? "ring-2 ring-[#3E4A3F] ring-offset-2" : ""}`}
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1 p-[1.6em] pr-[26em]">
          <div className="mb-[1em] flex items-baseline justify-between">
            <p className="text-[1.4em] font-semibold tracking-[-0.03em]">Living & Kitchen</p>
            <p className="text-[0.75em] text-black/45">24 products · Sort: Featured</p>
          </div>
          <div className="grid grid-cols-3 gap-[1em]">
            {products.map((p) => (
              <div key={p.n}>
                <div
                  className="flex aspect-[4/3.2] items-end justify-center rounded-[0.6em] pb-[0.8em]"
                  style={{ background: p.bg }}
                >
                  {p.shape}
                </div>
                <div className="mt-[0.5em] flex justify-between text-[0.75em]">
                  <span className="font-medium">{p.n}</span>
                  <span className="text-black/55">{p.p}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart drawer */}
      <div className="absolute bottom-0 right-0 top-[3.9em] flex w-[24em] flex-col border-l border-black/[0.08] bg-white p-[1.6em] shadow-[-1em_0_3em_rgb(0_0_0/0.08)]">
        <p className="text-[1.15em] font-semibold">Your cart</p>
        <div className="mt-[1.2em] space-y-[1em]">
          {[products[0], products[2], products[3]].map((p, i) => (
            <div key={p.n} className="flex items-center gap-[0.9em]">
              <div className="h-[3.6em] w-[3.6em] shrink-0 rounded-[0.5em]" style={{ background: p.bg }} />
              <div className="min-w-0 flex-1 text-[0.8em]">
                <p className="font-medium">{p.n}</p>
                <p className="text-black/45">Qty {i === 2 ? 2 : 1}</p>
              </div>
              <p className="text-[0.8em] font-medium">{p.p}</p>
            </div>
          ))}
        </div>
        <div className="mt-auto space-y-[0.5em] border-t border-black/[0.07] pt-[1em] text-[0.8em]">
          <div className="flex justify-between text-black/55">
            <span>Subtotal</span>
            <span>₹7,610</span>
          </div>
          <div className="flex justify-between text-black/55">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between text-[1.15em] font-semibold">
            <span>Total</span>
            <span>₹7,610</span>
          </div>
        </div>
        <div className="mt-[1em] rounded-[0.55em] bg-[#25221D] py-[0.9em] text-center text-[0.85em] font-medium text-white">
          Checkout securely
        </div>
        <p className="mt-[0.6em] text-center text-[0.65em] text-black/40">UPI · Cards · Net banking</p>
      </div>
    </div>
  );
}

/* ---------------------------------- DocuMind ---------------------------------- */
export function DocuMindMock() {
  const fields = [
    ["Vendor", "Kaveri Supplies Pvt Ltd", 98],
    ["Invoice no.", "KS-2026-0417", 99],
    ["Invoice date", "14 Nov 2026", 97],
    ["GSTIN", "33ABCDE1234F1Z5", 91],
    ["Subtotal", "₹42,500.00", 96],
    ["GST (18%)", "₹7,650.00", 95],
    ["Total due", "₹50,150.00", 88],
  ] as const;
  return (
    <div className="mock-inner flex aspect-[16/10] w-full flex-col overflow-hidden rounded-[0.8em] bg-[#0C2622] text-[#E9E8E0] shadow-[0_2em_5em_-1em_rgb(0_0_0/0.5)] ring-1 ring-white/[0.07]">
      <header className="flex items-center gap-[1.4em] border-b border-white/[0.07] px-[1.8em] py-[1em]">
        <span className="text-[1.1em] font-semibold tracking-[-0.03em]">
          Docu<span className="text-[#94c2b7]">Mind</span>
        </span>
        <div className="flex items-center gap-[0.5em] text-[0.72em]">
          {["Upload", "Extract", "Review", "Export"].map((s, i) => (
            <span key={s} className="flex items-center gap-[0.5em]">
              <span
                className={`flex h-[1.7em] w-[1.7em] items-center justify-center rounded-full text-[0.85em] ${
                  i < 2 ? "bg-[#94c2b7] text-[#0C2622]" : i === 2 ? "border border-[#94c2b7] text-[#94c2b7]" : "border border-white/20 text-white/40"
                }`}
              >
                {i < 2 ? "✓" : i + 1}
              </span>
              <span className={i <= 2 ? "text-white/85" : "text-white/40"}>{s}</span>
              {i < 3 && <span className="mx-[0.3em] h-px w-[1.6em] bg-white/15" />}
            </span>
          ))}
        </div>
        <span className="ml-auto rounded-[0.5em] bg-[#94c2b7] px-[1em] py-[0.55em] text-[0.78em] font-semibold text-[#0C2622]">
          Export CSV
        </span>
      </header>

      <div className="flex min-h-0 flex-1 gap-[1.6em] p-[1.6em]">
        {/* Document */}
        <div className="relative w-[44%] shrink-0 rounded-[0.4em] bg-[#F5F4EE] p-[1.8em] text-[#2A2F2B]">
          <div className="flex items-start justify-between">
            <div>
              <div className="relative inline-block">
                <p className="text-[1.05em] font-bold">Kaveri Supplies</p>
                <Box label="vendor" />
              </div>
              <div className="mt-[0.5em] space-y-[0.35em]">
                <Line w="70%" />
                <Line w="55%" />
              </div>
            </div>
            <p className="text-[1.4em] font-bold tracking-[0.1em] text-black/70">INVOICE</p>
          </div>
          <div className="mt-[1.4em] flex gap-[2em] text-[0.72em]">
            <div className="relative">
              <p className="text-black/45">Invoice no.</p>
              <p className="font-semibold">KS-2026-0417</p>
              <Box label="id" />
            </div>
            <div className="relative">
              <p className="text-black/45">Date</p>
              <p className="font-semibold">14 Nov 2026</p>
              <Box label="date" />
            </div>
          </div>
          <div className="mt-[1.4em] space-y-[0.7em]">
            {[80, 64, 72, 58].map((w, i) => (
              <div key={i} className="flex items-center justify-between gap-[2em]">
                <Line w={`${w}%`} />
                <Line w="14%" />
              </div>
            ))}
          </div>
          <div className="mt-[1.4em] ml-auto w-[55%] space-y-[0.45em] text-[0.72em]">
            <div className="flex justify-between">
              <span className="text-black/50">Subtotal</span>
              <span>₹42,500.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-black/50">GST 18%</span>
              <span>₹7,650.00</span>
            </div>
            <div className="relative flex justify-between border-t border-black/15 pt-[0.4em] font-bold">
              <span>Total</span>
              <span>₹50,150.00</span>
              <Box label="total" warn />
            </div>
          </div>
          {/* scanning line */}
          <div className="absolute inset-x-0 top-[62%] h-[0.15em] bg-[#94c2b7] opacity-70 shadow-[0_0_1.2em_0.3em_rgb(148_194_183/0.6)]" />
        </div>

        {/* Extracted data */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-baseline justify-between">
            <p className="text-[1.05em] font-semibold">Extracted fields</p>
            <p className="text-[0.7em] text-white/45">invoice_0417.pdf · 1 page</p>
          </div>
          <div className="mt-[0.9em] overflow-hidden rounded-[0.6em] border border-white/[0.08]">
            <div className="grid grid-cols-[7em_1fr_7em] bg-white/[0.04] px-[1em] py-[0.6em] text-[0.65em] uppercase tracking-[0.1em] text-white/45">
              <span>Field</span>
              <span>Value</span>
              <span>Confidence</span>
            </div>
            {fields.map(([k, v, c]) => (
              <div
                key={k}
                className={`grid grid-cols-[7em_1fr_7em] items-center border-t border-white/[0.06] px-[1em] py-[0.62em] text-[0.78em] ${
                  c < 90 ? "bg-[#A8A43C]/10" : ""
                }`}
              >
                <span className="text-white/55">{k}</span>
                <span className="truncate font-medium">{v}</span>
                <span className="flex items-center gap-[0.5em]">
                  <span className="h-[0.3em] flex-1 rounded-full bg-white/10">
                    <span
                      className="block h-full rounded-full"
                      style={{ width: `${c}%`, background: c < 90 ? "#A8A43C" : "#94c2b7" }}
                    />
                  </span>
                  <span className="w-[2.2em] text-right text-[0.85em] text-white/55">{c}%</span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between rounded-[0.6em] border border-[#A8A43C]/30 bg-[#A8A43C]/10 px-[1em] py-[0.7em] text-[0.75em]">
            <span>1 field needs review before export</span>
            <span className="font-semibold text-[#C9D58A]">Review →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const Line = ({ w }: { w: string }) => <div className="h-[0.45em] rounded-full bg-black/[0.12]" style={{ width: w }} />;

const Box = ({ label, warn }: { label: string; warn?: boolean }) => (
  <span
    className={`pointer-events-none absolute -inset-[0.35em] rounded-[0.25em] border-[0.12em] ${
      warn ? "border-[#A8A43C]" : "border-[#609488]"
    }`}
  >
    <span
      className={`absolute -top-[1.35em] left-[-0.12em] rounded-t-[0.2em] px-[0.4em] text-[0.55em] font-semibold uppercase tracking-[0.08em] text-white ${
        warn ? "bg-[#A8A43C]" : "bg-[#609488]"
      }`}
    >
      {label}
    </span>
  </span>
);
