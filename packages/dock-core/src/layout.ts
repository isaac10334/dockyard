import type { DockNode } from "./node"

export interface DockLayout {
  root: DockNode | null
}

export function createDockLayout(root: DockNode | null = null): DockLayout {
  return { root }
}
