import { BasicDockDemo } from "../../../registry/items/dock/basic/demo/BasicDockDemo"

const demos: Record<string, React.ComponentType> = {
  "dock/basic": BasicDockDemo,
}

export function getRegistryDemoComponent(itemId: string) {
  return demos[itemId] ?? null
}
