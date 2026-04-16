import { PackageCallout } from "@/components/site/package-callout"
import { SectionHeading } from "@/components/site/section-heading"
import { Separator } from "@/components/ui/separator"

export default function DocsPage() {
  return (
    <div className="space-y-10 pb-10">
      <SectionHeading
        eyebrow="Architecture"
        title="Dockyard is built around package boundaries and editable source items."
        description="The repo intentionally distinguishes stable reusable APIs from installable source. That split keeps the core small while allowing downstream apps to own their UI and policy."
      />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/60 bg-white/80 p-8 shadow-sm">
          <div className="space-y-6 text-sm leading-7 text-muted-foreground sm:text-base">
            <p>
              Packages are for stable reusable engines and boundaries. Registry items are for
              installable editable source and app-facing glue.
            </p>
            <Separator />
            <p>
              `dock-core` stays headless. It owns model concepts, commands, and serialization
              boundaries. `dock-react` should stay thin and only bridge `dock-core` into React.
            </p>
            <p>
              App-facing Dock UI, panel chrome, tabs, headers, and policy-heavy behavior belong in
              registry items unless they become clearly universal and stable.
            </p>
            <p>
              Loom is intentionally experimental. It is a place to test runtime component ideas,
              themeability research, and alternate render target ideas without turning them into the
              center of the repo.
            </p>
            <p>
              Services may appear in either place. Put them in a package when they are foundational
              and stable. Put them in a registry item when they represent app-level wiring, policy,
              or UI glue that downstream teams are expected to edit.
            </p>
          </div>
        </div>
        <PackageCallout />
      </div>
    </div>
  )
}
