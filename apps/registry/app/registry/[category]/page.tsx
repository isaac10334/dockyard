import { RegistryCard } from "@/components/site/registry-card"
import { SectionHeading } from "@/components/site/section-heading"
import { getRegistryCategories, getRegistryItemsByCategory } from "@/lib/registry"
import { notFound } from "next/navigation"

export default async function RegistryCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const [categories, items] = await Promise.all([
    getRegistryCategories(),
    getRegistryItemsByCategory(category),
  ])

  const categoryInfo = categories.find((entry) => entry.slug === category)

  if (!categoryInfo) {
    notFound()
  }

  return (
    <div className="space-y-10 pb-10">
      <SectionHeading
        eyebrow="Registry category"
        title={categoryInfo.name}
        description={categoryInfo.description}
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <RegistryCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
