/**
 * Local-search listing (map + business profile) illustrating the
 * "Search & Be Seen" bundle. Sized in em, like the other mockups.
 */
export function SearchMock() {
  const pins = [
    [22, 30],
    [48, 58],
    [70, 26],
    [34, 72],
    [80, 66],
  ];
  return (
    <div className="mock-inner flex aspect-[16/10] w-full overflow-hidden rounded-[0.8em] bg-white text-[#202124] shadow-[0_2em_5em_-1em_rgb(0_0_0/0.3)]">
      <div className="flex w-[46%] flex-col border-r border-black/[0.08] p-[1.6em]">
        <div className="flex items-center gap-[0.7em] rounded-full border border-black/10 px-[1.1em] py-[0.7em] text-[0.85em] shadow-sm">
          <span className="h-[1em] w-[1em] rounded-full border-[0.18em] border-black/40" />
          web design company near me
        </div>
        <div className="mt-[1.4em] rounded-[0.8em] border border-black/[0.08] p-[1.2em]">
          <p className="text-[1.25em] font-semibold">Your Business</p>
          <p className="mt-[0.3em] flex items-center gap-[0.4em] text-[0.8em]">
            <span className="font-semibold">4.9</span>
            <span className="text-[#C9B458]">★★★★★</span>
            <span className="text-black/50">(128)</span>
          </p>
          <p className="mt-[0.3em] text-[0.75em] text-black/55">Software company · Open · Closes 8 PM</p>
          <div className="mt-[1em] grid grid-cols-3 gap-[0.5em] text-center text-[0.7em] font-medium text-[#2f6c5d]">
            {["Call", "Directions", "Website"].map((b) => (
              <span key={b} className="rounded-full border border-[#2f6c5d]/30 py-[0.5em]">
                {b}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-[1em] space-y-[0.6em]">
          {[70, 55, 62].map((w, i) => (
            <div key={i} className="rounded-[0.6em] bg-black/[0.035] p-[0.8em]">
              <div className="h-[0.5em] rounded-full bg-black/15" style={{ width: `${w}%` }} />
              <div className="mt-[0.5em] h-[0.4em] w-[40%] rounded-full bg-black/10" />
            </div>
          ))}
        </div>
      </div>
      <div className="relative flex-1 bg-[#E9ECE3]">
        <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(#fff_2px,transparent_2px),linear-gradient(90deg,#fff_2px,transparent_2px)] [background-size:3.2em_3.2em]" />
        <div className="absolute left-[10%] top-0 h-full w-[1.2em] rotate-12 bg-white/90" />
        <div className="absolute left-0 top-[45%] h-[1.2em] w-full -rotate-6 bg-white/90" />
        {pins.map(([x, y], i) => (
          <span
            key={i}
            className={`absolute flex h-[2.2em] w-[2.2em] -translate-x-1/2 -translate-y-full rotate-45 items-center justify-center rounded-full rounded-br-none ${
              i === 1 ? "z-10 scale-125 bg-[#2f6c5d]" : "bg-[#609488]/70"
            }`}
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <span className="h-[0.7em] w-[0.7em] rounded-full bg-white" />
          </span>
        ))}
        <span className="absolute bottom-[1.2em] right-[1.2em] rounded-full bg-white px-[1em] py-[0.5em] text-[0.75em] font-semibold shadow">
          #1 in local results
        </span>
      </div>
    </div>
  );
}
