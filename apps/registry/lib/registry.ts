import { promises as fs } from "node:fs"
import path from "node:path"
import { notFound } from "next/navigation"

export type RegistryFile = {
  path: string
  content: string
}

export type RegistryItemSummary = {
  id: string
  slug: string
  name: string
  category: string
  kind: string
  summary: string
}

export type RegistryItemDetail = RegistryItemSummary & {
  description: string
  packages: string[]
  tags: string[]
  readme: string
  files: RegistryFile[]
  demoFiles: RegistryFile[]
}

export type RegistryCategorySummary = {
  slug: string
  name: string
  description: string
  count: number
}

const categoryDescriptions: Record<string, string> = {
  dock: "Dock-focused installable building blocks and UI source.",
  components: "Composable UI source items that stay editable.",
  integrations: "Third-party bridges and adapters.",
  automations: "Workflow-oriented installable source.",
  services: "Policy-heavy service and app glue where source ownership matters.",
  themes: "Skins and presentation packages that should stay installable.",
  experimental: "Early ideas that should not harden into packages too soon.",
}

const repoRoot = path.resolve(process.cwd(), "../..")
const itemsRoot = path.join(repoRoot, "registry", "items")

type ItemMetadata = {
  id: string
  slug: string
  name: string
  category: string
  kind: string
  summary: string
  description: string
  packages: string[]
  tags: string[]
}

async function readText(filePath: string) {
  return fs.readFile(filePath, "utf8")
}

async function readSourceDir(dirPath: string) {
  try {
    const entries = await fs.readdir(dirPath, { withFileTypes: true })
    const files = await Promise.all(
      entries
        .filter((entry) => entry.isFile())
        .map(async (entry) => ({
          path: entry.name,
          content: await readText(path.join(dirPath, entry.name)),
        }))
    )

    return files.sort((a, b) => a.path.localeCompare(b.path))
  } catch {
    return []
  }
}

async function listCategoryFolders() {
  const entries = await fs.readdir(itemsRoot, { withFileTypes: true })
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
}

async function listItemDirectories(category: string) {
  const categoryRoot = path.join(itemsRoot, category)
  const entries = await fs.readdir(categoryRoot, { withFileTypes: true })
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
}

async function readItemMetadata(category: string, slug: string): Promise<ItemMetadata> {
  const itemPath = path.join(itemsRoot, category, slug, "item.json")
  const raw = await readText(itemPath)
  return JSON.parse(raw) as ItemMetadata
}

export async function getRegistryCategories(): Promise<RegistryCategorySummary[]> {
  const categories = await listCategoryFolders()

  return Promise.all(
    categories.map(async (category) => ({
      slug: category,
      name: category,
      description: categoryDescriptions[category] ?? "Local installable source items.",
      count: (await listItemDirectories(category)).length,
    }))
  )
}

export async function getRegistryItems(): Promise<RegistryItemSummary[]> {
  const categories = await listCategoryFolders()
  const summaries: RegistryItemSummary[] = []

  for (const category of categories) {
    const slugs = await listItemDirectories(category)
    for (const slug of slugs) {
      const metadata = await readItemMetadata(category, slug)
      summaries.push({
        id: metadata.id,
        slug: metadata.slug,
        name: metadata.name,
        category: metadata.category,
        kind: metadata.kind,
        summary: metadata.summary,
      })
    }
  }

  return summaries.sort((a, b) => a.name.localeCompare(b.name))
}

export async function getRegistryItemsByCategory(category: string) {
  const items = await getRegistryItems()
  return items.filter((item) => item.category === category)
}

export async function getRegistryItem(category: string, slug: string): Promise<RegistryItemDetail> {
  try {
    const basePath = path.join(itemsRoot, category, slug)
    const [metadata, readme, files, demoFiles] = await Promise.all([
      readItemMetadata(category, slug),
      readText(path.join(basePath, "README.md")),
      readSourceDir(path.join(basePath, "files")),
      readSourceDir(path.join(basePath, "demo")),
    ])

    return {
      id: metadata.id,
      slug: metadata.slug,
      name: metadata.name,
      category: metadata.category,
      kind: metadata.kind,
      summary: metadata.summary,
      description: metadata.description,
      packages: metadata.packages,
      tags: metadata.tags,
      readme,
      files,
      demoFiles,
    }
  } catch {
    notFound()
  }
}

export async function getRegistryManifest() {
  const items = await getRegistryItems()

  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "dockyard",
    homepage: "https://dockyard.vercel.app",
    items: items.map((item) => ({
      name: item.slug,
      type: "registry:block",
      title: item.name,
      description: item.summary,
      category: item.category,
      url: `/r/${item.category}/${item.slug}`,
    })),
  }
}

export async function getRegistryItemManifest(category: string, slug: string) {
  const item = await getRegistryItem(category, slug)

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.slug,
    type: "registry:block",
    title: item.name,
    description: item.summary,
    dependencies: item.packages,
    files: item.files.map((file) => ({
      path: `registry/items/${category}/${slug}/files/${file.path}`,
      type: "registry:component",
      content: file.content,
    })),
    meta: {
      category: item.category,
      tags: item.tags,
    },
  }
}
