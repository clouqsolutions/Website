"use client";

import { useState } from "react";
import { CalendarCheck, Star } from "lucide-react";

const services = [
  { id: "hair", name: "Signature Hair Spa & Precision Cut", popular: true, desc: "Detoxifying scalp wash, restorative keratin masque, and bespoke cut.", price: 65, mins: 55 },
  { id: "balayage", name: "Full Balayage & Gloss Finish", popular: true, desc: "Hand-painted dimensional highlights with customized toner and blow-dry.", price: 145, mins: 110 },
  { id: "facial", name: "Hydra-Oxygen Facial Therapy", popular: false, desc: "Deep pore vacuum extraction and hyaluronic antioxidant infusion.", price: 85, mins: 45 },
  { id: "mani", name: "Deluxe Gel Manicure & Hand Massage", popular: false, desc: "Cuticle restoration, organic botanical scrub, and long-wear gel coat.", price: 45, mins: 40 },
];
const specialists = [
  { id: "ev", initials: "EV", name: "Elena", full: "Elena Vance", rating: "4.9", color: "#2f6c5d" },
  { id: "mc", initials: "MC", name: "Marcus", full: "Marcus", rating: "4.8", color: "#609488" },
  { id: "sr", initials: "SR", name: "Sofia", full: "Sofia", rating: "5", color: "#5F6B7A" },
];
const slots = ["10:00 AM", "11:30 AM", "01:15 PM", "02:45 PM", "04:30 PM", "06:00 PM"];

export function GlowBook() {
  const [service, setService] = useState(services[0].id);
  const [specialist, setSpecialist] = useState(specialists[0].id);
  const [slot, setSlot] = useState(slots[1]);
  const [confirmed, setConfirmed] = useState(false);
  const s = services.find((x) => x.id === service)!;
  const sp = specialists.find((x) => x.id === specialist)!;

  if (confirmed) {
    return (
      <div className="flex min-h-[26rem] flex-col items-center justify-center text-center text-[#2A1F1A]">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2f6c5d] text-white">
          <CalendarCheck className="h-6 w-6" aria-hidden />
        </span>
        <p className="mt-5 font-display text-2xl font-semibold tracking-[-0.03em]">Booking confirmed</p>
        <p className="mt-2 max-w-xs text-sm text-black/55">
          {s.name} with {sp.full} at {slot} today ({s.mins} mins) — ${s.price}
        </p>
        <button type="button" onClick={() => setConfirmed(false)} className="mt-6 rounded-full border border-black/15 px-5 py-2 text-sm hover:border-black">
          Book another
        </button>
      </div>
    );
  }

  return (
    <div className="text-[#2A1F1A]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-display text-xl font-semibold tracking-[-0.03em]">GlowBook &amp; Spa</p>
          <p className="text-sm text-black/50">Downtown Studio • Open until 8:00 PM</p>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-[#D5EBE4] px-3 py-1.5 text-xs font-semibold text-[#2f6c5d]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2f6c5d]" /> Live Booking
        </span>
      </div>

      <Step n={1} title="Select Service" note="4 bespoke treatments" />
      <div className="grid gap-2 sm:grid-cols-2">
        {services.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={service === x.id}
            onClick={() => setService(x.id)}
            className={`rounded-xl border p-3 text-left transition-colors ${
              service === x.id ? "border-[#2f6c5d] bg-[#EDF5F2]" : "border-black/[0.08] bg-white hover:border-black/25"
            }`}
          >
            <span className="flex items-start justify-between gap-2">
              <span className="text-sm font-semibold leading-snug">{x.name}</span>
              {x.popular && <span className="rounded bg-[#2f6c5d] px-1.5 py-0.5 text-[0.55rem] font-bold tracking-wide text-white">POPULAR</span>}
            </span>
            <span className="mt-1 block text-xs leading-relaxed text-black/50">{x.desc}</span>
            <span className="mt-2 flex gap-3 text-xs font-semibold">
              ${x.price} <span className="font-normal text-black/45">{x.mins} mins</span>
            </span>
          </button>
        ))}
      </div>

      <Step n={2} title="Choose Specialist" />
      <div className="flex flex-wrap gap-2">
        {specialists.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={specialist === x.id}
            onClick={() => setSpecialist(x.id)}
            className={`flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-4 text-sm transition-colors ${
              specialist === x.id ? "border-[#2f6c5d] bg-[#EDF5F2]" : "border-black/[0.08] bg-white hover:border-black/25"
            }`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white" style={{ background: x.color }}>
              {x.initials}
            </span>
            {x.name}
            <span className="flex items-center gap-0.5 text-xs text-black/50">
              <Star className="h-3 w-3 fill-[#C9B458] text-[#C9B458]" aria-hidden /> {x.rating}
            </span>
          </button>
        ))}
      </div>

      <Step n={3} title="Today's Open Slots" />
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {slots.map((x) => (
          <button
            key={x}
            type="button"
            aria-pressed={slot === x}
            onClick={() => setSlot(x)}
            className={`rounded-lg border py-2 text-xs font-medium transition-colors ${
              slot === x ? "border-[#2A1F1A] bg-[#2A1F1A] text-white" : "border-black/[0.08] bg-white hover:border-black/25"
            }`}
          >
            {x}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#2A1F1A] p-4 text-white">
        <div className="text-sm">
          <p className="font-semibold">
            {s.name} • {slot}
          </p>
          <p className="text-white/60">
            With {sp.full} ({s.mins} mins)
          </p>
        </div>
        <button type="button" onClick={() => setConfirmed(true)} className="rounded-full bg-[#82c5b3] px-5 py-2 text-sm font-semibold text-[#2A1F1A] hover:bg-white">
          Confirm (${s.price})
        </button>
      </div>
    </div>
  );
}

function Step({ n, title, note }: { n: number; title: string; note?: string }) {
  return (
    <p className="mb-2.5 mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-black/55">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2A1F1A] text-[0.65rem] text-white">{n}</span>
      {title}
      {note && <span className="font-normal normal-case tracking-normal text-black/40">· {note}</span>}
    </p>
  );
}
