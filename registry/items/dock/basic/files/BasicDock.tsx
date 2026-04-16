"use client"

import { DockProvider, useDock } from "@dockyard/dock-react"

export function BasicDock() {
  return (
    <DockProvider>
      <BasicDockShell />
    </DockProvider>
  )
}

function BasicDockShell() {
  const { state } = useDock()

  return (
    <div className="grid gap-4 rounded-3xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm">
      <header className="flex items-center justify-between rounded-2xl bg-zinc-100 px-4 py-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Dock source item</p>
          <h3 className="text-lg font-semibold">Basic Dock</h3>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs text-zinc-500">
          state id: {state.id}
        </span>
      </header>
      <div className="rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-6 text-sm text-zinc-600">
        Panel chrome and composition live here in installable source, not in a monolithic package.
      </div>
    </div>
  )
}
