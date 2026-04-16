import { CategoryGrid } from "@/components/site/category-grid"
import { RegistryCard } from "@/components/site/registry-card"
import { SectionHeading } from "@/components/site/section-heading"
import { getRegistryCategories, getRegistryItems } from "@/lib/registry"

export default async function RegistryPage() {
  const [categories, items] = await Promise.all([getRegistryCategories(), getRegistryItems()])

  return (
    <div className="space-y-10 pb-10">
      <SectionHeading
        eyebrow="Registry"
        title="Installable source items, grouped by intent."
        description="Registry items are expected to be copied into apps and edited. They are not treated like opaque package APIs."
      />
      <CategoryGrid categories={categories} />
      <div className="grid gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <RegistryCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
