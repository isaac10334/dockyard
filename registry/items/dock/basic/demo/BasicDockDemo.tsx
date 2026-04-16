"use client"

export function BasicDockDemo() {
  return (
    <div className="grid gap-4">
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Demo placeholder</p>
        <h3 className="mt-2 text-lg font-semibold text-zinc-900">Basic Dock</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-600">
          This area is intentionally simple. It proves the registry app can show a live component
          area alongside source files and metadata.
        </p>
      </div>
    </div>
  )
}
