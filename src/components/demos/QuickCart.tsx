"use client";

import { useState } from "react";
import { Minus, PackageCheck, Plus, ShoppingBag, Star } from "lucide-react";

const products = [
  { id: "a", letter: "A", badge: "Bestseller", cat: "Audio", name: "Studio Wireless ANC Headphones", rating: "4.9", reviews: 312, price: 189, was: 229, tone: "#DCEBE6" },
  { id: "c", letter: "C", badge: "New", cat: "Carry", name: "Aerocraft Matte Leather Backpack", rating: "4.8", reviews: 184, price: 145, was: null, tone: "#d5ebe4" },
  { id: "h", letter: "H", badge: "Trending", cat: "Home & Kitchen", name: "Ceramic Precision Pour-Over Set", rating: "5", reviews: 96, price: 58, was: 72, tone: "#E7E6DD" },
  { id: "l", letter: "L", badge: null, cat: "Living", name: "Monolith Minimalist Desk Clock", rating: "4.7", reviews: 64, price: 78, was: null, tone: "#E2E6EC" },
];
const FREE_SHIPPING = 150;
const start: Record<string, number> = { a: 1 };

export function QuickCart() {
  const [cart, setCart] = useState<Record<string, number>>(start);
  const [view, setView] = useState<"shop" | "cart" | "done">("shop");

  const add = (id: string, d: number) =>
    setCart((c) => {
      const q = Math.max(0, (c[id] ?? 0) + d);
      const next = { ...c, [id]: q };
      if (!q) delete next[id];
      return next;
    });
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = products.reduce((sum, p) => sum + (cart[p.id] ?? 0) * p.price, 0);

  if (view === "done") {
    return (
      <div className="flex min-h-[26rem] flex-col items-center justify-center text-center text-[#0C2622]">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#609488] text-white">
          <PackageCheck className="h-6 w-6" aria-hidden />
        </span>
        <p className="mt-5 font-display text-2xl font-semibold tracking-[-0.03em]">Order placed</p>
        <p className="mt-2 text-sm text-black/55">
          {count} {count === 1 ? "item" : "items"} • ${total.toFixed(2)} • Demo checkout
        </p>
        <button
          type="button"
          onClick={() => {
            setCart(start);
            setView("shop");
          }}
          className="mt-6 rounded-full border border-black/15 px-5 py-2 text-sm hover:border-black"
        >
          Continue shopping
        </button>
      </div>
    );
  }

  return (
    <div className="text-[#0C2622]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-xl font-semibold tracking-[-0.03em]">QuickCart</p>
          <p className="text-sm text-black/50">Refined Everyday Essentials</p>
        </div>
        <button
          type="button"
          onClick={() => setView(view === "cart" ? "shop" : "cart")}
          className="relative flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium hover:border-black/30"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden /> Cart
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#82c5b3] px-1 text-xs text-white">{count}</span>
        </button>
      </div>

      {view === "shop" ? (
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {products.map((p) => {
            const q = cart[p.id] ?? 0;
            return (
              <li key={p.id} className="flex gap-3 rounded-xl border border-black/[0.07] bg-white p-3">
                <span
                  aria-hidden
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg font-display text-3xl font-semibold text-black/35"
                  style={{ background: p.tone }}
                >
                  {p.letter}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap gap-1.5 text-[0.58rem] font-bold uppercase tracking-wide">
                    {p.badge && <span className="rounded bg-[#0C2622] px-1.5 py-0.5 text-white">{p.badge}</span>}
                    <span className="py-0.5 text-black/45">{p.cat}</span>
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-snug">{p.name}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-black/50">
                    <Star className="h-3 w-3 fill-[#C9B458] text-[#C9B458]" aria-hidden /> {p.rating} ({p.reviews})
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <p className="text-sm font-semibold">
                      ${p.price} {p.was && <span className="ml-1 text-xs font-normal text-black/40 line-through">${p.was}</span>}
                    </p>
                    {q ? (
                      <span className="flex items-center gap-1 rounded-full bg-black/[0.05] p-0.5">
                        <Qty onClick={() => add(p.id, -1)} label={`Remove one ${p.name}`}>
                          <Minus className="h-3 w-3" />
                        </Qty>
                        <span className="w-5 text-center text-sm font-semibold">{q}</span>
                        <Qty onClick={() => add(p.id, 1)} label={`Add one ${p.name}`}>
                          <Plus className="h-3 w-3" />
                        </Qty>
                      </span>
                    ) : (
                      <button type="button" onClick={() => add(p.id, 1)} className="rounded-full bg-[#0C2622] px-3.5 py-1 text-xs font-medium text-white hover:bg-[#609488]">
                        Add
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="mt-5 space-y-2">
          {products
            .filter((p) => cart[p.id])
            .map((p) => (
              <li key={p.id} className="flex items-center gap-3 rounded-xl border border-black/[0.07] bg-white p-3 text-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg font-semibold text-black/40" style={{ background: p.tone }}>
                  {p.letter}
                </span>
                <span className="flex-1 font-medium">{p.name}</span>
                <span className="text-black/50">× {cart[p.id]}</span>
                <span className="w-16 text-right font-semibold">${(cart[p.id] * p.price).toFixed(2)}</span>
              </li>
            ))}
          {!count && <li className="rounded-xl bg-white p-6 text-center text-sm text-black/45">Your cart is empty.</li>}
        </ul>
      )}

      <div className="mt-4 rounded-xl bg-[#0C2622] p-4 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm">
            <p className="font-semibold">
              {count} {count === 1 ? "item" : "items"} in Cart • Total: ${total.toFixed(2)}
            </p>
            <p className="text-white/60">
              {total >= FREE_SHIPPING
                ? `Free shipping unlocked on orders over $${FREE_SHIPPING}`
                : `Add $${(FREE_SHIPPING - total).toFixed(2)} more for free shipping`}
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setView(view === "cart" ? "shop" : "cart")} className="rounded-full border border-white/25 px-4 py-2 text-sm hover:border-white">
              {view === "cart" ? "Back to Shop" : "View Cart"}
            </button>
            <button
              type="button"
              disabled={!count}
              onClick={() => setView("done")}
              className="rounded-full bg-[#94c2b7] px-4 py-2 text-sm font-semibold text-[#0C2622] hover:bg-white disabled:opacity-40"
            >
              Checkout (${total % 1 ? total.toFixed(2) : total})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Qty({ children, onClick, label }: { children: React.ReactNode; onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm hover:bg-[#0C2622] hover:text-white">
      {children}
    </button>
  );
}
