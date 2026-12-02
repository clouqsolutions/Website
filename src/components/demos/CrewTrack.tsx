"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";

type Status = "present" | "break" | "absent" | "out";
type Staff = { id: string; initials: string; name: string; shift: string; role: string; time: string | null; status: Status };

const initial: Staff[] = [
  { id: "ar", initials: "AR", name: "Alex Rivera", shift: "Morning Shift", role: "Operations Supervisor - Store Management", time: "08:45 AM", status: "present" },
  { id: "ps", initials: "PS", name: "Priya Sharma", shift: "Morning Shift", role: "Lead Barista & Cashier - Customer Front", time: "08:58 AM", status: "present" },
  { id: "dk", initials: "DK", name: "David Kim", shift: "Full Day", role: "Inventory & Dispatch - Logistics", time: "09:10 AM", status: "present" },
  { id: "mk", initials: "MK", name: "Mia Kowalski", shift: "Full Day", role: "Retail Specialist - Floor Sales", time: "09:05 AM", status: "break" },
  { id: "jl", initials: "JL", name: "Jordan Lee", shift: "Evening Shift", role: "Support Associate - Front Desk", time: null, status: "absent" },
];

const filters = ["all", "present", "break", "absent"] as const;
const label: Record<Status, string> = { present: "Present", break: "On Break", absent: "Absent", out: "Clocked Out" };
const badge: Record<Status, string> = {
  present: "bg-[#d5ebe4] text-[#2F6C5D]",
  break: "bg-[#D5EBE4] text-[#2f6c5d]",
  absent: "bg-black/[0.06] text-black/50",
  out: "bg-[#E2E6EC] text-[#4B5868]",
};
const avatar = ["#609488", "#2f6c5d", "#3E4A3F", "#8A6A5A", "#5F6B7A"];

const now = () => new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

export function CrewTrack() {
  const [staff, setStaff] = useState(initial);
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");

  const update = (id: string, status: Status) =>
    setStaff((s) =>
      s.map((m) => (m.id === id ? { ...m, status, time: status === "present" && !m.time ? now() : m.time } : m)),
    );

  const stats = useMemo(() => {
    const present = staff.filter((m) => m.status === "present").length;
    const onBreak = staff.filter((m) => m.status === "break").length;
    const notIn = staff.filter((m) => m.status === "absent").length;
    return { present, onBreak, notIn, compliance: Math.round(((present + onBreak) / staff.length) * 100) };
  }, [staff]);

  const shown = staff.filter((m) =>
    filter === "all" ? true : filter === "absent" ? m.status === "absent" || m.status === "out" : m.status === filter,
  );

  return (
    <div className="text-[#0C2622]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-xl font-semibold tracking-[-0.03em]">CrewTrack</p>
          <p className="text-sm text-black/50">Today, Live Shift • Shift 09:00 - 18:00</p>
        </div>
        <button
          type="button"
          onClick={() => setStaff((s) => s.map((m) => (m.status === "present" ? m : { ...m, status: "present", time: m.time ?? now() })))}
          className="rounded-full bg-[#0C2622] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#609488]"
        >
          Quick Check-In All
        </button>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ["Present Now", `${stats.present}`, `/ ${staff.length}`],
          ["On Break", `${stats.onBreak}`, "staff"],
          ["Not Clocked In", `${stats.notIn}`, "pending"],
          ["Shift Compliance", `${stats.compliance}%`, ""],
        ].map(([k, v, s]) => (
          <div key={k} className="rounded-xl border border-black/[0.07] bg-white p-3">
            <dt className="text-xs text-black/50">{k}</dt>
            <dd className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em]">
              {v} <span className="text-sm font-normal text-black/40">{s}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div role="tablist" aria-label="Filter staff" className="mt-5 flex flex-wrap gap-1.5">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-3.5 py-1.5 text-sm capitalize transition-colors ${
              filter === f ? "bg-[#0C2622] text-white" : "bg-black/[0.05] text-black/60 hover:bg-black/10"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="mt-4 space-y-2">
        {shown.map((m) => (
          <li key={m.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-black/[0.07] bg-white p-3 sm:flex-nowrap">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
              style={{ background: avatar[initial.findIndex((x) => x.id === m.id)] }}
            >
              {m.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">
                {m.name} <span className="font-normal text-black/45">• {m.shift}</span>
              </p>
              <p className="truncate text-xs text-black/50">{m.role}</p>
            </div>
            <span className="text-xs text-black/50">{m.time ?? "Not In"}</span>
            <span className={`rounded-full px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wide ${badge[m.status]}`}>
              {label[m.status]}
            </span>
            <span className="flex gap-1.5">
              {m.status === "present" && <Act onClick={() => update(m.id, "break")}>Break</Act>}
              {(m.status === "break" || m.status === "absent" || m.status === "out") && (
                <Act onClick={() => update(m.id, "present")}>Clock In</Act>
              )}
              {(m.status === "present" || m.status === "break") && <Act onClick={() => update(m.id, "out")}>Clock Out</Act>}
            </span>
          </li>
        ))}
        {shown.length === 0 && <li className="rounded-xl bg-white p-6 text-center text-sm text-black/45">No staff in this view.</li>}
      </ul>

      <button
        type="button"
        onClick={() => {
          setStaff(initial);
          setFilter("all");
        }}
        className="mt-4 inline-flex items-center gap-2 text-sm text-black/55 hover:text-black"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset shift board demo
      </button>
    </div>
  );
}

function Act({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg border border-black/10 px-2.5 py-1 text-xs font-medium transition-colors hover:border-[#0C2622] hover:bg-[#0C2622] hover:text-white"
    >
      {children}
    </button>
  );
}
