"use client";

import { createContext, useContext, useState } from "react";

type MenuState = { open: boolean; setOpen: (v: boolean | ((p: boolean) => boolean)) => void };
const Ctx = createContext<MenuState>({ open: false, setOpen: () => {} });

/** Shares the full-screen menu state between the header and the floating pill. */
export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <Ctx.Provider value={{ open, setOpen }}>{children}</Ctx.Provider>;
}

export const useMenu = () => useContext(Ctx);
