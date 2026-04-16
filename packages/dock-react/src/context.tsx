"use client"

import { createDockLayout, createDockState } from "@dockyard/dock-core"
import type { DockState } from "@dockyard/dock-core"
import { createContext, useContext, useState } from "react"

export interface DockContextValue {
  state: DockState
  setState: React.Dispatch<React.SetStateAction<DockState>>
}

const DockContext = createContext<DockContextValue | null>(null)

export function DockProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState(() => createDockState(createDockLayout()))

  return <DockContext.Provider value={{ state, setState }}>{children}</DockContext.Provider>
}

export function useDock() {
  const context = useContext(DockContext)

  if (!context) {
    throw new Error("useDock must be used within DockProvider")
  }

  return context
}
