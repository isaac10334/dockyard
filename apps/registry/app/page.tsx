import { CategoryGrid } from "@/components/site/category-grid"
import { PackageCallout } from "@/components/site/package-callout"
import { SectionHeading } from "@/components/site/section-heading"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getRegistryCategories, getRegistryItems } from "@/lib/registry"
import { ArrowRight, Boxes, FileCode2, ToyBrick } from "lucide-react"
import Link from "next/link"

export default async function HomePage() {
  const [categories, items] = await Promise.all([getRegistryCategories(), getRegistryItems()])

  return (
    <div className="space-y-16 pb-10">
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div className="space-y-6 rounded-[2rem] border border-white/60 bg-white/80 p-8 shadow-[0_16px_48px_rgba(15,23,42,0.08)] backdrop-blur sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            Clean Bun workspace
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Dockyard keeps Dock packages small and puts installable UI where it belongs.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Stable engines live in packages. App-facing Dock UI, wiring, and editable source live in
            the registry. The result is a repo that stays understandable while still shipping real
            installable building blocks.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/registry">
              <Button className="gap-2">
                Browse registry
                <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link href="/docs">
              <Button variant="secondary">Read architecture docs</Button>
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
              icon={<Boxes className="size-5" />}
              label="Packages"
              value="4"
              note="small stable boundaries"
            />
            <StatCard
              icon={<FileCode2 className="size-5" />}
              label="Registry items"
              value={String(items.length)}
              note="installable source"
            />
            <StatCard
              icon={<ToyBrick className="size-5" />}
              label="Examples"
              value="1"
              note="boundary proof"
            />
          </div>
        </div>
        <PackageCallout />
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Categories"
          title="Registry categories stay explicit."
          description="The site mirrors the local registry tree so future items remain easy to place and easy to document."
        />
        <CategoryGrid categories={categories} />
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "common",
            body: "Broadly reusable primitives only. No React, no DOM, no app glue.",
          },
          {
            title: "dock-core",
            body: "Headless dock engine boundary. Model, commands, and serialization.",
          },
          {
            title: "dock-react",
            body: "Thin context and hooks for React apps that want to consume dock-core.",
          },
          {
            title: "loom",
            body: "A small experimental area for runtime and alternate render-target research.",
          },
        ].map((entry) => (
          <Card key={entry.title} className="border-white/60 bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">{entry.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-6 text-muted-foreground">{entry.body}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  note,
}: {
  icon: React.ReactNode
  label: string
  value: string
  note: string
}) {
  return (
    <div className="rounded-3xl border border-border bg-secondary/60 p-5">
      <div className="mb-3 inline-flex rounded-2xl bg-white p-2 text-primary shadow-sm">{icon}</div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-3xl font-semibold">{value}</p>
      <p className="text-sm text-muted-foreground">{note}</p>
    </div>
  )
}
